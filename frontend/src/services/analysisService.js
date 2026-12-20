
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
// 2. SAVE JOB ANALYSIS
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

  const { data, error } = await supabase
    .from("job_analyses")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];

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
// 5. GET DASHBOARD STATISTICS
// ==========================================

export async function getAnalysisStats() {

  const user = await getCurrentUser();

  const countAnalyses = (riskLevel) => {

    let query = supabase
      .from("job_analyses")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("user_id", user.id);

    if (riskLevel) {
      query = query.eq("risk_level", riskLevel);
    }

    return query;

  };

  const results = await Promise.all([
    countAnalyses(),
    countAnalyses("Low Risk"),
    countAnalyses("Medium Risk"),
    countAnalyses("High Risk")
  ]);

  for (const result of results) {

    if (result.error) {
      throw result.error;
    }

  }

  return {

    total: results[0].count ?? 0,

    lowRisk: results[1].count ?? 0,

    mediumRisk: results[2].count ?? 0,

    highRisk: results[3].count ?? 0

  };

}
