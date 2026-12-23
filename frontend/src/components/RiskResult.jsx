import {
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Info,
  BrainCircuit,
  ScanSearch,
  Cpu
} from "lucide-react";

function RiskResult({ result }) {

  const {
    score,
    indicators = [],
    recommendations = [],
    analysisType,
    keywordScore,
    aiScore,
    aiPrediction,
    isDemo
  } = result;

  // Determine Analysis Type
  const isHybrid =
    analysisType === "hybrid" &&
    isDemo === false;

  const hasAiPrediction =
    isHybrid && aiPrediction?.success === true;

  // Validate Numeric Scores
  const isValidScore = (value) =>
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100;

  const formatScore = (value) =>
    isValidScore(value)
      ? Number(value.toFixed(2))
      : "N/A";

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

  // AI Prediction Label
  const predictionLabel =
    String(aiPrediction?.label || "").toUpperCase();

  const predictionColor =
    predictionLabel === "SCAM"
      ? "text-red-400"
      : predictionLabel === "SAFE"
        ? "text-green-400"
        : "text-slate-400";

  return (

    <div className="mt-8 space-y-6">

      {/* Dynamic Analysis Label */}
      <div className="bg-blue-500/10 border
                      border-blue-500/20
                      rounded-xl p-4">

        <div className="flex items-center
                        justify-center gap-2
                        text-blue-400 font-semibold
                        text-sm">

          {isHybrid ? (
            <BrainCircuit size={20} />
          ) : (
            <ScanSearch size={20} />
          )}

          {isHybrid
            ? "HYBRID AI ANALYSIS"
            : isDemo
              ? "KEYWORD-BASED DEMO ANALYSIS"
              : "KEYWORD-BASED ANALYSIS"}

        </div>

        <p className="mt-2 text-center
                      text-xs text-slate-400">

          {isHybrid
            ? "Hugging Face AI + Keyword Detection"
            : "Keyword-based fraud detection. AI results are unavailable."}

        </p>

      </div>

      {/* Risk Score Card */}
      <div className={`rounded-xl border p-6
                       text-center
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

        <h2 className={`mt-4 text-5xl
                        font-bold ${textColor}`}>

          {formatScore(score)}/100

        </h2>

        <p className="mt-2 text-slate-400">
          Final Fraud Risk Score
        </p>

        <h3 className={`mt-4 text-2xl
                        font-bold ${textColor}`}>

          {riskLevel}

        </h3>

        {/* Progress Bar */}
        <div
          role="progressbar"
          aria-label="Final fraud risk score"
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
            style={{
              width: `${isValidScore(score) ? score : 0}%`
            }}
          />

        </div>

        <div className="flex justify-between
                        mt-2 text-xs text-slate-400">

          <span>0</span>
          <span>50</span>
          <span>100</span>

        </div>

      </div>

      {/* Score Breakdown */}
      <div>

        <h3 className="text-lg font-semibold mb-4">
          Score Breakdown
        </h3>

        <div className="grid grid-cols-1
                        sm:grid-cols-2 gap-4">

          {/* Keyword Score */}
          <div className="bg-slate-950 border
                          border-slate-800
                          rounded-xl p-4">

            <ScanSearch
              size={26}
              className="text-blue-400"
            />

            <p className="mt-3 text-sm
                          text-slate-400">

              Keyword Score

            </p>

            <h3 className="mt-2 text-3xl
                           font-bold text-blue-400">

              {isValidScore(keywordScore)
                ? `${formatScore(keywordScore)}/100`
                : !isHybrid && isValidScore(score)
                  ? `${formatScore(score)}/100`
                  : "N/A"}

            </h3>

            <div className="mt-4 h-2
                            bg-slate-800
                            rounded-full overflow-hidden">

              <div
                className="h-full bg-blue-500
                           rounded-full
                           transition-all duration-700"
                style={{
                  width: `${
                    isValidScore(keywordScore)
                      ? keywordScore
                      : !isHybrid && isValidScore(score)
                        ? score
                        : 0
                  }%`
                }}
              />

            </div>

            <p className="mt-3 text-xs
                          text-slate-500">

              Based on suspicious words
              and predefined rules.

            </p>

          </div>

          {/* AI Score */}
          <div className="bg-slate-950 border
                          border-slate-800
                          rounded-xl p-4">

            <BrainCircuit
              size={26}
              className="text-purple-400"
            />

            <p className="mt-3 text-sm
                          text-slate-400">

              AI Scam Score

            </p>

            <h3 className="mt-2 text-3xl
                           font-bold text-purple-400">

              {isHybrid && isValidScore(aiScore)
                ? `${formatScore(aiScore)}/100`
                : "N/A"}

            </h3>

            <div className="mt-4 h-2
                            bg-slate-800
                            rounded-full overflow-hidden">

              <div
                className="h-full bg-purple-500
                           rounded-full
                           transition-all duration-700"
                style={{
                  width: `${
                    isHybrid && isValidScore(aiScore)
                      ? aiScore
                      : 0
                  }%`
                }}
              />

            </div>

            <p className="mt-3 text-xs
                          text-slate-500">

              Based on the pretrained
              AI model prediction.

            </p>

          </div>

        </div>

      </div>

      {/* AI Model Prediction */}
      {hasAiPrediction && (

        <div className="bg-slate-950 border
                        border-slate-800
                        rounded-xl p-5">

          <h3 className="flex items-center gap-2
                         text-lg font-semibold">

            <Cpu
              size={22}
              className="text-purple-400"
            />

            AI Model Prediction

          </h3>

          <div className="mt-5 space-y-4">

            {/* Prediction Label */}
            <div className="flex items-center
                            justify-between">

              <span className="text-sm
                               text-slate-400">

                Prediction

              </span>

              <span className={`font-semibold
                                ${predictionColor}`}>

                {predictionLabel || "N/A"}

              </span>

            </div>

            {/* Model Confidence */}
            <div className="flex items-center
                            justify-between">

              <span className="text-sm
                               text-slate-400">

                Model Confidence

              </span>

              <span className="font-semibold
                               text-purple-400">

                {isValidScore(aiPrediction.confidence)
                  ? `${formatScore(aiPrediction.confidence)}%`
                  : "N/A"}

              </span>

            </div>

            {/* Safe Score */}
            <div className="flex items-center
                            justify-between">

              <span className="text-sm
                               text-slate-400">

                Safe Score

              </span>

              <span className="font-semibold
                               text-green-400">

                {formatScore(aiPrediction.safeScore)}

              </span>

            </div>

            {/* Scam Score */}
            <div className="flex items-center
                            justify-between">

              <span className="text-sm
                               text-slate-400">

                Scam Score

              </span>

              <span className="font-semibold
                               text-red-400">

                {formatScore(aiPrediction.scamScore)}

              </span>

            </div>

            {/* Model Information */}
            <div className="border-t
                            border-slate-800 pt-4">

              <p className="text-xs
                            text-slate-500">

                AI Model

              </p>

              <p className="mt-2 text-sm
                            text-slate-300
                            break-all">

                {aiPrediction.modelId || "Not available"}

              </p>

            </div>

          </div>

        </div>

      )}

      {/* AI Fallback Message */}
      {!isHybrid && (

        <div className="flex items-start gap-3
                        bg-yellow-500/10 border
                        border-yellow-500/20
                        rounded-lg p-4">

          <AlertTriangle
            size={20}
            className="text-yellow-400 shrink-0"
          />

          <p className="text-sm text-yellow-400">

            AI analysis is unavailable for this result.
            The assessment is based on keyword rules.

          </p>

        </div>

      )}

      {/* Suspicious Indicators */}
      <div className="bg-slate-950 border
                      border-slate-800
                      rounded-xl p-5">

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

              No suspicious indicators identified.
              Independent verification is still recommended.

            </p>

          )}

        </div>

      </div>

      {/* Recommendations */}
      <div className="bg-slate-950 border
                      border-slate-800
                      rounded-xl p-5">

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

          This assessment identifies potential job fraud
          risks using automated analysis. AI confidence
          and risk scores are not verified probabilities
          of fraud. Always verify the company independently
          before applying, sharing personal information
          or making payments.

        </p>

      </div>

    </div>

  );
}

export default RiskResult;