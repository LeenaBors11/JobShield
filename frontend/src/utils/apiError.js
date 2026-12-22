// Custom API error class
export class ApiError extends Error {
  constructor(message, status = null, errors = []) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

// Generate user-friendly API error messages
export function getApiErrorMessage(status, data) {
  switch (status) {
    case 400:
      return "Invalid request. Please check your job details.";

    case 401:
      return "Your session is invalid or expired. Please log in again.";

    case 403:
      return "You do not have permission to perform this action.";

    case 404:
      return "Analysis service endpoint not found. Please contact support.";

    case 422:
      return (
        "Invalid job details. Please check your input."
      );

    case 429:
      return "Too many requests. Please wait and try again.";

    case 500:
      return "Something went wrong on the server. Please try again later.";

    case 503:
      return "The service is temporarily unavailable. Please try again later.";

    default:
      return (
        "An unexpected error occurred. Please try again."
      );
  }
}

// Handle unsuccessful HTTP responses
export function handleApiError(response, data) {
  const message = getApiErrorMessage(
    response.status,
    data
  );

  const errors = Array.isArray(data?.errors)
    ? data.errors
    : [];

  throw new ApiError(
    message,
    response.status,
    errors
  );
}