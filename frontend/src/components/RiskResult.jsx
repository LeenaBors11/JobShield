
import {
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Info
} from "lucide-react";

function RiskResult({ result }) {

  const { score, indicators, recommendations } = result;

  let riskLevel;
  let textColor;
  let bgColor;
  let borderColor;
  let progressColor;

  // Determine Risk Level
  if (score <= 30) {

    riskLevel = "Low Risk";
    textColor = "text-green-400";
    bgColor = "bg-green-500/10";
    borderColor = "border-green-500/30";
    progressColor = "bg-green-500";

  } else if (score <= 69) {

    riskLevel = "Medium Risk";
    textColor = "text-yellow-400";
    bgColor = "bg-yellow-500/10";
    borderColor = "border-yellow-500/30";
    progressColor = "bg-yellow-500";

  } else {

    riskLevel = "High Risk";
    textColor = "text-red-400";
    bgColor = "bg-red-500/10";
    borderColor = "border-red-500/30";
    progressColor = "bg-red-500";

  }

  return (

    <div className="mt-8 space-y-6">

      {/* Demo Label */}
      <div className="text-center text-xs text-slate-400">
        SIMULATED ANALYSIS RESULT
      </div>

      {/* Risk Score Card */}
      <div className={`rounded-xl border p-6 text-center
                       ${bgColor} ${borderColor}`}>

        <div className="flex justify-center">

          {score <= 30 ? (
            <ShieldCheck
              size={48}
              className={textColor}
            />
          ) : (
            <AlertTriangle
              size={48}
              className={textColor}
            />
          )}

        </div>

        <h2 className={`mt-4 text-5xl font-bold ${textColor}`}>
          {score}%
        </h2>

        <p className="mt-2 text-slate-400">
          Fraud Risk Score
        </p>

        <h3 className={`mt-4 text-2xl font-bold ${textColor}`}>
          {riskLevel}
        </h3>

        {/* Progress Bar */}
        <div
          role="progressbar"
          aria-label="Demo fraud risk score"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-6 h-3 bg-slate-800
                     rounded-full overflow-hidden"
        >

          <div
            className={`h-full rounded-full
                        transition-all duration-700
                        ${progressColor}`}
            style={{ width: `${score}%` }}
          />

        </div>

        <div className="flex justify-between
                        mt-2 text-xs text-slate-400">

          <span>0%</span>
          <span>50%</span>
          <span>100%</span>

        </div>

      </div>

      {/* Suspicious Indicators */}
      <div className="bg-slate-950 border
                      border-slate-800 rounded-xl p-5">

        <h3 className="flex items-center gap-2
                       text-lg font-semibold">

          <AlertTriangle
            size={20}
            className="text-yellow-400"
          />

          Suspicious Indicators

        </h3>

        <div className="mt-4 space-y-3">

          {indicators.length > 0 ? (

            indicators.map((indicator, index) => (

              <div
                key={index}
                className="flex items-start gap-3
                           text-slate-300 text-sm"
              >

                <AlertCircle
                  size={18}
                  className="text-yellow-400 shrink-0"
                />

                <span>{indicator}</span>

              </div>

            ))

          ) : (

            <p className="text-green-400 text-sm">
              No suspicious indicators identified in this demo.
            </p>

          )}

        </div>

      </div>

      {/* Recommendations */}
      <div className="bg-slate-950 border
                      border-slate-800 rounded-xl p-5">

        <h3 className="flex items-center gap-2
                       text-lg font-semibold">

          <ShieldCheck
            size={22}
            className="text-blue-400"
          />

          Recommendations

        </h3>

        <div className="mt-4 space-y-3">

          {recommendations.map((item, index) => (

            <div
              key={index}
              className="flex items-start gap-3
                         text-slate-300 text-sm"
            >

              <ShieldCheck
                size={18}
                className="text-blue-400 shrink-0"
              />

              <span>{item}</span>

            </div>

          ))}

        </div>

      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3
                      bg-blue-500/10 border
                      border-blue-500/20
                      rounded-lg p-4">

        <Info
          size={20}
          className="text-blue-400 shrink-0"
        />

        <p className="text-sm text-slate-400">
          This is a simulated result for development
          purposes. It is not an actual AI prediction
          or proof that a job is genuine or fraudulent.
        </p>

      </div>

    </div>

  );
}

export default RiskResult;
