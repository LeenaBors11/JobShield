
import { jsPDF } from "jspdf";


// ==========================================
// 1. VALIDATE AND FORMAT SCORE
// ==========================================

const formatScore = (value) => {

  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > 100
  ) {
    return "N/A";
  }

  return `${Number(value.toFixed(2))}/100`;

};


// ==========================================
// 2. FORMAT DATE
// ==========================================

const formatDate = (value) => {

  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleString("en-IN");

};


// ==========================================
// 3. GET ANALYSIS METHOD
// ==========================================

const getAnalysisMethod = (type, isDemo) => {

  if (type === "hybrid" && isDemo === false) {
    return "Hybrid AI Analysis";
  }

  if (type === "keyword_fallback" && isDemo === true) {
    return "Keyword Fallback";
  }

  if (
    isDemo === true &&
    (!type || type === "keyword")
  ) {
    return "Keyword Demo Analysis";
  }

  return "Keyword / Other Analysis";

};


// ==========================================
// 4. NORMALIZE ANALYSIS DATA
// ==========================================

const normalizeAnalysis = (analysis) => {

  const type =
    analysis.analysisType ??
    analysis.analysis_type ??
    "keyword";

  const isDemo =
    analysis.isDemo ??
    analysis.is_demo;

  const hybrid =
    type === "hybrid" && isDemo === false;

  const score =
    analysis.score ??
    analysis.risk_score;

  const keywordScore =
    analysis.keywordScore ??
    analysis.keyword_score ??
    (!hybrid ? score : null);

  const prediction = hybrid
    ? analysis.aiPrediction ??
      analysis.ai_prediction
    : null;

  return {

    jobTitle:
      analysis.jobTitle ??
      analysis.job_title ??
      "Not provided",

    companyName:
      analysis.companyName ??
      analysis.company_name ??
      "Not provided",

    jobUrl:
      analysis.jobUrl ??
      analysis.job_url ??
      "Not provided",

    jobDescription:
      analysis.jobDescription ??
      analysis.job_description ??
      "Not provided",

    createdAt:
      analysis.createdAt ??
      analysis.created_at,

    score,

    riskLevel:
      analysis.riskLevel ??
      analysis.risk_level ??
      "Not available",

    keywordScore,

    aiScore: hybrid
      ? analysis.aiScore ??
        analysis.ai_score
      : null,

    aiPrediction:
      prediction?.success === true
        ? prediction
        : null,

    method: getAnalysisMethod(type, isDemo),

    indicators: Array.isArray(analysis.indicators)
      ? analysis.indicators
      : [],

    recommendations: Array.isArray(
      analysis.recommendations
    )
      ? analysis.recommendations
      : []

  };

};


// ==========================================
// 5. GENERATE PDF REPORT
// ==========================================

