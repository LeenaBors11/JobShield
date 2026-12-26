import { useState, useRef } from "react";
import { Link } from "react-router-dom";

import RiskResult from "../components/RiskResult";
import AnalysisLoader from "../components/AnalysisLoader";
import ErrorAlert from "../components/ErrorAlert";

import { analyzeJob } from "../services/apiService";
import { getApiErrorMessage } from "../utils/apiError";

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
  CheckCircle,
} from "lucide-react";

const initialFormData = {
  jobTitle: "",
  companyName: "",
  jobUrl: "",
  jobDescription: "",
};

function AnalyzeJob() {

  // Form state
  const [formData, setFormData] = useState(initialFormData);

  // Application states
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [savedAnalysis, setSavedAnalysis] = useState(false);
  const [apiError, setApiError] = useState("");

  // Prevent duplicate submissions
  const submittingRef = useRef(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
    setResult(null);
    setSavedAnalysis(false);
    setApiError("");
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    const title = formData.jobTitle.trim();
    const company = formData.companyName.trim();
    const url = formData.jobUrl.trim();
    const description = formData.jobDescription.trim();

    // Job title validation
    if (!title) {
      newErrors.jobTitle = "Job title is required.";
    } else if (title.length < 3) {
      newErrors.jobTitle =
        "Job title must contain at least 3 characters.";
    } else if (title.length > 150) {
      newErrors.jobTitle =
        "Job title cannot exceed 150 characters.";
    }

    // Company name validation
    if (!company) {
      newErrors.companyName = "Company name is required.";
    } else if (company.length < 2) {
      newErrors.companyName =
        "Company name must contain at least 2 characters.";
    } else if (company.length > 150) {
      newErrors.companyName =
        "Company name cannot exceed 150 characters.";
    }

    // Job URL validation
    if (url) {
      if (url.length > 2048) {
        newErrors.jobUrl =
          "Job URL cannot exceed 2048 characters.";
      } else {
        try {
          const parsedUrl = new URL(url);

          if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            newErrors.jobUrl =
              "Please enter a valid HTTP or HTTPS URL.";
          }
        } catch {
          newErrors.jobUrl =
            "Please enter a valid job URL.";
        }
      }
    }

    // Job description validation
    if (!description) {
      newErrors.jobDescription =
        "Job description is required.";
    } else if (description.length < 50) {
      newErrors.jobDescription =
        "Job description must contain at least 50 characters.";
    } else if (description.length > 10000) {
      newErrors.jobDescription =
        "Job description cannot exceed 10000 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingRef.current || loading) return;

    setSuccess("");
    setResult(null);
    setSavedAnalysis(false);
    setApiError("");

    if (!validateForm()) return;

    submittingRef.current = true;
    setLoading(true);

    try {
      const analysisResult = await analyzeJob(formData);

      setResult(analysisResult);

      // Backend has already saved the analysis
      setSavedAnalysis(true);

      setSuccess(
        "Analysis completed and saved successfully!"
      );

    } catch (error) {

      setApiError(getApiErrorMessage(error));

    } finally {

      submittingRef.current = false;
      setLoading(false);

    }
  };

  // Reset form
  const handleReset = () => {

    if (loading || submittingRef.current) return;

    setFormData({ ...initialFormData });
    setErrors({});
    setSuccess("");
    setResult(null);
    setSavedAnalysis(false);
    setApiError("");
  };

  // Common responsive input styling
  const inputClass = (field) =>
    `w-full min-w-0 bg-slate-950 border ${
      errors[field]
        ? "border-red-500"
        : "border-slate-700"
    } rounded-lg px-3 sm:px-4 py-3 text-base text-white
    placeholder:text-slate-500
    focus:outline-none focus:ring-1
    disabled:opacity-60 disabled:cursor-not-allowed
    ${
      errors[field]
        ? "focus:ring-red-500"
        : "focus:ring-blue-500"
    }`;

  // Form field configuration
  const fields = [
    {
      name: "jobTitle",
      label: "Job Title",
      icon: Briefcase,
      type: "text",
      placeholder: "e.g. Python Developer",
      required: true,
      maxLength: 150,
    },
    {
      name: "companyName",
      label: "Company Name",
      icon: Building2,
      type: "text",
      placeholder: "e.g. ABC Technologies",
      required: true,
      maxLength: 150,
    },
    {
      name: "jobUrl",
      label: "Job URL",
      icon: LinkIcon,
      type: "url",
      placeholder: "https://linkedin.com/jobs/...",
      required: false,
      maxLength: 2048,
    },
    {
      name: "jobDescription",
      label: "Job Description",
      icon: FileText,
      type: "textarea",
      placeholder: "Paste the complete job description here...",
      required: true,
      maxLength: 10000,
    },
  ];

  return (

    <div className="min-h-screen w-full bg-slate-950 text-white">

      {/* Responsive Navbar */}
      <nav className="border-b border-slate-800">

        <div className="max-w-7xl mx-auto
                        px-4 sm:px-6 py-3 sm:py-4
                        flex items-center justify-between gap-3">

          <Link to="/" className="flex items-center gap-2">

            <ShieldCheck
              className="w-7 h-7 sm:w-8 sm:h-8
                         text-blue-400 shrink-0"
            />

            <h1 className="text-xl sm:text-2xl font-bold">
              Job<span className="text-blue-400">Shield</span>
            </h1>

          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2
                       text-sm sm:text-base
                       text-slate-400 hover:text-white
                       py-2 shrink-0"
          >
            <ArrowLeft size={18} />
            Dashboard
          </Link>

        </div>

      </nav>

      {/* Main content */}
      <main className="max-w-7xl mx-auto
                       px-4 sm:px-6 py-6 sm:py-12">

        {/* Page heading */}
        <div className="mb-6 sm:mb-10">

          <div className="flex items-center gap-2 text-blue-400">

            <ScanSearch size={22} />
            Job Fraud Detection

          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl
                         md:text-4xl font-bold">

            Analyze a Job Posting

          </h1>

          <p className="mt-3 text-slate-400">

            Enter the job details below to check for potential
            fraud indicators before applying.

          </p>

        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2
                        gap-4 sm:gap-8 items-start">

          {/* Job details card */}
          <div className="bg-slate-900 border border-slate-800
                          rounded-2xl min-w-0
                          p-4 sm:p-6 md:p-8">

            <h2 className="text-xl sm:text-2xl font-bold">
              Job Details
            </h2>

            <p className="mt-2 text-slate-400">
              Provide information about the job posting.
            </p>

            {/* Success message */}
            {success && (

              <div
                role="status"
                className="mt-6 bg-green-500/10
                           border border-green-500/30
                           text-green-400 rounded-lg p-4
                           flex items-center gap-2 text-sm"
              >

                <CheckCircle size={20} className="shrink-0" />

                {success}

              </div>

            )}

            {/* Reusable error component */}
            {apiError && (

              <div className="mt-6">

                <ErrorAlert
                  message={apiError}
                  onClose={() => setApiError("")}
                />

              </div>

            )}

            {/* Job analysis form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 sm:mt-8 space-y-5 sm:space-y-6"
            >

              {fields.map((field) => {

                const Icon = field.icon;

                const commonProps = {
                  id: field.name,
                  name: field.name,
                  value: formData[field.name],
                  onChange: handleChange,
                  placeholder: field.placeholder,
                  disabled: loading,
                  required: field.required,
                  maxLength: field.maxLength,
                  "aria-invalid": !!errors[field.name],
                  "aria-describedby": errors[field.name]
                    ? `${field.name}-error`
                    : undefined,
                };

                return (

                  <div key={field.name}>

                    <label
                      htmlFor={field.name}
                      className="flex flex-wrap items-center
                                 gap-2 font-medium mb-3"
                    >

                      <Icon
                        size={18}
                        className="text-blue-400"
                      />

                      {field.label}

                      {field.required ? (
                        " *"
                      ) : (
                        <span className="text-slate-500 text-sm">
                          (Optional)
                        </span>
                      )}

                    </label>

                    {/* Input or textarea */}
                    {field.type === "textarea" ? (

                      <textarea
                        {...commonProps}
                        rows={7}
                        className={`${inputClass(field.name)}
                                    resize-y min-h-36`}
                      />

                    ) : (

                      <input
                        {...commonProps}
                        type={field.type}
                        className={inputClass(field.name)}
                      />

                    )}

                    {/* Description character count */}
                    {field.name === "jobDescription" && (

                      <div className="mt-2 flex flex-wrap
                                      gap-2 justify-between
                                      text-xs text-slate-500">

                        <span>Minimum 50 characters</span>

                        <span>
                          {formData.jobDescription.length}/10000
                        </span>

                      </div>

                    )}

                    {/* Field validation error */}
                    {errors[field.name] && (

                      <p
                        id={`${field.name}-error`}
                        className="mt-2 text-red-400 text-sm
                                   flex items-center gap-2"
                      >

                        <AlertCircle
                          size={16}
                          className="shrink-0"
                        />

                        {errors[field.name]}

                      </p>

                    )}

                  </div>

                );

              })}

              {/* Responsive action buttons */}
              <div className="flex flex-col sm:flex-row
                              gap-3 sm:gap-4">

                {/* Analyze button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto flex-1
                             flex items-center justify-center
                             gap-2 bg-blue-600
                             hover:bg-blue-700 rounded-lg
                             py-3 font-medium cursor-pointer
                             transition disabled:opacity-60
                             disabled:cursor-not-allowed"
                >

                  {loading ? (

                    <>
                      <LoaderCircle
                        size={20}
                        className="animate-spin
                                   motion-reduce:animate-none"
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

                {/* Reset button */}
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
                  className="w-full sm:w-auto
                             flex items-center justify-center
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

          {/* Analysis result card */}
          <div
            aria-busy={loading}
            className="bg-slate-900 border border-slate-800
                       rounded-2xl min-w-0
                       p-4 sm:p-6 md:p-8"
          >

            <h2 className="text-xl sm:text-2xl font-bold">
              Analysis Result
            </h2>

            <p className="mt-2 text-slate-400">
              Your job fraud risk assessment will appear here.
            </p>

            {/* Loading state */}
            {loading ? (

              <div className="mt-6">

                <AnalysisLoader />

              </div>

            ) : result ? (

              /* Backend analysis result */
              <div className="mt-6 min-w-0 break-words">

                <RiskResult result={result} />

                {/* Database saved status */}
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

              /* Initial empty state */
              <div className="flex flex-col items-center
                              justify-center text-center
                              py-10 sm:py-20">

                <div className="w-16 h-16 sm:w-24 sm:h-24
                                rounded-full bg-blue-500/10
                                flex items-center justify-center">

                  <ShieldCheck
                    className="w-8 h-8 sm:w-12 sm:h-12
                               text-blue-400"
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

            {/* Information message */}
            <div className="mt-6 bg-blue-500/10
                            border border-blue-500/20
                            rounded-lg p-3 sm:p-4
                            flex items-start gap-2 sm:gap-3">

              <Info
                size={22}
                className="text-blue-400 shrink-0"
              />

              <p className="text-sm text-slate-400">

                This assessment uses hybrid AI and keyword-based
                detection when AI is available, and may fall
                back to keyword rules. A low risk score does not
                guarantee that a job is genuine. Always verify
                the company independently before applying.

              </p>

            </div>

          </div>

        </div>

      </main>

    </div>

  );
}

export default AnalyzeJob;