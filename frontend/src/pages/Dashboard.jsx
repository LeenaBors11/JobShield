
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

import {
  getAnalyses,
  getAnalysisStats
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
  LayoutDashboard
} from "lucide-react";

function Dashboard() {

  // Authentication
  const { user } = useAuth();
  const navigate = useNavigate();

  // State Variables
  const [stats, setStats] = useState({
    total: 0,
    lowRisk: 0,
    mediumRisk: 0,
    highRisk: 0
  });

  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);


  // ==========================================
  // FETCH DASHBOARD DATA
  // ==========================================

  const fetchDashboardData = async () => {

    try {

      setLoading(true);
      setError("");

      // Fetch statistics and analysis records
      const [statsData, analysesData] = await Promise.all([
        getAnalysisStats(),
        getAnalyses()
      ]);

      // Store actual statistics
      setStats(statsData);

      // Store latest five analyses
      setRecentAnalyses(
        analysesData.slice(0, 5)
      );

    } catch (error) {

      console.error("Dashboard error:", error);

      setError(
        error.message || "Failed to load dashboard data."
      );

    } finally {

      setLoading(false);

    }

  };


  // Fetch data when Dashboard opens
  useEffect(() => {

    fetchDashboardData();

  }, []);


  // ==========================================
  // HANDLE LOGOUT
  // ==========================================

  const handleLogout = async () => {

    if (loggingOut) return;

    try {

      setLoggingOut(true);
      setLogoutError("");

      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/login", {
        replace: true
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


  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

  };


  // ==========================================
  // RISK STYLING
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

    return {
      text: "text-red-400",
      badge: "bg-red-500/10 border-red-500/30",
      progress: "bg-red-500"
    };

  };


  // ==========================================
  // STATISTICS CARDS
  // ==========================================

  const statCards = [

    {
      title: "Total Analyzed",
      value: stats.total,
      icon: ClipboardList,
      color: "text-blue-400",
      background: "bg-blue-500/10"
    },

    {
      title: "Low Risk",
      value: stats.lowRisk,
      icon: ShieldCheck,
      color: "text-green-400",
      background: "bg-green-500/10"
    },

    {
      title: "Medium Risk",
      value: stats.mediumRisk,
      icon: AlertTriangle,
      color: "text-yellow-400",
      background: "bg-yellow-500/10"
    },

    {
      title: "High Risk",
      value: stats.highRisk,
      icon: ShieldAlert,
      color: "text-red-400",
      background: "bg-red-500/10"
    }

  ];


  // ==========================================
  // USER INTERFACE
  // ==========================================

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}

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


          {/* Navigation Links */}

          <div className="flex flex-wrap items-center gap-5">

            <Link
              to="/dashboard"
              className="flex items-center gap-2
                         text-blue-400 text-sm"
            >

              <LayoutDashboard size={18} />
              Dashboard

            </Link>

            <Link
              to="/analyze"
              className="flex items-center gap-2
                         text-slate-400 hover:text-white
                         text-sm"
            >

              <ScanSearch size={18} />
              Analyze

            </Link>

            <Link
              to="/history"
              className="flex items-center gap-2
                         text-slate-400 hover:text-white
                         text-sm"
            >

              <HistoryIcon size={18} />
              History

            </Link>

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
                  className="animate-spin"
                />

              ) : (

                <LogOut size={18} />

              )}

              {loggingOut ? "Logging out..." : "Logout"}

            </button>

          </div>

        </div>

      </nav>


      {/* Main Content */}

      <main className="max-w-7xl mx-auto px-6 py-12">


        {/* Welcome Section */}

        <div className="flex flex-col md:flex-row
                        md:items-center justify-between
                        gap-6 mb-10">

          <div>

            <div className="flex items-center gap-2
                            text-blue-400">

              <LayoutDashboard size={22} />
              Your Safety Dashboard

            </div>

            <h1 className="mt-4 text-3xl md:text-4xl
                           font-bold">

              Welcome to JobShield!

            </h1>

            <p className="mt-3 text-slate-400">

              Analyze job postings and track potential
              fraud indicators.

            </p>

            <div className="mt-4 flex items-center
                            gap-2 text-sm text-slate-400
                            break-all">

              <UserCircle
                size={20}
                className="text-blue-400 shrink-0"
              />

              {user?.email || "Authenticated User"}

            </div>

          </div>


          {/* Refresh Button */}

          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="flex items-center justify-center
                       gap-2 border border-slate-700
                       hover:bg-slate-800 rounded-lg
                       px-5 py-3 cursor-pointer
                       disabled:opacity-50"
          >

            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />

            Refresh Dashboard

          </button>

        </div>


        {/* Error Messages */}

        {(error || logoutError) && (

          <div
            role="alert"
            className="mb-8 bg-red-500/10
                       border border-red-500/30
                       rounded-xl p-4 text-red-400"
          >

            <div className="flex items-center gap-3">

              <AlertCircle size={22} />

              {error || logoutError}

            </div>

            {error && (

              <button
                type="button"
                onClick={fetchDashboardData}
                disabled={loading}
                className="mt-3 text-sm underline
                           cursor-pointer"
              >

                Try Again

              </button>

            )}

          </div>

        )}


        {/* Statistics Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2
                        lg:grid-cols-4 gap-5 mb-10">

          {statCards.map((stat) => {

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

                  {loading || error ? "—" : stat.value}

                </h2>

                <p className="mt-2 text-slate-400">

                  {stat.title}

                </p>

              </div>

            );

          })}

        </div>


        {/* Quick Actions */}

        <section className="mb-10">

          <h2 className="text-2xl font-bold mb-5">

            Quick Actions

          </h2>

          <div className="grid grid-cols-1
                          md:grid-cols-2 gap-6">


            {/* Analyze New Job Card */}

            <div className="bg-slate-900 border
                            border-slate-800
                            rounded-2xl p-6">

              <div className="w-14 h-14 bg-blue-500/10
                              rounded-xl flex items-center
                              justify-center">

                <ScanSearch
                  size={28}
                  className="text-blue-400"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold">

                Analyze New Job

              </h3>

              <p className="mt-3 text-slate-400">

                Enter job posting details to check for
                potential fraud indicators before applying.

              </p>

              <Link
                to="/analyze"
                className="mt-6 flex items-center
                           justify-center gap-2
                           bg-blue-600 hover:bg-blue-700
                           rounded-lg px-5 py-3
                           font-medium transition"
              >

                Start Analysis

                <ArrowRight size={18} />

              </Link>

            </div>


            {/* Analysis History Card */}

            <div className="bg-slate-900 border
                            border-slate-800
                            rounded-2xl p-6">

              <div className="w-14 h-14 bg-blue-500/10
                              rounded-xl flex items-center
                              justify-center">

                <HistoryIcon
                  size={28}
                  className="text-blue-400"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold">

                Analysis History

              </h3>

              <p className="mt-3 text-slate-400">

                View, search and manage your previously
                saved job fraud assessments.

              </p>

              <Link
                to="/history"
                className="mt-6 flex items-center
                           justify-center gap-2
                           border border-blue-500/50
                           text-blue-400
                           hover:bg-blue-500/10
                           rounded-lg px-5 py-3
                           font-medium transition"
              >

                View History

                <ArrowRight size={18} />

              </Link>

            </div>

          </div>

        </section>


        {/* Recent Analyses */}

        <section className="bg-slate-900 border
                            border-slate-800
                            rounded-2xl p-6 md:p-8">

          <div className="flex flex-wrap items-center
                          justify-between gap-4">

            <div>

              <h2 className="text-2xl font-bold">

                Recent Analyses

              </h2>

              <p className="mt-2 text-slate-400">

                Your latest saved job assessments.

              </p>

            </div>

            <Link
              to="/history"
              className="flex items-center gap-2
                         text-blue-400 hover:text-blue-300
                         text-sm"
            >

              View All

              <ArrowRight size={18} />

            </Link>

          </div>


          {/* Recent Records */}

          <div className="mt-8 space-y-4">

            {loading ? (

              /* Loading State */

              <div
                role="status"
                className="flex flex-col items-center
                           justify-center py-16"
              >

                <LoaderCircle
                  size={42}
                  className="text-blue-400 animate-spin"
                />

                <p className="mt-4 text-slate-400">

                  Loading your analyses...

                </p>

              </div>

            ) : error ? (

              <div className="py-12 text-center
                              text-slate-400">

                Unable to load recent analyses.
                Please try again.

              </div>

            ) : recentAnalyses.length > 0 ? (

              recentAnalyses.map((item) => {

                const style = getRiskStyle(item.risk_level);

                return (

                  <div
                    key={item.id}
                    className="bg-slate-950 border
                               border-slate-800
                               rounded-xl p-5
                               hover:border-slate-600
                               transition"
                  >

                    <div className="flex flex-col
                                    sm:flex-row
                                    sm:items-center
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

                        <div>

                          <h3 className="font-semibold
                                         text-lg break-words">

                            {item.job_title}

                          </h3>

                          <p className="mt-2 flex items-center
                                        gap-2 text-sm
                                        text-slate-400">

                            <Building2 size={15} />

                            {item.company_name}

                          </p>

                          <p className="mt-2 flex items-center
                                        gap-2 text-xs
                                        text-slate-500">

                            <CalendarDays size={15} />

                            {formatDate(item.created_at)}

                          </p>

                          {item.is_demo && (

                            <p className="mt-2 text-xs
                                          text-blue-400">

                              Demo Analysis

                            </p>

                          )}

                        </div>

                      </div>


                      {/* Risk Score */}

                      <div className="sm:text-right">

                        <h3 className={`text-2xl font-bold
                                        ${style.text}`}>

                          {item.risk_score}%

                        </h3>

                        <span className={`inline-block
                                          mt-2 px-3 py-1
                                          text-xs rounded-full
                                          border
                                          ${style.text}
                                          ${style.badge}`}>

                          {item.risk_level}

                        </span>

                      </div>

                    </div>


                    {/* Risk Progress Bar */}

                    <div className="mt-5 h-2
                                    bg-slate-800
                                    rounded-full
                                    overflow-hidden">

                      <div
                        className={`h-full rounded-full
                                    ${style.progress}`}
                        style={{
                          width: `${item.risk_score}%`
                        }}
                      />

                    </div>

                  </div>

                );

              })

            ) : (

              /* Empty State */

              <div className="flex flex-col items-center
                              justify-center text-center
                              py-16">

                <div className="w-20 h-20 rounded-full
                                bg-blue-500/10 flex
                                items-center justify-center">

                  <ClipboardList
                    size={38}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="mt-6 text-xl font-semibold">

                  No Analyses Yet

                </h3>

                <p className="mt-3 text-slate-400">

                  Analyze your first job posting to
                  start building your history.

                </p>

                <Link
                  to="/analyze"
                  className="mt-6 flex items-center
                             gap-2 bg-blue-600
                             hover:bg-blue-700
                             rounded-lg px-6 py-3"
                >

                  <ScanSearch size={18} />

                  Analyze Your First Job

                </Link>

              </div>

            )}

          </div>

        </section>


        {/* Safety Information */}

        <section className="mt-8 bg-blue-500/10
                            border border-blue-500/20
                            rounded-xl p-5">

          <div className="flex items-start gap-3">

            <Info
              size={24}
              className="text-blue-400 shrink-0"
            />

            <div>

              <h3 className="font-semibold text-blue-400">

                Stay Safe While Job Hunting

              </h3>

              <p className="mt-2 text-sm text-slate-400">

                Never pay recruitment fees or share
                passwords, OTPs or sensitive banking
                information with recruiters.

              </p>

              <p className="mt-2 text-sm text-slate-400">

                JobShield currently uses demo keyword-based
                fraud detection. Always verify companies
                independently before applying.

              </p>

            </div>

          </div>

        </section>

      </main>

    </div>

  );

}

export default Dashboard;
