
import { AlertCircle, X } from "lucide-react";

function ErrorAlert({
  message,
  title = "Analysis Error",
  onClose,
}) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
    >
      <AlertCircle
        className="mt-1 h-5 w-5 shrink-0 text-red-400"
        aria-hidden="true"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-red-400">
          {title}
        </h3>

        <p className="mt-1 break-words text-sm text-red-300">
          {message}
        </p>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss error"
          className="shrink-0 text-red-400 transition-colors hover:text-red-200"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

export default ErrorAlert;
