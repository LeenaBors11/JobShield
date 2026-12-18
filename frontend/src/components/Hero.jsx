import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ScanSearch,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle
} from "lucide-react";

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="bg-slate-950 text-white px-6 py-24 md:py-32">

      <div className="max-w-5xl mx-auto text-center">

        {/* AI Label */}
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-full text-sm">

          <Sparkles size={18} />
          AI-Powered Job Fraud Detection

        </div>

        {/* Main Heading */}
        <h1 className="mt-8 text-4xl md:text-6xl font-bold leading-tight">

          Find Your Dream Job.

          <span className="block text-blue-400">
            Not a Scam.
          </span>

        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed">

          Protect your career with JobShield.
          Analyze suspicious job postings from LinkedIn,
          Naukri and other job portals before you apply.

        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

          <button
  type="button"
  onClick={() => navigate("/analyze")}
  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition cursor-pointer"
>
  <ScanSearch size={20} />
  Analyze Job
  <ArrowRight size={18} />
</button>

          <a
            href="#features"
            className="border border-slate-700 hover:bg-slate-800 px-6 py-3 rounded-lg font-medium transition"
          >
            Learn More
          </a>

        </div>

        {/* Highlights */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-slate-400 text-sm">

          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-400" />
            Fraud Risk Analysis
          </div>

          <div className="flex items-center gap-2">
            <Zap size={18} className="text-blue-400" />
            AI-Powered
          </div>

          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="text-blue-400" />
            Easy to Use
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
