
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft
} from "lucide-react";

import { supabase } from "../lib/supabase";

function Register() {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    // Form validation
    if (!fullName.trim() || !email.trim() ||
        !password || !confirmPassword) {

      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {

      // Supabase registration
      const { data, error: authError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password: password,

          options: {
            data: {
              full_name: fullName.trim()
            },

            emailRedirectTo:
              `${window.location.origin}/login`
          }
        });

      if (authError) {
        setError(authError.message);
        return;
      }

      if (data.session) {
        setSuccess("Account created successfully.");
      } else {
        setSuccess(
          "Registration submitted! Please check your email for a verification link."
        );
      }

      // Clear form
      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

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

        {/* Registration Card */}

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
            Create Account
          </h2>

          <p className="text-slate-400 text-center mt-2 mb-8">
            Start your safer job search today.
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

          {/* Success Message */}

          {success && (
            <div
              role="status"
              className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-lg mb-5 text-sm"
            >
              {success}
            </div>
          )}

          {/* Registration Form */}

          <form
            onSubmit={handleRegister}
            className="space-y-5"
          >

            {/* Full Name */}

            <div>

              <label htmlFor="fullName" className="block mb-2 text-sm font-medium">
                Full Name
              </label>

              <div className="relative">

                <User
                  size={20}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputStyle}
                  autoComplete="name"
                  required
                />

              </div>

            </div>

            {/* Email Address */}

            <div>

              <label htmlFor="email" className="block mb-2 text-sm font-medium">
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

              <label htmlFor="password" className="block mb-2 text-sm font-medium">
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
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputStyle}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-400"
                >

                  {showPassword
                    ? <EyeOff size={20} />
                    : <Eye size={20} />}

                </button>

              </div>

              <p className="text-xs text-slate-500 mt-2">
                Minimum 8 characters
              </p>

            </div>

            {/* Confirm Password */}

            <div>

              <label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium">
                Confirm Password
              </label>

              <div className="relative">

                <Lock
                  size={20}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  className={inputStyle}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-3 top-3.5 text-slate-400"
                >

                  {showConfirmPassword
                    ? <EyeOff size={20} />
                    : <Eye size={20} />}

                </button>

              </div>

            </div>

            {/* Register Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >

              {loading
                ? "Creating Account..."
                : "Create Account"}

            </button>

          </form>

          {/* Login Link */}

          <p className="text-center text-slate-400 text-sm mt-6">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-blue-400 hover:underline font-medium"
            >
              Login
            </Link>

          </p>

        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          Protect your career with JobShield.
        </p>

      </div>

    </div>

  );
}

export default Register;

