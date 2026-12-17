import { ShieldCheck, Code, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck size={32} className="text-blue-400" />

              <h2 className="text-2xl font-bold">
                Job<span className="text-blue-400">Shield</span>
              </h2>
            </div>

            <p className="text-slate-400 leading-relaxed">
              An AI-powered job fraud detection platform designed
              to help job seekers identify suspicious job postings
              and make safer career decisions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="#home" className="hover:text-blue-400">
                  Home
                </a>
              </li>

              <li>
                <a href="#features" className="hover:text-blue-400">
                  Features
                </a>
              </li>

              <li>
                <a href="#how-it-works" className="hover:text-blue-400">
                  How It Works
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Connect With Us
            </h3>

            <div className="space-y-4 text-slate-400">

              <a
                href="https://github.com/LeenaBors11/JobShield"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-blue-400"
              >
                <Code size={20} />
                GitHub
              </a>

              <div className="flex items-center gap-3">
                <Mail size={20} />
                Contact Us
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-slate-500 text-sm">

          <p className="mb-3">
            JobShield provides risk assessments, not guarantees
            of job legitimacy.
          </p>

          <p>
            © {new Date().getFullYear()} JobShield.
            All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;