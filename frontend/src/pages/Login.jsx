
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft
} from "lucide-react";

import { supabase } from "../lib/supabase";

function Login() {

  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Error and loading states
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Login function
  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    // Form validation
    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {

      // Supabase login authentication
      const { data, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password
        });

      if (authError) {

        if (authError.message === "Invalid login credentials") {
          setError("Incorrect email or password.");
        } else {
          setError(authError.message);
        }

        return;
      }

      // Redirect after successful login
      if (data.session) {
        navigate("/dashboard", { replace: true });
      }

    } catch (err) {

      setError(err.message || "Something went wrong.");

    } finally {

      setLoading(false);

    }
  };

  const inputStyle =
    "w-full bg-slate-950 border border-slate-700 rounded-lg pl-11 pr-12 py-3 text-white outline-none focus:border-blue-500";

  return (

    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-md">

        {/* Back to Home */}

        <Link
          to="/"
          className="flex items-center gap-2 text-slate-400 hover:text-blue-400 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* Login Card */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

          {/* Logo */}

          <div className="flex items-center justify-center gap-2 mb-6">

            <ShieldCheck
              size={36}
              className="text-blue-400"
            />

            <h1 className="text-2xl font-bold">
              Job<span className="text-blue-400">Shield</span>
            </h1>

          </div>

          {/* Heading */}

          <h2 className="text-3xl font-bold text-center">
            Welcome Back
          </h2>

          <p className="text-slate-400 text-center mt-2 mb-8">
            Login to your JobShield account
          </p>

          {/* Error Message */}

          {error && (
            <div
              role="alert"
              className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-5 text-sm"
            >
              {error}
            </div>
          )}

          {/* Login Form */}

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            {/* Email Address */}

            <div>

              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={20}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputStyle}
                  autoComplete="email"
                  required
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium"
              >
                Password
              </label>

              <div className="relative">

                <Lock
                  size={20}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputStyle}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-3.5 text-slate-400 cursor-pointer"
                >

                  {showPassword
                    ? <EyeOff size={20} />
                    : <Eye size={20} />}

                </button>

              </div>

            </div>

            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >

              {loading ? "Logging in..." : "Login"}

            </button>

          </form>

          {/* Register Link */}

          <p className="text-center text-slate-400 text-sm mt-6">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-blue-400 hover:underline font-medium"
            >
              Register
            </Link>

          </p>

        </div>

        {/* Footer Text */}

        <p className="text-center text-slate-500 text-sm mt-6">
          Protect your career with JobShield.
        </p>

      </div>

    </div>
  );
}

export default Login;

