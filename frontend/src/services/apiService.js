
import { getAccessToken } from "./authService";

import {
  ApiError,
  handleApiError,
} from "../utils/apiError";

// Backend API URL
const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

// Reusable API request function
async function apiRequest(endpoint, options = {}) {
  let response;

  // Send HTTP request
  try {
    response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      options
    );
  } catch {
    throw new ApiError(
      "Unable to connect to the backend. Please check your connection and try again."
    );
  }

  // Parse JSON response safely
  const data = await response.json().catch(() => null);

  // Handle unsuccessful responses
  if (!response.ok) {
    handleApiError(response, data);
  }

  // Handle invalid backend response
  if (data === null) {
    throw new ApiError(
      "Invalid response from the backend.",
      response.status
    );
  }

  return data;
}

// Check backend health
export async function checkBackendHealth() {
  return await apiRequest("/health", {
    method: "GET",
  });
}

// Analyze job using JWT authentication
export async function analyzeJob(formData) {
  // Retrieve current user's access token
  const accessToken = await getAccessToken();

  // Verify authentication token
  if (!accessToken) {
    throw new ApiError(
      "Your session has expired. Please log in again.",
      401
    );
  }

  // Prepare job details
  const payload = {
    jobTitle: formData.jobTitle.trim(),
    companyName: formData.companyName.trim(),
    jobUrl: formData.jobUrl?.trim() || null,
    jobDescription: formData.jobDescription.trim(),
  };

  // Send authenticated analysis request
  return await apiRequest("/api/analyze", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },

    body: JSON.stringify(payload),
  });
}
