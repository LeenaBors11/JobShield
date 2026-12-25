import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  getAnalyses,
  deleteAnalysis
} from "../services/analysisService";

import RiskResult from "../components/RiskResult";
import DownloadReportButton from "../components/DownloadReportButton";

import {
  ShieldCheck,
  ShieldAlert,
  ArrowLeft,
  History as HistoryIcon,
  ClipboardList,
  AlertTriangle,
  Search,
  Briefcase,
  Building2,
  CalendarDays,
  Eye,
  Trash2,
  ScanSearch,
  X,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  BrainCircuit,
  RotateCcw
} from "lucide-react";


function History() {

  // ==========================================
  // 1. STATE VARIABLES
  // ==========================================

  const [analyses, setAnalyses] = useState([]);

  const [search, setSearch] = useState("");

  const [riskFilter, setRiskFilter] = useState("All");

  const [methodFilter, setMethodFilter] = useState("All");

  const [dateFilter, setDateFilter] = useState("All");

  const [selectedAnalysis, setSelectedAnalysis] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [deletingId, setDeletingId] = useState(null);


  // ==========================================
  // 2. FETCH ANALYSIS HISTORY
  // ==========================================

  const fetchAnalyses = async () => {

    try {

      setLoading(true);
      setError("");
      setSuccess("");

      const data = await getAnalyses();

      setAnalyses(data || []);

      setSelectedAnalysis(null);

    } catch (error) {

      console.error("Fetch error:", error);

      setError(
        error.message || "Failed to load analysis history."
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchAnalyses();

  }, []);


  // ==========================================
  // 3. DELETE ANALYSIS
  // ==========================================

  const handleDelete = async (id) => {

    if (deletingId !== null || loading) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this analysis?"
    );

    if (!confirmed) return;

    try {

      setDeletingId(id);
      setError("");
      setSuccess("");

      await deleteAnalysis(id);

      setAnalyses((prev) =>
        prev.filter((item) => item.id !== id)
      );

      setSelectedAnalysis((prev) =>
        prev?.id === id ? null : prev
      );

      setSuccess("Analysis deleted successfully!");

    } catch (error) {

      console.error("Delete error:", error);

      setError(
        error.message || "Failed to delete analysis."
      );

    } finally {

      setDeletingId(null);

    }

  };


  // ==========================================
  // 4. CHECK HYBRID ANALYSIS
  // ==========================================

  const isHybrid = (item) =>

    item.analysis_type === "hybrid" &&
    item.is_demo === false;


  // ==========================================
  // 5. VALIDATE AND FORMAT SCORE
  // ==========================================

  const isValidScore = (value) =>

    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100;


  const formatScore = (value) =>

    isValidScore(value)
      ? Number(value.toFixed(2))
      : "N/A";


  // ==========================================
  // 6. GET KEYWORD SCORE
  // ==========================================

  const getKeywordScore = (item) => {

    if (isValidScore(item.keyword_score)) {

      return item.keyword_score;

    }

    if (!isHybrid(item) && isValidScore(item.risk_score)) {

      return item.risk_score;

    }

    return null;

  };


  // ==========================================
  // 7. GET ANALYSIS METHOD
  // ==========================================

  const getAnalysisMethod = (item) => {

    if (isHybrid(item)) {

      return "hybrid";

    }

    if (
      item.analysis_type === "keyword_fallback" &&
      item.is_demo === true
    ) {

      return "fallback";

    }

    if (
      item.is_demo === true &&
      (
        !item.analysis_type ||
        item.analysis_type === "keyword"
      )
    ) {

      return "demo";

    }

    return "other";

  };


  // ==========================================
  // 8. GET ANALYSIS LABEL
  // ==========================================

  const getAnalysisLabel = (item) => {

    const labels = {

      hybrid: "HYBRID AI ANALYSIS",

      fallback: "KEYWORD FALLBACK",

      demo: "KEYWORD-BASED DEMO",

      other: "KEYWORD / OTHER ANALYSIS"

    };

    return labels[getAnalysisMethod(item)];

  };


  // ==========================================
  // 9. GET ANALYSIS METHOD STYLE
  // ==========================================

  const getMethodStyle = (item) => {

    const method = getAnalysisMethod(item);

    if (method === "hybrid") {

      return "bg-blue-500/10 border-blue-500/30 text-blue-400";

    }

    if (method === "fallback") {

      return "bg-yellow-500/10 border-yellow-500/30 text-yellow-400";

    }

    if (method === "demo") {

      return "bg-purple-500/10 border-purple-500/30 text-purple-400";

    }

    return "bg-slate-500/10 border-slate-500/30 text-slate-400";

  };


  // ==========================================
  // 10. CALCULATE STATISTICS
  // ==========================================

  const totalAnalyses = analyses.length;

  const lowRisk = analyses.filter(
    (item) => item.risk_level === "Low Risk"
  ).length;

  const mediumRisk = analyses.filter(
    (item) => item.risk_level === "Medium Risk"
  ).length;

  const highRisk = analyses.filter(
    (item) => item.risk_level === "High Risk"
  ).length;


  // ==========================================
  // 11. DATE RANGE FILTER
  // ==========================================

  const matchesDateRange = (createdAt) => {

    if (dateFilter === "All") {

      return true;

    }

    if (!createdAt) {

      return false;

    }

    const analysisDate = new Date(createdAt);

    if (Number.isNaN(analysisDate.getTime())) {

      return false;

    }

    const now = new Date();

    const startDate = new Date(now);

    startDate.setHours(0, 0, 0, 0);

    if (dateFilter === "7") {

      startDate.setDate(
        startDate.getDate() - 6
      );

    } else if (dateFilter === "30") {

      startDate.setDate(
        startDate.getDate() - 29
      );

    }

    return (
      analysisDate >= startDate &&
      analysisDate <= now
    );

  };


  // ==========================================
  // 12. SEARCH AND ADVANCED FILTERS
  // ==========================================

  const filteredAnalyses = analyses.filter((item) => {

    const searchText = search.trim().toLowerCase();

    const matchesSearch =

      (item.job_title || "")
        .toLowerCase()
        .includes(searchText) ||

      (item.company_name || "")
        .toLowerCase()
        .includes(searchText);


    const matchesRisk =

      riskFilter === "All" ||
      item.risk_level === riskFilter;


    const matchesMethod =

      methodFilter === "All" ||
      getAnalysisMethod(item) === methodFilter;


    const matchesDate = matchesDateRange(
      item.created_at
    );


    return (
      matchesSearch &&
      matchesRisk &&
      matchesMethod &&
      matchesDate
    );

  });


  // ==========================================
  // 13. RESET ALL FILTERS
  // ==========================================

  const resetFilters = () => {

    setSearch("");

    setRiskFilter("All");

    setMethodFilter("All");

    setDateFilter("All");

  };


  const hasActiveFilters =

    search.trim() !== "" ||
    riskFilter !== "All" ||
    methodFilter !== "All" ||
    dateFilter !== "All";


  // ==========================================
  // 14. RISK STYLING
  // ==========================================

  const getRiskStyle = (riskLevel) => {

    if (riskLevel === "Low Risk") {

      return {

        text: "text-green-400",

        badge: "bg-green-500/10 border-green-500/30",

        progress: "bg-green-500"

      };

    }

    if (riskLevel === "Medium Risk") {

      return {

        text: "text-yellow-400",

        badge: "bg-yellow-500/10 border-yellow-500/30",

        progress: "bg-yellow-500"

      };

    }

    if (riskLevel === "High Risk") {

      return {

        text: "text-red-400",

        badge: "bg-red-500/10 border-red-500/30",

        progress: "bg-red-500"

      };

    }

    return {

      text: "text-slate-400",

      badge: "bg-slate-500/10 border-slate-500/30",

      progress: "bg-slate-500"

    };

  };


  // ==========================================
  // 15. FORMAT DATE
  // ==========================================

  const formatDate = (date) => {

    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {

      return "Not available";

    }

    return parsedDate.toLocaleDateString("en-IN", {

      day: "numeric",

      month: "short",

      year: "numeric"

    });

  };


  // ==========================================
  // 16. STATISTICS CARDS
  // ==========================================

  const stats = [

    {

      title: "Total Analyzed",

      value: totalAnalyses,

      icon: ClipboardList,

      color: "text-blue-400",

      background: "bg-blue-500/10"

    },

    {

      title: "Low Risk",

      value: lowRisk,

      icon: ShieldCheck,

      color: "text-green-400",

      background: "bg-green-500/10"

    },

    {

      title: "Medium Risk",

      value: mediumRisk,

      icon: AlertTriangle,

      color: "text-yellow-400",

      background: "bg-yellow-500/10"

    },

    {

      title: "High Risk",

      value: highRisk,

      icon: ShieldAlert,

      color: "text-red-400",

      background: "bg-red-500/10"

    }

  ];


  // ==========================================
  // 17. COMMON FILTER STYLING
  // ==========================================

  const filterClass = `w-full bg-slate-950
    border border-slate-700 rounded-lg
    px-4 py-3 text-white
    focus:outline-none
    focus:ring-1 focus:ring-blue-500`;


  // ==========================================
  // 18. USER INTERFACE
  // ==========================================

  return (

    <div className="min-h-screen bg-slate-950 text-white">


      {/* ======================================
          NAVBAR
      ====================================== */}

      <nav className="border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-4
                        flex flex-wrap items-center
                        justify-between gap-4">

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


      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <main className="max-w-7xl mx-auto px-6 py-12">


        {/* Page Heading */}

        <div className="flex flex-col md:flex-row
                        md:items-center justify-between
                        gap-6 mb-8">

          <div>

            <div className="flex items-center gap-2
                            text-blue-400">

              <HistoryIcon size={22} />

              Your Activity

            </div>

            <h1 className="mt-4 text-3xl md:text-4xl
                           font-bold">

              Analysis History

            </h1>

            <p className="mt-3 text-slate-400">

              View, search and manage your previous
              job fraud assessments.

            </p>

          </div>


          <Link
            to="/analyze"
            className="flex items-center justify-center
                       gap-2 bg-blue-600 hover:bg-blue-700
                       rounded-lg px-6 py-3 font-medium
                       transition"
          >

            <ScanSearch size={20} />

            Analyze New Job

          </Link>

        </div>


        {/* ======================================
            SUCCESS MESSAGE
        ====================================== */}

        {success && (

          <div
            role="status"
            className="mb-6 bg-green-500/10
                       border border-green-500/30
                       rounded-xl p-4 flex items-center
                       gap-3 text-green-400"
          >

            <CheckCircle size={22} />

            {success}

          </div>

        )}


        {/* ======================================
            ERROR MESSAGE
        ====================================== */}

        {error && (

          <div
            role="alert"
            className="mb-6 bg-red-500/10
                       border border-red-500/30
                       rounded-xl p-4 text-red-400"
          >

            <div className="flex items-center gap-3">

              <AlertCircle size={22} />

              {error}

            </div>


            <button
              type="button"
              onClick={fetchAnalyses}
              disabled={loading || deletingId !== null}
              className="mt-3 flex items-center gap-2
                         text-sm underline cursor-pointer
                         disabled:opacity-50"
            >

              <RefreshCw size={16} />

              Reload History

            </button>

          </div>

        )}


        {/* ======================================
            STATISTICS CARDS
        ====================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2
                        lg:grid-cols-4 gap-5 mb-10">

          {stats.map((stat) => {

            const Icon = stat.icon;

            return (

              <div
                key={stat.title}
                className="bg-slate-900 border
                           border-slate-800 rounded-2xl
                           p-6 hover:border-slate-600
                           transition"
              >

                <div className={`w-12 h-12 rounded-xl
                                 flex items-center
                                 justify-center
                                 ${stat.background}`}>

                  <Icon
                    size={24}
                    className={stat.color}
                  />

                </div>

                <h2 className={`mt-5 text-3xl
                                font-bold ${stat.color}`}>

                  {loading || (error && analyses.length === 0)
                    ? "—"
                    : stat.value}

                </h2>

                <p className="mt-2 text-slate-400">

                  {stat.title}

                </p>

              </div>

            );

          })}

        </div>


        {/* ======================================
            HISTORY SECTION
        ====================================== */}

        <section className="bg-slate-900 border
                            border-slate-800
                            rounded-2xl p-6 md:p-8">

          <div className="flex flex-wrap items-center
                          justify-between gap-4">

            <div>

              <h2 className="text-2xl font-bold">

                Previous Analyses

              </h2>

              <p className="mt-2 text-slate-400">

                Search and filter your saved job analyses.

              </p>

            </div>


            <button
              type="button"
              onClick={fetchAnalyses}
              disabled={loading || deletingId !== null}
              className="flex items-center gap-2
                         border border-slate-700
                         hover:bg-slate-800
                         rounded-lg px-4 py-2
                         cursor-pointer disabled:opacity-50"
            >

              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />

              Refresh

            </button>

          </div>


          {/* ======================================
              ADVANCED SEARCH AND FILTERS
          ====================================== */}

          <div className="mt-6 space-y-4">


            {/* Search Input */}

            <div className="relative">

              <Search
                size={20}
                className="absolute left-4 top-1/2
                           -translate-y-1/2
                           text-slate-500"
              />

              <input
                type="text"
                aria-label="Search job analyses"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search jobs or companies..."
                className="w-full bg-slate-950 border
                           border-slate-700 rounded-lg
                           pl-12 pr-12 py-3
                           focus:outline-none
                           focus:ring-1 focus:ring-blue-500"
              />

              {search && (

                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2
                             -translate-y-1/2
                             text-slate-400 hover:text-white
                             cursor-pointer"
                >

                  <X size={18} />

                </button>

              )}

            </div>


            {/* Filter Options */}

            <div className="grid grid-cols-1
                            sm:grid-cols-2
                            lg:grid-cols-4 gap-4">


              {/* Risk Level Filter */}

              <div>

                <label
                  htmlFor="risk-filter"
                  className="block mb-2 text-sm
                             text-slate-400"
                >

                  Risk Level

                </label>

                <select
                  id="risk-filter"
                  value={riskFilter}
                  onChange={(e) =>
                    setRiskFilter(e.target.value)
                  }
                  className={filterClass}
                >

                  <option value="All">

                    All Risk Levels

                  </option>

                  <option value="Low Risk">

                    Low Risk

                  </option>

                  <option value="Medium Risk">

                    Medium Risk

                  </option>

                  <option value="High Risk">

                    High Risk

                  </option>

                </select>

              </div>


              {/* Analysis Method Filter */}

              <div>

                <label
                  htmlFor="method-filter"
                  className="block mb-2 text-sm
                             text-slate-400"
                >

                  Analysis Method

                </label>

                <select
                  id="method-filter"
                  value={methodFilter}
                  onChange={(e) =>
                    setMethodFilter(e.target.value)
                  }
                  className={filterClass}
                >

                  <option value="All">

                    All Methods

                  </option>

                  <option value="hybrid">

                    Hybrid AI

                  </option>

                  <option value="fallback">

                    Keyword Fallback

                  </option>

                  <option value="demo">

                    Demo Analysis

                  </option>

                  <option value="other">

                    Other Analysis

                  </option>

                </select>

              </div>


              {/* Date Range Filter */}

              <div>

                <label
                  htmlFor="date-filter"
                  className="block mb-2 text-sm
                             text-slate-400"
                >

                  Date Range

                </label>

                <select
                  id="date-filter"
                  value={dateFilter}
                  onChange={(e) =>
                    setDateFilter(e.target.value)
                  }
                  className={filterClass}
                >

                  <option value="All">

                    All Time

                  </option>

                  <option value="Today">

                    Today

                  </option>

                  <option value="7">

                    Last 7 Days

                  </option>

                  <option value="30">

                    Last 30 Days

                  </option>

                </select>

              </div>


              {/* Reset Filters Button */}

              <div className="flex items-end">

                <button
                  type="button"
                  onClick={resetFilters}
                  disabled={!hasActiveFilters}
                  className="w-full flex items-center
                             justify-center gap-2
                             border border-blue-500/30
                             text-blue-400 rounded-lg
                             px-4 py-3
                             hover:bg-blue-500/10
                             cursor-pointer transition
                             disabled:opacity-50
                             disabled:cursor-not-allowed"
                >

                  <RotateCcw size={18} />

                  Reset Filters

                </button>

              </div>

            </div>


            {/* Matching Records Count */}

            {!loading &&
              !(error && analyses.length === 0) && (

              <div
                role="status"
                className="flex flex-wrap items-center
                           justify-between gap-3
                           border-b border-slate-800 pb-4"
              >

                <p className="text-sm text-slate-400">

                  Showing{" "}

                  <span className="text-blue-400
                                   font-semibold">

                    {filteredAnalyses.length}

                  </span>

                  {" "}of{" "}

                  <span className="text-white
                                   font-semibold">

                    {analyses.length}

                  </span>

                  {" "}analyses

                </p>

                {hasActiveFilters && (

                  <span className="text-xs text-blue-400">

                    Filters active

                  </span>

                )}

              </div>

            )}

          </div>


          {/* ======================================
              ANALYSIS RECORDS
          ====================================== */}

          <div className="mt-8 space-y-4">

            {loading ? (


              /* Loading State */

              <div
                role="status"
                className="flex flex-col items-center
                           justify-center py-20"
              >

                <LoaderCircle
                  size={48}
                  className="text-blue-400 animate-spin"
                />

                <h3 className="mt-5 text-xl font-semibold">

                  Loading Analysis History...

                </h3>

                <p className="mt-2 text-slate-400">

                  Retrieving your saved analyses.

                </p>

              </div>

            ) : error && analyses.length === 0 ? (


              /* Error State */

              <div className="py-12 text-center
                              text-slate-400">

                Unable to load analysis history.
                Please try again.

              </div>

            ) : filteredAnalyses.length > 0 ? (


              /* Display Matching Records */

              filteredAnalyses.map((item) => {

                const style = getRiskStyle(item.risk_level);

                const hybrid = isHybrid(item);

                const method = getAnalysisMethod(item);

                const keywordScore = getKeywordScore(item);

                const aiScore = hybrid
                  ? item.ai_score
                  : null;

                const prediction = hybrid
                  ? item.ai_prediction
                  : null;

                const predictionLabel = String(
                  prediction?.label || ""
                ).toUpperCase();

                const predictionColor =

                  predictionLabel === "SCAM"
                    ? "text-red-400"
                    : predictionLabel === "SAFE"
                      ? "text-green-400"
                      : "text-slate-400";


                return (

                  <div
                    key={item.id}
                    className="bg-slate-950 border
                               border-slate-800 rounded-xl
                               p-5 hover:border-slate-600
                               transition"
                  >

                    <div className="flex flex-col
                                    md:flex-row
                                    md:items-center
                                    justify-between gap-4">


                      {/* Job Information */}

                      <div className="flex items-start gap-4">

                        <div className="w-12 h-12
                                        bg-blue-500/10
                                        rounded-xl flex
                                        items-center
                                        justify-center
                                        shrink-0">

                          <Briefcase
                            size={24}
                            className="text-blue-400"
                          />

                        </div>


                        <div className="min-w-0">

                          <h3 className="text-lg font-semibold
                                         break-words">

                            {item.job_title}

                          </h3>

                          <p className="mt-2 flex items-center
                                        gap-2 text-sm
                                        text-slate-400">

                            <Building2 size={16} />

                            {item.company_name}

                          </p>

                          <p className="mt-2 flex items-center
                                        gap-2 text-xs
                                        text-slate-500">

                            <CalendarDays size={15} />

                            {formatDate(item.created_at)}

                          </p>


                          {/* Analysis Method Label */}

                          <div className={`mt-3 inline-flex
                                          items-center gap-2
                                          px-3 py-1 rounded-lg
                                          text-xs border
                                          ${getMethodStyle(item)}`}>

                            {hybrid ? (

                              <BrainCircuit size={15} />

                            ) : (

                              <ScanSearch size={15} />

                            )}

                            {getAnalysisLabel(item)}

                          </div>

                        </div>

                      </div>


                      {/* Final Risk Score */}

                      <div className="md:text-right">

                        <h3 className={`text-3xl font-bold
                                        ${style.text}`}>

                          {isValidScore(item.risk_score)
                            ? `${formatScore(item.risk_score)}/100`
                            : "N/A"}

                        </h3>

                        <span className={`inline-block mt-2
                                          px-3 py-1 text-xs
                                          rounded-full border
                                          ${style.text}
                                          ${style.badge}`}>

                          {item.risk_level}

                        </span>

                      </div>

                    </div>


                    {/* Final Risk Progress Bar */}

                    <div
                      role="progressbar"
                      aria-label="Final fraud risk score"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={
                        isValidScore(item.risk_score)
                          ? item.risk_score
                          : undefined
                      }
                      className="mt-5 h-2 bg-slate-800
                                 rounded-full overflow-hidden"
                    >

                      <div
                        className={`h-full rounded-full
                                    ${style.progress}`}
                        style={{
                          width: `${
                            isValidScore(item.risk_score)
                              ? item.risk_score
                              : 0
                          }%`
                        }}
                      />

                    </div>


                    {/* ======================================
                        SCORE BREAKDOWN
                    ====================================== */}

                    <div className="mt-5 grid grid-cols-1
                                    sm:grid-cols-2 gap-4">


                      {/* Keyword Score */}

                      <div className="bg-slate-900 border
                                      border-slate-800
                                      rounded-xl p-4">

                        <div className="flex items-center
                                        gap-2 text-blue-400">

                          <ScanSearch size={20} />

                          <span className="text-sm">

                            Keyword Score

                          </span>

                        </div>

                        <h3 className="mt-3 text-2xl
                                       font-bold text-blue-400">

                          {isValidScore(keywordScore)
                            ? `${formatScore(keywordScore)}/100`
                            : "N/A"}

                        </h3>

                        <div className="mt-3 h-2 bg-slate-800
                                        rounded-full overflow-hidden">

                          <div
                            className="h-full bg-blue-500
                                       rounded-full"
                            style={{
                              width: `${
                                isValidScore(keywordScore)
                                  ? keywordScore
                                  : 0
                              }%`
                            }}
                          />

                        </div>

                      </div>


                      {/* AI Scam Score */}

                      <div className="bg-slate-900 border
                                      border-slate-800
                                      rounded-xl p-4">

                        <div className="flex items-center
                                        gap-2 text-purple-400">

                          <BrainCircuit size={20} />

                          <span className="text-sm">

                            AI Scam Score

                          </span>

                        </div>

                        <h3 className="mt-3 text-2xl
                                       font-bold text-purple-400">

                          {isValidScore(aiScore)
                            ? `${formatScore(aiScore)}/100`
                            : "N/A"}

                        </h3>

                        <div className="mt-3 h-2 bg-slate-800
                                        rounded-full overflow-hidden">

                          <div
                            className="h-full bg-purple-500
                                       rounded-full"
                            style={{
                              width: `${
                                isValidScore(aiScore)
                                  ? aiScore
                                  : 0
                              }%`
                            }}
                          />

                        </div>

                      </div>

                    </div>


                    {/* ======================================
                        AI PREDICTION SUMMARY
                    ====================================== */}

                    {hybrid && prediction?.success === true && (

                      <div className="mt-4 bg-slate-900
                                      border border-slate-800
                                      rounded-xl p-4 space-y-3">

                        <div className="flex items-center
                                        justify-between gap-3">

                          <span className="text-sm
                                           text-slate-400">

                            AI Prediction

                          </span>

                          <span className={`font-semibold
                                            ${predictionColor}`}>

                            {predictionLabel || "N/A"}

                          </span>

                        </div>


                        <div className="flex items-center
                                        justify-between gap-3">

                          <span className="text-sm
                                           text-slate-400">

                            Model Confidence

                          </span>

                          <span className="font-semibold
                                           text-purple-400">

                            {isValidScore(prediction.confidence)
                              ? `${formatScore(prediction.confidence)}%`
                              : "N/A"}

                          </span>

                        </div>


                        <p className="text-xs text-slate-500">

                          Model confidence is not proof
                          that a job is genuine or fraudulent.

                        </p>

                      </div>

                    )}


                    {/* Keyword Fallback Message */}

                    {method === "fallback" && (

                      <div className="mt-4 bg-yellow-500/10
                                      border border-yellow-500/20
                                      rounded-lg p-3">

                        <p className="text-xs text-yellow-400">

                          AI was unavailable during this analysis.
                          The result uses keyword-based detection only.

                        </p>

                      </div>

                    )}


                    {/* Other Keyword Analysis Message */}

                    {!hybrid && method !== "fallback" && (

                      <p className="mt-4 text-xs text-slate-500">

                        AI prediction is unavailable for
                        this keyword-based record.

                      </p>

                    )}


                    {/* ======================================
                        ACTION BUTTONS
                    ====================================== */}

                    <div className="mt-5 flex flex-wrap
                                    justify-end gap-3">
<DownloadReportButton analysis={item} />
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedAnalysis(item)
                        }
                        className="flex items-center gap-2
                                   border border-blue-500/30
                                   text-blue-400 rounded-lg
                                   px-4 py-2 text-sm
                                   hover:bg-blue-500/10
                                   cursor-pointer transition"
                      >

                        <Eye size={17} />

                        View Details

                      </button>


                      <button
                        type="button"
                        disabled={deletingId !== null}
                        onClick={() => handleDelete(item.id)}
                        className="flex items-center gap-2
                                   border border-red-500/30
                                   text-red-400 rounded-lg
                                   px-4 py-2 text-sm
                                   hover:bg-red-500/10
                                   cursor-pointer transition
                                   disabled:opacity-50
                                   disabled:cursor-not-allowed"
                      >

                        {deletingId === item.id ? (

                          <>

                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                            />

                            Deleting...

                          </>

                        ) : (

                          <>

                            <Trash2 size={17} />

                            Delete

                          </>

                        )}

                      </button>

                    </div>

                  </div>

                );

              })

            ) : (


              /* ======================================
                 EMPTY STATE
              ====================================== */

              <div className="flex flex-col items-center
                              justify-center text-center
                              py-16">

                <div className="w-20 h-20 rounded-full
                                bg-blue-500/10 flex
                                items-center justify-center">

                  {analyses.length === 0 ? (

                    <HistoryIcon
                      size={38}
                      className="text-blue-400"
                    />

                  ) : (

                    <Search
                      size={38}
                      className="text-blue-400"
                    />

                  )}

                </div>


                <h3 className="mt-6 text-xl font-semibold">

                  {analyses.length === 0
                    ? "No Analysis History"
                    : "No Matching Results"}

                </h3>


                <p className="mt-3 text-slate-400">

                  {analyses.length === 0
                    ? "Analyze a job to start building your history."
                    : "Try another search or change your filters."}

                </p>


                {analyses.length === 0 ? (

                  <Link
                    to="/analyze"
                    className="mt-6 bg-blue-600
                               hover:bg-blue-700
                               rounded-lg px-6 py-3"
                  >

                    Analyze Your First Job

                  </Link>

                ) : (

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 flex items-center
                               gap-2 bg-blue-600
                               hover:bg-blue-700
                               rounded-lg px-6 py-3
                               cursor-pointer"
                  >

                    <RotateCcw size={18} />

                    Clear Filters

                  </button>

                )}

              </div>

            )}

          </div>

        </section>


        {/* ======================================
            VIEW DETAILS PANEL
        ====================================== */}

        {selectedAnalysis && (

          <section className="mt-8 bg-slate-900
                              border border-slate-700
                              rounded-2xl p-6 md:p-8">

            <div className="flex items-center
                            justify-between mb-6">

              <h2 className="text-xl font-bold">

                Analysis Details

              </h2>
          
              <button
                type="button"
                aria-label="Close analysis details"
                onClick={() => setSelectedAnalysis(null)}
                className="text-slate-400 hover:text-white
                           cursor-pointer"
              >

                <X size={24} />

              </button>

            </div>


            <div className="space-y-5">


              {/* Job Title */}

              <div>

                <p className="text-sm text-slate-400">

                  Job Title

                </p>

                <p className="mt-1 font-medium">

                  {selectedAnalysis.job_title}

                </p>

              </div>


              {/* Company Name */}

              <div>

                <p className="text-sm text-slate-400">

                  Company Name

                </p>

                <p className="mt-1 font-medium">

                  {selectedAnalysis.company_name}

                </p>

              </div>


              {/* Job URL */}

              <div>

                <p className="text-sm text-slate-400">

                  Job URL

                </p>

                <p className="mt-1 text-blue-400 break-all">

                  {selectedAnalysis.job_url || "Not provided"}

                </p>

              </div>


              {/* Analysis Date */}

              <div>

                <p className="text-sm text-slate-400">

                  Analysis Date

                </p>

                <p className="mt-1 font-medium">

                  {formatDate(selectedAnalysis.created_at)}

                </p>

              </div>


              {/* Analysis Method */}

              <div>

                <p className="text-sm text-slate-400">

                  Analysis Method

                </p>

                <span className={`inline-flex items-center
                                  mt-2 px-3 py-1
                                  rounded-lg text-xs border
                                  ${getMethodStyle(selectedAnalysis)}`}>

                  {getAnalysisLabel(selectedAnalysis)}

                </span>

              </div>


              {/* Job Description */}

              <div>

                <p className="text-sm text-slate-400">

                  Job Description

                </p>

                <div className="mt-2 bg-slate-950
                                border border-slate-800
                                rounded-xl p-4
                                text-slate-300
                                whitespace-pre-wrap
                                break-words">

                  {selectedAnalysis.job_description}

                </div>

              </div>


              {/* Complete Hybrid Risk Result */}

              <RiskResult
                result={{

                  score: selectedAnalysis.risk_score,

                  riskLevel: selectedAnalysis.risk_level,

                  analysisType:
                    selectedAnalysis.analysis_type || "keyword",

                  isDemo: selectedAnalysis.is_demo,

                  keywordScore:
                    getKeywordScore(selectedAnalysis),

                  aiScore: isHybrid(selectedAnalysis)
                    ? selectedAnalysis.ai_score
                    : null,

                  aiPrediction: isHybrid(selectedAnalysis)
                    ? selectedAnalysis.ai_prediction
                    : null,

                  indicators:
                    selectedAnalysis.indicators || [],

                  recommendations:
                    selectedAnalysis.recommendations || []

                }}
              />


              {/* Disclaimer */}

              <p className="text-xs text-slate-500">

                These are previously saved automated
                risk assessments. Always verify the company
                independently before applying or sharing
                personal information.

              </p>

            </div>

          </section>

        )}

      </main>

    </div>

  );

}

export default History;