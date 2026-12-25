
import { useState } from "react";

import {
  Download,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import {
  downloadAnalysisReport
} from "../utils/pdfReport";


function DownloadReportButton({ analysis }) {

  const [downloading, setDownloading] =
    useState(false);

  const [error, setError] = useState("");


  // ==========================================
  // HANDLE PDF DOWNLOAD
  // ==========================================

  const handleDownload = async () => {

    if (downloading || !analysis) return;

    try {

      setDownloading(true);

      setError("");

      // Allow the loading state to render.
      await new Promise((resolve) =>
        setTimeout(resolve, 0)
      );

      downloadAnalysisReport(analysis);

    } catch (error) {

      console.error(
        "PDF generation failed:",
        error
      );

      setError(
        "Unable to generate PDF. Please try again."
      );

    } finally {

      setDownloading(false);

    }

  };


  // ==========================================
  // USER INTERFACE
  // ==========================================

  return (

    <div className="space-y-2">

      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading || !analysis}
        className="flex items-center justify-center
                   gap-2 bg-blue-600 hover:bg-blue-700
                   text-white rounded-lg px-4 py-2
                   text-sm font-medium cursor-pointer
                   transition disabled:opacity-50
                   disabled:cursor-not-allowed"
      >

        {downloading ? (

          <LoaderCircle
            size={18}
            className="animate-spin"
          />

        ) : (

          <Download size={18} />

        )}

        {downloading
          ? "Generating PDF..."
          : "Download Report"}

      </button>

      {error && (

        <div
          role="alert"
          className="flex items-center gap-2
                     text-xs text-red-400"
        >

          <AlertCircle size={15} />

          {error}

        </div>

      )}

    </div>

  );

}

export default DownloadReportButton;
