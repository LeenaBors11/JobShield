export class ApiError extends Error {
  constructor(message, statusCode = null) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}


// Convert API errors into user-friendly messages
export function getApiErrorMessage(error) {
  const status =
    error?.statusCode ??
    error?.status ??
    error?.response?.status;

  switch (status) {
    case 400:
      return "Invalid request. Please check your job details.";

    case 401:
      return "Your session has expired. Please log in again.";

    case 403:
      return "You do not have permission to perform this action.";

    case 404:
      return "The requested resource could not be found.";

    case 413:
      return "Your request is too large. Please shorten the job description.";

    case 422:
      return "Invalid job details. Please check all required fields.";

    case 429:
      return "Too many analysis requests. Please wait before trying again.";

    case 500:
      return "Something went wrong on the server. Please try again.";

    case 502:
    case 503:
    case 504:
      return "The analysis service is temporarily unavailable. Please try again later.";

    default:
      if (error?.name === "AbortError") {
        return "The request was cancelled or timed out. Please try again.";
      }

      if (
        error?.name === "TypeError" ||
        error?.message === "Failed to fetch"
      ) {
        return "Unable to connect to the backend. Please try again.";
      }

      if (error instanceof ApiError) {
        return error.message;
      }

      return "Unable to complete the analysis. Please try again.";
  }
}


// Handle unsuccessful HTTP responses
export function handleApiError(response, data) {
  const message = getApiErrorMessage({
    statusCode: response.status,
  });

  throw new ApiError(message, response.status);
}


export default getApiErrorMessage;