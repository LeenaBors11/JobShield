import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import DashboardCharts from "../components/DashboardCharts";
import AIInsights from "../components/AIInsights";

import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

import {
  getAnalyses,
  calculateAnalysisStats,
} from "../services/analysisService";

import {
  ShieldCheck,
  ShieldAlert,
  ScanSearch,
  History as HistoryIcon,
  ClipboardList,
  AlertTriangle,
  ArrowRight,
  LogOut,
  UserCircle,
  Briefcase,
  Building2,
  CalendarDays,
  LoaderCircle,
  RefreshCw,
  AlertCircle,
  Info,
  LayoutDashboard,
  Activity,
  ChartPie,
  Menu,
  X,
} from "lucide-react";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // State variables
  const [stats, setStats] = useState(
    calculateAnalysisStats([])
  );

  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [allAnalyses, setAllAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const analysesData = await getAnalyses();

      const statsData = calculateAnalysisStats(
        analysesData
      );

      setStats(statsData);
      setAllAnalyses(analysesData);
      setRecentAnalyses(analysesData.slice(0, 5));

    } catch (error) {
      console.error("Dashboard error:", error);

      setError(
        error.message || "Failed to load dashboard data."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Handle logout
  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);
      setLogoutError("");

      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/login", {
        replace: true,
      });

    } catch (error) {
      console.error("Logout error:", error);

      setLogoutError(
        error.message || "Failed to log out."
      );

    } finally {
      setLoggingOut(false);
    }
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Get analysis type
  const getAnalysisLabel = (item) => {
    if (
      item.analysis_type === "hybrid" &&
      item.is_demo === false
    ) {
      return "Hybrid AI Analysis";
    }

    if (
      item.analysis_type === "keyword_fallback" &&
      item.is_demo === true
    ) {
      return "Keyword Fallback";
    }

    if (
      item.is_demo === true &&
      (
        !item.analysis_type ||
        item.analysis_type === "keyword"
      )
    ) {
      return "Keyword Demo Analysis";
    }

    return "Keyword / Other Analysis";
  };

  // Risk styling
  const getRiskStyle = (riskLevel) => {
    if (riskLevel === "Low Risk") {
      return {
        text: "text-green-400",
        badge: "bg-green-500/10 border-green-500/30",
        progress: "bg-green-500",
      };
    }

    if (riskLevel === "Medium Risk") {
      return {
        text: "text-yellow-400",
        badge: "bg-yellow-500/10 border-yellow-500/30",
        progress: "bg-yellow-500",
      };
    }

    if (riskLevel === "High Risk") {
      return {
        text: "text-red-400",
        badge: "bg-red-500/10 border-red-500/30",
        progress: "bg-red-500",
      };
    }

    return {
      text: "text-slate-400",
      badge: "bg-slate-500/10 border-slate-500/30",
      progress: "bg-slate-500",
    };
  };

  // Statistics cards
  const statCards = [
    {
      title: "Total Analyzed",
      value: stats.total,
      icon: ClipboardList,
      color: "text-blue-400",
      background: "bg-blue-500/10",
      description: "All saved job analyses",
    },
    {
      title: "Low Risk",
      value: stats.lowRisk,
      icon: ShieldCheck,
      color: "text-green-400",
      background: "bg-green-500/10",
      description: "Lower detected fraud risk",
    },
    {
      title: "Medium Risk",
      value: stats.mediumRisk,
      icon: AlertTriangle,
      color: "text-yellow-400",
      background: "bg-yellow-500/10",
      description: "Requires additional verification",
    },
    {
      title: "High Risk",
      value: stats.highRisk,
      icon: ShieldAlert,
      color: "text-red-400",
      background: "bg-red-500/10",
      description: "Strong detected fraud indicators",
    },
    {
      title: "Average Risk Score",
      value:
        stats.averageRiskScore === null
          ? "N/A"
          : `${stats.averageRiskScore}/100`,
      icon: Activity,
      color: "text-purple-400",
      background: "bg-purple-500/10",
      description: "Average score across saved analyses",
    },
    {
      title: "High Risk Percentage",
      value: `${stats.highRiskPercentage}%`,
      icon: ChartPie,
      color: "text-orange-400",
      background: "bg-orange-500/10",
      description: "Share of analyses classified as high risk",
    },
  ];

  // Navigation links
  const navLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Analyze",
      path: "/analyze",
      icon: ScanSearch,
    },
    {
      name: "History",
      path: "/history",
      icon: HistoryIcon,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">

      {/* Responsive Navbar */}
      <nav className="border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-4 sm:px-6
                        py-3 sm:py-4 flex items-center
                        justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">

            <ShieldCheck
              className="w-7 h-7 sm:w-8 sm:h-8
                         text-blue-400 shrink-0"
            />

            <h1 className="text-xl sm:text-2xl font-bold">
              Job<span className="text-blue-400">Shield</span>
            </h1>

          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-5">

            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 text-sm
                    ${
                      link.path === "/dashboard"
                        ? "text-blue-400"
                        : "text-slate-400 hover:text-white"
                    }`}
                >
                  <Icon size={18} />
                  {link.name}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-2
                         border border-red-500/30
                         text-red-400 hover:bg-red-500/10
                         rounded-lg px-4 py-2
                         text-sm cursor-pointer
                         disabled:opacity-50"
            >
              {loggingOut ? (
                <LoaderCircle
                  size={18}
                  className="animate-spin motion-reduce:animate-none"
                />
              ) : (
                <LogOut size={18} />
              )}

              {loggingOut ? "Logging out..." : "Logout"}
            </button>

          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="dashboard-mobile-menu"
            className="md:hidden w-11 h-11 flex items-center
                       justify-center rounded-lg
                       hover:bg-slate-800 cursor-pointer"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile navigation */}
        <div
          id="dashboard-mobile-menu"
          hidden={!isMenuOpen}
          className="md:hidden border-t border-slate-800"
        >
          <div className="px-4 py-4 space-y-2">

            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3
                              px-4 py-3 rounded-lg
                    ${
                      link.path === "/dashboard"
                        ? "bg-blue-500/10 text-blue-400"
                        : "text-slate-400 hover:bg-slate-800"
                    }`}
                >
                  <Icon size={20} />
                  {link.name}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full flex items-center
                         justify-center gap-2
                         border border-red-500/30
                         text-red-400 hover:bg-red-500/10
                         rounded-lg px-4 py-3
                         cursor-pointer disabled:opacity-50"
            >
              {loggingOut ? (
                <LoaderCircle
                  size={18}
                  className="animate-spin motion-reduce:animate-none"
                />
              ) : (
                <LogOut size={18} />
              )}

              {loggingOut ? "Logging out..." : "Logout"}
            </button>

          </div>
        </div>

      </nav>

      {/* Main content */}
      <main className="max-w-7xl mx-auto
                       px-4 sm:px-6 py-6 sm:py-12">

        {/* Welcome section */}
        <div className="flex flex-col md:flex-row
                        md:items-center justify-between
                        gap-4 sm:gap-6 mb-6 sm:mb-10">

          <div className="min-w-0">

            <div className="flex items-center gap-2
                            text-blue-400 text-sm sm:text-base">

              <LayoutDashboard size={22} className="shrink-0" />

              Your Safety Dashboard

            </div>

            <h1 className="mt-4 text-2xl sm:text-3xl
                           md:text-4xl font-bold">

              Welcome to JobShield!

            </h1>

            <p className="mt-3 text-sm sm:text-base text-slate-400">

              Analyze job postings and track potential
              fraud indicators with hybrid AI insights.

            </p>

            <div className="mt-4 flex items-center
                            gap-2 text-sm text-slate-400">

              <UserCircle
                size={20}
                className="text-blue-400 shrink-0"
              />

              <span className="min-w-0 break-all">
                {user?.email || "Authenticated User"}
              </span>

            </div>

          </div>

          {/* Refresh button */}
          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="w-full md:w-auto shrink-0
                       flex items-center justify-center
                       gap-2 border border-slate-700
                       hover:bg-slate-800 rounded-lg
                       px-5 py-3 cursor-pointer
                       disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={
                loading
                  ? "animate-spin motion-reduce:animate-none"
                  : ""
              }
            />

            Refresh Dashboard

          </button>

        </div>

        {/* Error messages */}
        {(error || logoutError) && (
          <div
            role="alert"
            className="mb-6 sm:mb-8 bg-red-500/10
                       border border-red-500/30
                       rounded-xl p-4 text-red-400"
          >
            <div className="flex items-start gap-3">

              <AlertCircle size={22} className="shrink-0" />

              <span className="min-w-0 break-words">
                {error || logoutError}
              </span>

            </div>

            {error && (
              <button
                type="button"
                onClick={fetchDashboardData}
                disabled={loading}
                className="mt-3 text-sm underline cursor-pointer"
              >
                Try Again
              </button>
            )}

          </div>
        )}

        {/* Statistics section */}
        <section className="mb-6 sm:mb-10">

          <div className="mb-5">

            <h2 className="text-xl sm:text-2xl font-bold">
              Analysis Overview
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Statistics from your saved job assessments.
            </p>

          </div>

          <div className="grid grid-cols-2
                          lg:grid-cols-3 gap-3 sm:gap-5">

            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="min-w-0 bg-slate-900 border
                             border-slate-800 rounded-2xl
                             p-3 sm:p-6 hover:border-slate-600
                             transition"
                >

                  <div className={`w-10 h-10 sm:w-12 sm:h-12
                                   rounded-xl flex items-center
                                   justify-center
                                   ${stat.background}`}>

                    <Icon
                      className={`w-5 h-5 sm:w-6 sm:h-6
                                  ${stat.color}`}
                    />

                  </div>

                  <h2 className={`mt-3 sm:mt-5
                                  text-xl sm:text-3xl
                                  font-bold break-words
                                  ${stat.color}`}>

                    {loading || error ? "—" : stat.value}

                  </h2>

                  <p className="mt-2 text-sm sm:text-base
                                font-medium text-slate-300
                                break-words">

                    {stat.title}

                  </p>

                  <p className="mt-2 text-xs text-slate-500
                                leading-relaxed break-words">

                    {stat.description}

                  </p>

                </div>
              );
            })}

          </div>

        </section>

        {/* Dashboard charts */}
        {!loading && !error && (
          <div className="w-full min-w-0">

            <DashboardCharts
              stats={stats}
              analyses={allAnalyses}
            />

          </div>
        )}

        {/* AI insights */}
        {!loading && !error && (
          <div className="w-full min-w-0 break-words">

            <AIInsights stats={stats} />

          </div>
        )}

        {/* Quick actions */}
        <section className="mb-6 sm:mb-10">

          <h2 className="text-xl sm:text-2xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1
                          md:grid-cols-2 gap-4 sm:gap-6">

            {/* Analyze new job card */}
            <div className="min-w-0 bg-slate-900 border
                            border-slate-800 rounded-2xl
                            p-4 sm:p-6">

              <div className="w-12 h-12 sm:w-14 sm:h-14
                              bg-blue-500/10 rounded-xl
                              flex items-center justify-center">

                <ScanSearch
                  size={28}
                  className="text-blue-400"
                />

              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-semibold">
                Analyze New Job
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-400">
                Enter job posting details to check for
                potential fraud indicators before applying.
              </p>

              <Link
                to="/analyze"
                className="mt-6 w-full flex items-center
                           justify-center gap-2
                           bg-blue-600 hover:bg-blue-700
                           rounded-lg px-5 py-3
                           font-medium transition"
              >
                Start Analysis
                <ArrowRight size={18} />
              </Link>

            </div>

            {/* Analysis history card */}
            <div className="min-w-0 bg-slate-900 border
                            border-slate-800 rounded-2xl
                            p-4 sm:p-6">

              <div className="w-12 h-12 sm:w-14 sm:h-14
                              bg-blue-500/10 rounded-xl
                              flex items-center justify-center">

                <HistoryIcon
                  size={28}
                  className="text-blue-400"
                />

              </div>

              <h3 className="mt-5 text-lg sm:text-xl font-semibold">
                Analysis History
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-400">
                View, search and manage your previously
                saved job fraud assessments.
              </p>

              <Link
                to="/history"
                className="mt-6 w-full flex items-center
                           justify-center gap-2
                           border border-blue-500/50
                           text-blue-400 hover:bg-blue-500/10
                           rounded-lg px-5 py-3
                           font-medium transition"
              >
                View History
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </section>

        {/* Recent analyses */}
        <section className="min-w-0 bg-slate-900 border
                            border-slate-800 rounded-2xl
                            p-4 sm:p-6 md:p-8">

          <div className="flex flex-wrap items-center
                          justify-between gap-4">

            <div className="min-w-0">

              <h2 className="text-xl sm:text-2xl font-bold">
                Recent Analyses
              </h2>

              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Your latest saved job assessments.
              </p>

            </div>

            <Link
              to="/history"
              className="flex items-center gap-2
                         text-blue-400 hover:text-blue-300
                         text-sm py-2"
            >
              View All
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="mt-6 sm:mt-8 space-y-4">

            {loading ? (

              <div
                role="status"
                className="flex flex-col items-center
                           justify-center py-10 sm:py-16"
              >

                <LoaderCircle
                  size={42}
                  className="text-blue-400 animate-spin
                             motion-reduce:animate-none"
                />

                <p className="mt-4 text-slate-400">
                  Loading your analyses...
                </p>

              </div>

            ) : error ? (

              <div className="py-12 text-center text-slate-400">

                Unable to load recent analyses.
                Please try again.

              </div>

            ) : recentAnalyses.length > 0 ? (

              recentAnalyses.map((item) => {
                const style = getRiskStyle(item.risk_level);

                return (
                  <div
                    key={item.id}
                    className="min-w-0 bg-slate-950 border
                               border-slate-800 rounded-xl
                               p-3 sm:p-5 hover:border-slate-600
                               transition"
                  >

                    <div className="flex flex-col sm:flex-row
                                    sm:items-center
                                    justify-between gap-4">

                      {/* Job information */}
                      <div className="flex items-start
                                      gap-3 sm:gap-4 min-w-0">

                        <div className="w-10 h-10 sm:w-12 sm:h-12
                                        bg-blue-500/10 rounded-xl
                                        flex items-center
                                        justify-center shrink-0">

                          <Briefcase
                            size={24}
                            className="text-blue-400"
                          />

                        </div>

                        <div className="min-w-0 flex-1">

                          <h3 className="font-semibold
                                         text-base sm:text-lg
                                         break-words">

                            {item.job_title}

                          </h3>

                          <p className="mt-2 flex items-start
                                        gap-2 text-sm
                                        text-slate-400">

                            <Building2
                              size={15}
                              className="shrink-0 mt-0.5"
                            />

                            <span className="min-w-0 break-words">
                              {item.company_name}
                            </span>

                          </p>

                          <p className="mt-2 flex items-center
                                        gap-2 text-xs
                                        text-slate-500">

                            <CalendarDays
                              size={15}
                              className="shrink-0"
                            />

                            {formatDate(item.created_at)}

                          </p>

                          <p className="mt-2 text-xs
                                        text-blue-400 break-words">

                            {getAnalysisLabel(item)}

                          </p>

                        </div>

                      </div>

                      {/* Risk score */}
                      <div className="flex flex-wrap
                                      items-center gap-3
                                      sm:block sm:text-right
                                      shrink-0">

                        <h3 className={`text-xl sm:text-2xl
                                        font-bold ${style.text}`}>

                          {item.risk_score}/100

                        </h3>

                        <span className={`inline-block
                                          sm:mt-2 px-3 py-1
                                          text-xs rounded-full
                                          border ${style.text}
                                          ${style.badge}`}>

                          {item.risk_level}

                        </span>

                      </div>

                    </div>

                    {/* Risk progress bar */}
                    <div className="mt-5 h-2 bg-slate-800
                                    rounded-full overflow-hidden">

                      <div
                        className={`h-full rounded-full
                                    ${style.progress}`}
                        style={{
                          width: `${item.risk_score}%`,
                        }}
                      />

                    </div>

                  </div>
                );
              })

            ) : (

              <div className="flex flex-col items-center
                              justify-center text-center
                              py-10 sm:py-16">

                <div className="w-16 h-16 sm:w-20 sm:h-20
                                rounded-full bg-blue-500/10
                                flex items-center justify-center">

                  <ClipboardList
                    size={38}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  No Analyses Yet
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-400">
                  Analyze your first job posting to
                  start building your history.
                </p>

                <Link
                  to="/analyze"
                  className="mt-6 w-full sm:w-auto
                             flex items-center justify-center
                             gap-2 bg-blue-600 hover:bg-blue-700
                             rounded-lg px-4 sm:px-6 py-3
                             text-sm sm:text-base"
                >
                  <ScanSearch size={18} />
                  Analyze Your First Job
                </Link>

              </div>

            )}

          </div>

        </section>

        {/* Safety information */}
        <section className="mt-6 sm:mt-8 bg-blue-500/10
                            border border-blue-500/20
                            rounded-xl p-4 sm:p-5">

          <div className="flex items-start gap-3">

            <Info
              size={24}
              className="text-blue-400 shrink-0"
            />

            <div className="min-w-0">

              <h3 className="font-semibold text-blue-400">
                Stay Safe While Job Hunting
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Never pay recruitment fees or share
                passwords, OTPs or sensitive banking
                information with recruiters.
              </p>

              <p className="mt-2 text-sm text-slate-400">
                JobShield uses hybrid AI and keyword-based
                fraud detection, with keyword fallback
                when AI is unavailable.
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Risk scores are automated assessments,
                not verified probabilities of fraud.
                Always verify job offers independently.
              </p>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;