export function downloadAnalysisReport(analysis) {

  if (!analysis || typeof analysis !== "object") {
    throw new Error("No analysis data available.");
  }

  const data = normalizeAnalysis(analysis);

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  const pageHeight = doc.internal.pageSize.getHeight();

  const margin = 15;

  const contentWidth = pageWidth - margin * 2;

  let y = 48;


  // ========================================
  // PDF HEADER
  // ========================================

  const addHeader = () => {

    doc.setFillColor(15, 23, 42);

    doc.rect(0, 0, pageWidth, 35, "F");

    doc.setTextColor(255, 255, 255);

    doc.setFont("helvetica", "bold");

    doc.setFontSize(25);

    doc.text("JobShield", margin, 15);

    doc.setFont("helvetica", "normal");

    doc.setFontSize(12);

    doc.text(
      "Job Fraud Analysis Report",
      margin,
      25
    );

  };


  // ========================================
  // AUTOMATIC PAGE BREAK
  // ========================================

  const ensureSpace = (height) => {

    if (y + height > pageHeight - 20) {

      doc.addPage();

      addHeader();

      y = 48;

    }

  };


  // ========================================
  // SECTION HEADING
  // ========================================

  const addSection = (title) => {

    ensureSpace(22);

    doc.setFillColor(241, 245, 249);

    doc.roundedRect(
      margin,
      y,
      contentWidth,
      10,
      2,
      2,
      "F"
    );

    doc.setTextColor(15, 23, 42);

    doc.setFont("helvetica", "bold");

    doc.setFontSize(12);

    doc.text(title, margin + 3, y + 7);

    y += 16;

  };


  // ========================================
  // WRAPPED TEXT WITH PAGE BREAKS
  // ========================================

  const addParagraph = (
    text,
    color = [51, 65, 85]
  ) => {

    doc.setFont("helvetica", "normal");

    doc.setFontSize(10);

    const lines = doc.splitTextToSize(
      String(text ?? "Not available"),
      contentWidth
    );

    for (const line of lines) {

      ensureSpace(6);

      doc.setFont("helvetica", "normal");

      doc.setFontSize(10);

      doc.setTextColor(...color);

      doc.text(line, margin, y);

      y += 5;

    }

    y += 3;

  };


  // ========================================
  // LABEL AND VALUE
  // ========================================

  const addField = (label, value) => {

    ensureSpace(14);

    doc.setFont("helvetica", "bold");

    doc.setFontSize(10);

    doc.setTextColor(71, 85, 105);

    doc.text(label, margin, y);

    y += 6;

    addParagraph(value);

  };


  // ========================================
  // NUMBERED LIST
  // ========================================

  const addList = (items, emptyMessage) => {

    if (items.length === 0) {

      addParagraph(emptyMessage);

      return;

    }

    items.forEach((item, index) => {

      addParagraph(`${index + 1}. ${item}`);

    });

  };


  // ========================================
  // START REPORT
  // ========================================

  addHeader();

  addParagraph(
    `Report generated: ${formatDate(new Date())}`
  );


  // ========================================
  // SECTION 1: JOB INFORMATION
  // ========================================

  addSection("1. Job Information");

  addField("Job Title", data.jobTitle);

  addField("Company Name", data.companyName);

  addField("Job URL", data.jobUrl);

  addField(
    "Analysis Date",
    formatDate(data.createdAt)
  );

  addField("Analysis Method", data.method);


  // ========================================
  // SECTION 2: RISK ASSESSMENT
  // ========================================

  addSection("2. Risk Assessment");

  let riskColor = [71, 85, 105];

  if (data.riskLevel === "Low Risk") {
    riskColor = [22, 163, 74];
  }

  if (data.riskLevel === "Medium Risk") {
    riskColor = [161, 98, 7];
  }

  if (data.riskLevel === "High Risk") {
    riskColor = [220, 38, 38];
  }

  ensureSpace(32);

  doc.setFillColor(248, 250, 252);

  doc.roundedRect(
    margin,
    y,
    contentWidth,
    25,
    3,
    3,
    "F"
  );

  doc.setFont("helvetica", "bold");

  doc.setFontSize(21);

  doc.setTextColor(...riskColor);

  doc.text(
    formatScore(data.score),
    margin + 5,
    y + 10
  );

  doc.setFontSize(12);

  doc.text(
    data.riskLevel,
    margin + 5,
    y + 19
  );

  y += 33;

  addField(
    "Keyword Score",
    formatScore(data.keywordScore)
  );

  addField(
    "AI Scam Score",
    formatScore(data.aiScore)
  );


  // ========================================
  // SECTION 3: AI PREDICTION
  // ========================================

  addSection("3. AI Prediction Details");

  if (data.aiPrediction) {

    addField(
      "AI Prediction",
      data.aiPrediction.label || "N/A"
    );

    const confidence =
      data.aiPrediction.confidence;

    addField(
      "Model Confidence",
      typeof confidence === "number" &&
      Number.isFinite(confidence) &&
      confidence >= 0 &&
      confidence <= 100
        ? `${confidence.toFixed(2)}%`
        : "N/A"
    );

    addField(
      "AI Model",
      data.aiPrediction.modelId || "N/A"
    );

    addParagraph(
      "Model confidence is not proof that a job is genuine or fraudulent."
    );

  } else {

    addParagraph(
      "AI prediction is unavailable for this analysis."
    );

  }


  // ========================================
  // SECTION 4: FRAUD INDICATORS
  // ========================================

  addSection("4. Detected Fraud Indicators");

  addList(
    data.indicators,
    "No fraud indicators were recorded."
  );


  // ========================================
  // SECTION 5: RECOMMENDATIONS
  // ========================================

  addSection("5. Safety Recommendations");

  addList(
    data.recommendations,
    "Verify the job offer independently."
  );


  // ========================================
  // SECTION 6: JOB DESCRIPTION
  // ========================================

  addSection("6. Job Description");

  addParagraph(data.jobDescription);


  // ========================================
  // SECTION 7: DISCLAIMER
  // ========================================

  addSection("7. Disclaimer");

  addParagraph(
    "JobShield provides automated risk assessments " +
    "using keyword-based detection and AI analysis " +
    "when available. Risk scores are not verified " +
    "probabilities of fraud. Always independently " +
    "verify the company and job offer before applying, " +
    "making payments or sharing personal information."
  );


  // ========================================
  // FOOTER AND PAGE NUMBERS
  // ========================================

  const totalPages = doc.getNumberOfPages();

  for (let page = 1; page <= totalPages; page++) {

    doc.setPage(page);

    doc.setDrawColor(203, 213, 225);

    doc.line(
      margin,
      pageHeight - 15,
      pageWidth - margin,
      pageHeight - 15
    );

    doc.setFont("helvetica", "normal");

    doc.setFontSize(9);

    doc.setTextColor(100, 116, 139);

    doc.text(
      "Generated by JobShield",
      margin,
      pageHeight - 8
    );

    doc.text(
      `Page ${page} of ${totalPages}`,
      pageWidth - margin,
      pageHeight - 8,
      { align: "right" }
    );

  }


  // ========================================
  // SAFE PDF FILE NAME
  // ========================================

  const safeJobTitle = String(data.jobTitle)

    .replace(/[^a-zA-Z0-9_-]/g, "_")

    .replace(/_+/g, "_")

    .slice(0, 60) || "Analysis";

  const date = new Date()
    .toISOString()
    .slice(0, 10);

  const fileName =
    `JobShield_${safeJobTitle}_${date}.pdf`;

  doc.save(fileName);

}
