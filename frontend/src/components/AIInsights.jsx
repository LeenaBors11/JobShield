import {
  BrainCircuit,
  ShieldAlert,
  FlaskConical,
  Activity,
  Info
} from "lucide-react";


function AIInsights({ stats }) {


  // ==========================================
  // 1. GET ANALYSIS STATISTICS
  // ==========================================

  const total = stats.total || 0;

  const hybridCount = stats.hybridCount || 0;

  const fallbackCount = stats.fallbackCount || 0;

  const demoCount = stats.demoCount || 0;

  const otherCount = stats.otherCount || 0;


  // ==========================================
  // 2. CALCULATE PERCENTAGES
  // ==========================================

  const getPercentage = (count) => {

    return total > 0

      ? (count / total) * 100

      : 0;

  };


  const hybridPercentage = getPercentage(
    hybridCount
  );

  const fallbackPercentage = getPercentage(
    fallbackCount
  );

  const demoPercentage = getPercentage(
    demoCount
  );

  const otherPercentage = getPercentage(
    otherCount
  );


  // ==========================================
  // 3. INSIGHT CARDS
  // ==========================================

  const insightCards = [

    {

      title: "Hybrid AI Analyses",

      value: hybridCount,

      icon: BrainCircuit,

      color: "text-blue-400",

      background: "bg-blue-500/10",

      description: "AI and keyword-based detection"

    },

    {

      title: "Keyword Fallback",

      value: fallbackCount,

      icon: ShieldAlert,

      color: "text-yellow-400",

      background: "bg-yellow-500/10",

      description: "AI unavailable during analysis"

    },

    {

      title: "Demo Analyses",

      value: demoCount,

      icon: FlaskConical,

      color: "text-purple-400",

      background: "bg-purple-500/10",

      description: "Previous keyword-based assessments"

    },

    {

      title: "Hybrid Usage Rate",

      value: total > 0
        ? `${hybridPercentage.toFixed(1)}%`
        : "N/A",

      icon: Activity,

      color: "text-green-400",

      background: "bg-green-500/10",

      description: "Share of analyses using hybrid AI"

    }

  ];


  // ==========================================
  // 4. ANALYSIS DISTRIBUTION
  // ==========================================

  const distribution = [

    {

      name: "Hybrid AI",

      count: hybridCount,

      percentage: hybridPercentage,

      color: "bg-blue-500"

    },

    {

      name: "Keyword Fallback",

      count: fallbackCount,

      percentage: fallbackPercentage,

      color: "bg-yellow-500"

    },

    {

      name: "Demo",

      count: demoCount,

      percentage: demoPercentage,

      color: "bg-purple-500"

    },

    {

      name: "Other",

      count: otherCount,

      percentage: otherPercentage,

      color: "bg-slate-500"

    }

  ];


  // ==========================================
  // 5. USER INTERFACE
  // ==========================================

  return (

    <section className="mb-10">


      {/* Section Heading */}

      <div className="mb-5">

        <div className="flex items-center gap-3">

          <BrainCircuit
            size={26}
            className="text-blue-400"
          />

          <h2 className="text-2xl font-bold">

            AI Analysis Insights

          </h2>

        </div>

        <p className="mt-2 text-sm text-slate-400">

          Understand how your job assessments
          were processed.

        </p>

      </div>


      {/* Insight Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2
                      lg:grid-cols-4 gap-5">

        {insightCards.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="bg-slate-900 border
                         border-slate-800 rounded-2xl
                         p-6 hover:border-slate-600
                         transition"
            >

              <div className={`w-12 h-12 rounded-xl
                               flex items-center
                               justify-center
                               ${item.background}`}>

                <Icon
                  size={24}
                  className={item.color}
                />

              </div>

              <h3 className={`mt-5 text-3xl
                              font-bold ${item.color}`}>

                {item.value}

              </h3>

              <p className="mt-2 font-medium
                            text-slate-300">

                {item.title}

              </p>

              <p className="mt-2 text-xs
                            text-slate-500">

                {item.description}

              </p>

            </div>

          );

        })}

      </div>


      {/* Analysis Method Distribution */}

      <div className="mt-6 bg-slate-900 border
                      border-slate-800 rounded-2xl
                      p-6">

        <h3 className="text-xl font-semibold">

          Analysis Method Distribution

        </h3>

        <p className="mt-2 text-sm text-slate-400">

          Breakdown of detection methods used
          across your saved analyses.

        </p>


        {total > 0 ? (

          <>

            {/* Distribution Progress Bar */}

            <div className="mt-6 flex h-4
                            bg-slate-800 rounded-full
                            overflow-hidden">

              {distribution
                .filter(item => item.count > 0)
                .map((item) => (

                  <div
                    key={item.name}
                    className={`${item.color}
                                h-full transition-all`}
                    style={{
                      width: `${item.percentage}%`
                    }}
                    title={`${item.name}: ${
                      item.percentage.toFixed(1)
                    }%`}
                  />

                ))}

            </div>


            {/* Distribution Legend */}

            <div className="mt-6 grid grid-cols-1
                            sm:grid-cols-2
                            lg:grid-cols-4 gap-4">

              {distribution.map((item) => (

                <div
                  key={item.name}
                  className="flex items-center gap-3"
                >

                  <div className={`w-3 h-3 rounded-full
                                   shrink-0
                                   ${item.color}`}
                  />

                  <div>

                    <p className="text-sm text-slate-300">

                      {item.name}

                    </p>

                    <p className="mt-1 text-sm
                                  font-semibold">

                      {item.count} analyses

                      <span className="ml-2
                                       text-slate-500">

                        ({item.percentage.toFixed(1)}%)

                      </span>

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </>

        ) : (

          <div className="py-10 text-center
                          text-slate-500">

            No analysis data available yet.

          </div>

        )}

      </div>


      {/* AI Information */}

      <div className="mt-5 bg-blue-500/10
                      border border-blue-500/20
                      rounded-xl p-4">

        <div className="flex items-start gap-3">

          <Info
            size={22}
            className="text-blue-400 shrink-0"
          />

          <p className="text-sm text-slate-400">

            Hybrid analysis combines Hugging Face AI
            predictions with keyword-based fraud detection.
            If AI is unavailable, JobShield automatically
            uses keyword-based fallback. Hybrid usage rate
            represents the proportion of hybrid analyses,
            not AI prediction accuracy.

          </p>

        </div>

      </div>

    </section>

  );

}

export default AIInsights;