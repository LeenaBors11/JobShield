import { useNavigate } from "react-router-dom";
import {
  ClipboardPaste,
  BrainCircuit,
  FileCheck,
  ArrowRight
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardPaste,
    title: "Paste Job Details",
    description:
      "Copy and paste the job description and other details from LinkedIn, Naukri or any other job portal."
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI Analysis",
    description:
      "Our AI system analyzes the job details and identifies potential fraud indicators."
  },
  {
    number: "03",
    icon: FileCheck,
    title: "View Risk Result",
    description:
      "Review the fraud risk assessment and suspicious indicators before applying."
  }
];

function HowItWorks() {
  const navigate = useNavigate();
  return (
    <section
      id="how-it-works"
      className="bg-slate-950 text-white px-6 py-20"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <p className="text-blue-400 font-semibold tracking-widest">
            HOW IT WORKS
          </p>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold">
            Analyze a Job in 3 Simple Steps
          </h2>

          <p className="mt-4 text-slate-400">
            Make more informed decisions before applying for a job.
          </p>

        </div>

        {/* Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center hover:border-blue-500 transition duration-300"
              >

                <div className="w-16 h-16 mx-auto bg-blue-500/10 rounded-full flex items-center justify-center">

                  <Icon size={32} className="text-blue-400" />

                </div>

                <p className="mt-5 text-blue-400 text-sm font-semibold">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-slate-400 leading-relaxed">
                  {step.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* Get Started Button */}
        <div className="mt-12 flex justify-center">

       <button
  type="button"
  onClick={() => navigate("/analyze")}
  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition cursor-pointer"
>
  Get Started
  <ArrowRight size={20} />
</button>

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;
