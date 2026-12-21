import { useState } from "react";
import { Link } from "react-router-dom";

import RiskResult from "../components/RiskResult";
import { analyzeJob } from "../services/apiService";
import { saveAnalysis } from "../services/analysisService";

import {
  ShieldCheck,
  ScanSearch,
  ArrowLeft,
  Briefcase,
  Building2,
  Link as LinkIcon,
  FileText,
  Info,
  AlertCircle,
  RotateCcw,
  LoaderCircle,
  CheckCircle
} from "lucide-react";

function AnalyzeJob() {

  // Form State
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    jobUrl: "",
    jobDescription: ""
  });

  // Application States
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Database States
  const [savedAnalysis, setSavedAnalysis] = useState(null);
  const [databaseError, setDatabaseError] = useState("");

  // API Error State
  const [apiError, setApiError] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setSuccess("");
    setResult(null);
    setSavedAnalysis(null);
    setDatabaseError("");
    setApiError("");

  };

  // Form Validation
  const validateForm = () => {

    const newErrors = {};

    // Job Title Validation
    if (!formData.jobTitle.trim()) {

      newErrors.jobTitle = "Job title is required.";

    } else if (formData.jobTitle.trim().length < 3) {

      newErrors.jobTitle =
        "Job title must contain at least 3 characters.";

    }

    // Company Name Validation
    if (!formData.companyName.trim()) {

      newErrors.companyName = "Company name is required.";

    } else if (formData.companyName.trim().length < 2) {

      newErrors.companyName =
        "Company name must contain at least 2 characters.";

    }

    // Job URL Validation
    if (formData.jobUrl.trim()) {

      try {

        const url = new URL(formData.jobUrl.trim());

        if (!["http:", "https:"].includes(url.protocol)) {

          newErrors.jobUrl =
            "Please enter a valid job URL.";

        }

      } catch {

        newErrors.jobUrl =
          "Please enter a valid job URL.";

      }

    }

    // Job Description Validation
    if (!formData.jobDescription.trim()) {

      newErrors.jobDescription =
        "Job description is required.";

    } else if (
      formData.jobDescription.trim().length < 50
    ) {

      newErrors.jobDescription =
        "Job description must contain at least 50 characters.";

    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  // Handle Form Submission
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (loading) return;

    // Clear Previous Results
    setSuccess("");
    setResult(null);
    setSavedAnalysis(null);
    setDatabaseError("");
    setApiError("");

    // Validate Form
    if (!validateForm()) return;

    // Start Loading
    setLoading(true);

    try {

      // Send Job Details to FastAPI Backend
      const analysisResult = await analyzeJob(formData);

      // Display Backend Result
      setResult(analysisResult);

      // Save Result to Supabase
      try {

        const savedData = await saveAnalysis(
          formData,
          analysisResult
        );

        setSavedAnalysis(savedData);

        setSuccess(
          "Analysis completed and saved successfully!"
        );

      } catch (error) {

        console.error("Database Error:", error);

        setDatabaseError(
          "Analysis completed, but saving failed: " +
          error.message
        );

      }

    } catch (error) {

      console.error("API Error:", error);

      setApiError(
        error.message || "Failed to analyze job."
      );

    } finally {

      // Stop Loading
      setLoading(false);

    }

  };

  // Reset Form
  const handleReset = () => {

    if (loading) return;

    setFormData({
      jobTitle: "",
      companyName: "",
      jobUrl: "",
      jobDescription: ""
    });

    setErrors({});
    setSuccess("");
    setResult(null);
    setSavedAnalysis(null);
    setDatabaseError("");
    setApiError("");

  };

  // Common Input Styling
  const inputClass = (field) =>
    `w-full bg-slate-950 border ${
      errors[field]
        ? "border-red-500"
        : "border-slate-700"
    } rounded-lg px-4 py-3 text-white
    placeholder:text-slate-500
    focus:outline-none focus:ring-1
    disabled:opacity-60 disabled:cursor-not-allowed
    ${
      errors[field]
        ? "focus:ring-red-500"
        : "focus:ring-blue-500"
    }`;

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-4
                        flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2">

            <ShieldCheck
              size={32}
              className="text-blue-400"
            />

            <h1 className="text-2xl font-bold">
              Job<span className="text-blue-400">Shield</span>
            </h1>

          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2
                       text-slate-400 hover:text-white"
          >

            <ArrowLeft size={18} />
            Dashboard

          </Link>

        </div>

      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Page Heading */}
        <div className="mb-10">

          <div className="flex items-center gap-2 text-blue-400">

            <ScanSearch size={22} />
            Job Fraud Detection

          </div>

          <h1 className="mt-4 text-3xl md:text-4xl font-bold">

            Analyze a Job Posting

          </h1>

          <p className="mt-3 text-slate-400">

            Enter the job details below to check for potential
            fraud indicators before applying.

          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2
                        gap-8 items-start">

          {/* Job Details Card */}
          <div className="bg-slate-900 border border-slate-800
                          rounded-2xl p-6 md:p-8">

            <h2 className="text-2xl font-bold">

              Job Details

            </h2>

            <p className="mt-2 text-slate-400">

              Provide information about the job posting.

            </p>

            {/* Success Message */}
            {success && (

              <div
                role="status"
                className="mt-6 bg-green-500/10
                           border border-green-500/30
                           text-green-400 rounded-lg p-4
                           flex items-center gap-2 text-sm"
              >

                <CheckCircle size={20} />

                {success}

              </div>

            )}

            {/* API Error Message */}
            {apiError && (

              <div
                role="alert"
                className="mt-6 bg-red-500/10
                           border border-red-500/30
                           text-red-400 rounded-lg p-4
                           flex items-start gap-2 text-sm"
              >

                <AlertCircle size={20} className="shrink-0" />

                {apiError}

              </div>

            )}

            {/* Database Error Message */}
            {databaseError && (

              <div
                role="alert"
                className="mt-6 bg-yellow-500/10
                           border border-yellow-500/30
                           text-yellow-400 rounded-lg p-4
                           flex items-start gap-2 text-sm"
              >

                <AlertCircle size={20} className="shrink-0" />

                {databaseError}

              </div>

            )}

            {/* Job Analysis Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 space-y-6"
            >

              {/* Job Title */}
              <div>

                <label
                  htmlFor="jobTitle"
                  className="flex items-center gap-2
                             font-medium mb-3"
                >

                  <Briefcase
                    size={18}
                    className="text-blue-400"
                  />

                  Job Title *

                </label>

                <input
                  type="text"
                  id="jobTitle"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Python Developer"
                  className={inputClass("jobTitle")}
                  aria-invalid={!!errors.jobTitle}
                  disabled={loading}
                  required
                />

                {errors.jobTitle && (

                  <p className="mt-2 text-red-400 text-sm
                                flex items-center gap-2">

                    <AlertCircle size={16} />

                    {errors.jobTitle}

                  </p>

                )}

              </div>

              {/* Company Name */}
              <div>

                <label
                  htmlFor="companyName"
                  className="flex items-center gap-2
                             font-medium mb-3"
                >

                  <Building2
                    size={18}
                    className="text-blue-400"
                  />

                  Company Name *

                </label>

                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. ABC Technologies"
                  className={inputClass("companyName")}
                  aria-invalid={!!errors.companyName}
                  disabled={loading}
                  required
                />

                {errors.companyName && (

                  <p className="mt-2 text-red-400 text-sm
                                flex items-center gap-2">

                    <AlertCircle size={16} />

                    {errors.companyName}

                  </p>

                )}

              </div>

              {/* Job URL */}
              <div>

                <label
                  htmlFor="jobUrl"
                  className="flex items-center gap-2
                             font-medium mb-3"
                >

                  <LinkIcon
                    size={18}
                    className="text-blue-400"
                  />

                  Job URL

                  <span className="text-slate-500 text-sm">
                    (Optional)
                  </span>

                </label>

                <input
                  type="url"
                  id="jobUrl"
                  name="jobUrl"
                  value={formData.jobUrl}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/jobs/..."
                  className={inputClass("jobUrl")}
                  aria-invalid={!!errors.jobUrl}
                  disabled={loading}
                />

                {errors.jobUrl && (

                  <p className="mt-2 text-red-400 text-sm
                                flex items-center gap-2">

                    <AlertCircle size={16} />

                    {errors.jobUrl}

                  </p>

                )}

              </div>

              {/* Job Description */}
              <div>

                <label
                  htmlFor="jobDescription"
                  className="flex items-center gap-2
                             font-medium mb-3"
                >

                  <FileText
                    size={18}
                    className="text-blue-400"
                  />

                  Job Description *

                </label>

                <textarea
                  id="jobDescription"
                  name="jobDescription"
                  rows={7}
                  value={formData.jobDescription}
                  onChange={handleChange}
                  placeholder="Paste the complete job description here..."
                  className={`${inputClass("jobDescription")}
                              resize-y`}
                  aria-invalid={!!errors.jobDescription}
                  disabled={loading}
                  required
                />

                {/* Character Count */}
                <div className="mt-2 flex justify-between
                                text-xs text-slate-500">

                  <span>Minimum 50 characters</span>

                  <span>
                    {formData.jobDescription.trim().length} characters
                  </span>

                </div>

                {errors.jobDescription && (

                  <p className="mt-2 text-red-400 text-sm
                                flex items-center gap-2">

                    <AlertCircle size={16} />

                    {errors.jobDescription}

                  </p>

                )}

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">

                {/* Analyze Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center
                             justify-center gap-2 bg-blue-600
                             hover:bg-blue-700 rounded-lg
                             py-3 font-medium cursor-pointer
                             transition disabled:opacity-60
                             disabled:cursor-not-allowed"
                >

                  {loading ? (

                    <>

                      <LoaderCircle
                        size={20}
                        className="animate-spin"
                      />

                      Analyzing...

                    </>

                  ) : (

                    <>

                      <ScanSearch size={20} />

                      Analyze Job

                    </>

                  )}

                </button>

                {/* Reset Button */}
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
                  className="flex items-center justify-center
                             gap-2 border border-slate-700
                             hover:bg-slate-800 rounded-lg
                             px-6 py-3 cursor-pointer transition
                             disabled:opacity-60
                             disabled:cursor-not-allowed"
                >

                  <RotateCcw size={18} />

                  Reset

                </button>

              </div>

            </form>

          </div>

          {/* Analysis Result Card */}
          <div
            aria-busy={loading}
            className="bg-slate-900 border border-slate-800
                       rounded-2xl p-6 md:p-8"
          >

            <h2 className="text-2xl font-bold">

              Analysis Result

            </h2>

            <p className="mt-2 text-slate-400">

              Your job fraud risk assessment will appear here.

            </p>

            {/* Conditional Rendering */}
            {loading ? (

              /* Loading State */
              <div
                role="status"
                className="flex flex-col items-center
                           justify-center text-center py-20"
              >

                <div className="w-24 h-24 rounded-full
                                bg-blue-500/10 flex
                                items-center justify-center">

                  <LoaderCircle
                    size={48}
                    className="text-blue-400 animate-spin"
                  />

                </div>

                <h3 className="mt-6 text-xl font-semibold">

                  Analyzing Job Posting...

                </h3>

                <p className="mt-3 text-slate-400 max-w-sm">

                  Sending job details to the backend
                  and checking for suspicious indicators.

                </p>

                {/* Animated Dots */}
                <div className="mt-6 flex gap-2">

                  <span className="w-3 h-3 rounded-full
                                   bg-blue-400 animate-bounce">
                  </span>

                  <span className="w-3 h-3 rounded-full
                                   bg-blue-400 animate-bounce
                                   [animation-delay:150ms]">
                  </span>

                  <span className="w-3 h-3 rounded-full
                                   bg-blue-400 animate-bounce
                                   [animation-delay:300ms]">
                  </span>

                </div>

              </div>

            ) : result ? (

              /* Backend Analysis Result */
              <div>

                <RiskResult result={result} />

                {/* Database Saved Status */}
                {savedAnalysis && (

                  <div className="mt-6 bg-green-500/10
                                  border border-green-500/30
                                  rounded-lg p-4">

                    <div className="flex items-center gap-2
                                    text-green-400 font-medium">

                      <CheckCircle size={20} />

                      Saved to Database

                    </div>

                    <p className="mt-2 text-sm text-slate-400">

                      Your analysis has been saved successfully.

                    </p>

                    <Link
                      to="/history"
                      className="inline-block mt-3 text-sm
                                 text-blue-400 hover:text-blue-300"
                    >

                      View Analysis History

                    </Link>

                  </div>

                )}

              </div>

            ) : (

              /* Initial Empty State */
              <div className="flex flex-col items-center
                              justify-center text-center py-20">

                <div className="w-24 h-24 rounded-full
                                bg-blue-500/10 flex
                                items-center justify-center">

                  <ShieldCheck
                    size={48}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="mt-6 text-xl font-semibold">

                  No Analysis Yet

                </h3>

                <p className="mt-3 text-slate-400 max-w-sm">

                  Enter the job details and click Analyze Job
                  to get started.

                </p>

              </div>

            )}

            {/* Information Message */}
            <div className="mt-6 bg-blue-500/10 border
                            border-blue-500/20 rounded-lg
                            p-4 flex items-start gap-3">

              <Info
                size={22}
                className="text-blue-400 shrink-0"
              />

              <p className="text-sm text-slate-400">

                This demo uses backend keyword-based rules.
                A low risk score does not guarantee that
                a job is genuine. Always verify the company
                independently before applying.

              </p>

            </div>

          </div>

        </div>

      </main>

    </div>

  );

}

export default AnalyzeJob;