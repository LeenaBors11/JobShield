import { supabase } from "../lib/supabase";


// ==========================================
// 1. GET CURRENT AUTHENTICATED USER
// ==========================================

async function getCurrentUser() {

  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error) {
    throw error;
  }

  if (!user) {
    throw new Error("Please log in to continue.");
  }

  return user;
}


// ==========================================
// 2. SAVE JOB ANALYSIS (LEGACY DEMO ONLY)
// ==========================================

export async function saveAnalysis(formData, result) {

  const user = await getCurrentUser();

  const { data, error } = await supabase
    .from("job_analyses")
    .insert({

      user_id: user.id,

      job_title: formData.jobTitle.trim(),

      company_name: formData.companyName.trim(),

      job_url: formData.jobUrl?.trim() || null,

      job_description: formData.jobDescription.trim(),

      risk_score: result.score,

      risk_level: result.riskLevel,

      indicators: result.indicators,

      recommendations: result.recommendations,

      is_demo: true

    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}


// ==========================================
// 3. GET ALL JOB ANALYSES
// ==========================================

export async function getAnalyses() {

  const user = await getCurrentUser();

  const analyses = [];

  const pageSize = 500;

  let from = 0;

  while (true) {

    const { data, error } = await supabase
      .from("job_analyses")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + pageSize - 1);

    if (error) {
      throw error;
    }

    const records = data || [];

    analyses.push(...records);

    if (records.length < pageSize) {
      break;
    }

    from += records.length;
  }

  return analyses;
}


// ==========================================
// 4. DELETE JOB ANALYSIS
// ==========================================

export async function deleteAnalysis(analysisId) {

  const user = await getCurrentUser();

  const { data, error } = await supabase
    .from("job_analyses")
    .delete()
    .eq("id", analysisId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error(
      "Analysis not found or access denied."
    );
  }

  return data;
}


// ==========================================
// 5. CALCULATE DASHBOARD STATISTICS
// ==========================================

export function calculateAnalysisStats(analyses = []) {

  const total = analyses.length;

  const lowRisk = analyses.filter(
    item => item.risk_level === "Low Risk"
  ).length;

  const mediumRisk = analyses.filter(
    item => item.risk_level === "Medium Risk"
  ).length;

  const highRisk = analyses.filter(
    item => item.risk_level === "High Risk"
  ).length;


  // Calculate average risk score

  const validScores = analyses
    .filter(item =>
      item.risk_score !== null &&
      item.risk_score !== undefined &&
      item.risk_score !== ""
    )
    .map(item => Number(item.risk_score))
    .filter(score =>
      Number.isFinite(score) &&
      score >= 0 &&
      score <= 100
    );

  const totalRiskScore = validScores.reduce(
    (sum, score) => sum + score,
    0
  );

  const averageRiskScore = validScores.length > 0
    ? Number(
        (totalRiskScore / validScores.length).toFixed(1)
      )
    : null;


  // Calculate high-risk percentage

  const highRiskPercentage = total > 0
    ? Number(
        ((highRisk / total) * 100).toFixed(1)
      )
    : 0;


  // Calculate hybrid AI analyses

  const hybridCount = analyses.filter(
    item =>
      item.analysis_type === "hybrid" &&
      item.is_demo === false
  ).length;


  // Calculate keyword fallback analyses

  const fallbackCount = analyses.filter(
    item =>
      item.analysis_type === "keyword_fallback" &&
      item.is_demo === true
  ).length;


  // Calculate previous demo analyses

  const demoCount = analyses.filter(
    item =>
      item.is_demo === true &&
      (
        !item.analysis_type ||
        item.analysis_type === "keyword"
      )
  ).length;


  // Other or unrecognized analysis types

  const otherCount = total -
    hybridCount -
    fallbackCount -
    demoCount;


  return {

    total,

    lowRisk,

    mediumRisk,

    highRisk,

    averageRiskScore,

    highRiskPercentage,

    hybridCount,

    fallbackCount,

    demoCount,

    otherCount

  };
}


// ==========================================
// 6. GET DASHBOARD STATISTICS
// ==========================================

export async function getAnalysisStats() {

  const analyses = await getAnalyses();

  return calculateAnalysisStats(analyses);
}