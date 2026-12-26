import {
  BrainCircuit,
  ShieldAlert,
  BarChart3,
  History,
  Lock,
  Globe
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Analysis",
    description:
      "Analyze job descriptions using a pre-trained AI model."
  },
  {
    icon: ShieldAlert,
    title: "Fraud Detection",
    description:
      "Identify suspicious patterns and potential job scams."
  },
  {
    icon: BarChart3,
    title: "Risk Assessment",
    description:
      "Understand the potential risk of a job posting."
  },
  {
    icon: History,
    title: "Analysis History",
    description:
      "Access and review previously analyzed job postings."
  },
  {
    icon: Lock,
    title: "Secure Authentication",
    description:
      "Access your personal dashboard through secure login."
  },
  {
    icon: Globe,
    title: "Multiple Job Platforms",
    description:
      "Analyze job posts from LinkedIn, Naukri and other websites."
  }
];

function Features() {
  return (
    <section
      id="features"
      className="bg-slate-950 text-white
                 px-4 sm:px-6 py-12 sm:py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-8 md:mb-12">

          <p className="text-blue-400 font-semibold
                        tracking-widest text-xs sm:text-sm">
            FEATURES
          </p>

          <h2 className="mt-3 sm:mt-4
                         text-2xl sm:text-3xl md:text-4xl
                         font-bold">
            Why Choose JobShield?
          </h2>

          <p className="mt-3 sm:mt-4 text-slate-400
                        text-sm sm:text-base">
            Tools designed to help you make safer career decisions.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1
                        md:grid-cols-2 lg:grid-cols-3
                        gap-4 sm:gap-6">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="min-w-0 bg-slate-900
                           border border-slate-800
                           rounded-xl p-4 sm:p-6
                           hover:border-blue-500
                           md:hover:-translate-y-1
                           transition duration-300
                           motion-reduce:transition-none
                           motion-reduce:transform-none"
              >

                <div className="w-10 h-10 sm:w-12 sm:h-12
                                bg-blue-500/10 rounded-lg
                                flex items-center justify-center">

                  <Icon
                    className="w-6 h-6 sm:w-7 sm:h-7
                               text-blue-400"
                  />

                </div>

                <h3 className="mt-4 sm:mt-5
                               text-lg sm:text-xl
                               font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-2 sm:mt-3
                              text-slate-400
                              text-sm sm:text-base
                              leading-relaxed break-words">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Features;