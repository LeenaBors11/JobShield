const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000";

// Check backend health
export async function checkBackendHealth() {
  const response = await fetch(`${API_URL}/health`);

  if (!response.ok) {
    throw new Error("Backend health check failed.");
  }

  return await response.json();
}

// Send job details to FastAPI
export async function analyzeJob(formData) {
  try {
    const response = await fetch(`${API_URL}/api/analyze`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        jobTitle: formData.jobTitle.trim(),
        companyName: formData.companyName.trim(),
        jobUrl: formData.jobUrl?.trim() || "",
        jobDescription: formData.jobDescription.trim()
      })
    });

    const data = await response.json();

    if (!response.ok) {
      const message = Array.isArray(data.detail)
        ? data.detail.map((error) => error.msg).join(", ")
        : data.detail || "Job analysis failed.";

      throw new Error(message);
    }

    return data;

  } catch (error) {
    console.error("API Error:", error);

    if (error instanceof TypeError) {
      throw new Error(
        "Cannot connect to backend. Please start the FastAPI server."
      );
    }

    throw error;
  }
}