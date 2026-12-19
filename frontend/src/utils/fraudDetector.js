
export function detectFraud(formData) {

  // Combine Job Title and Job Description
  const text = `
    ${formData.jobTitle}
    ${formData.jobDescription}
  `.toLowerCase();

  // Initial Risk Score
  let score = 0;

  // Suspicious Indicators
  const indicators = [];

  // Safety Recommendations
  const recommendations = [
    "Verify the company's official website.",
    "Check the recruiter's professional profile.",
    "Never share passwords, OTPs or banking details."
  ];

  // Fraud Detection Rules
  const fraudRules = [

    {
      keywords: [
        "registration fee",
        "application fee",
        "upfront payment",
        "processing fee"
      ],
      points: 35,
      indicator: "Possible upfront recruitment fee mentioned.",
      recommendation: "Never pay money to secure a job."
    },

    {
      keywords: [
        "security deposit",
        "training fee",
        "refundable deposit"
      ],
      points: 25,
      indicator: "Possible deposit or training payment mentioned.",
      recommendation: "Verify any payment request independently."
    },

    {
      keywords: [
        "guaranteed job",
        "guaranteed selection",
        "100% placement"
      ],
      points: 20,
      indicator: "Guaranteed employment or selection mentioned.",
      recommendation: "Verify the company's recruitment process."
    },

    {
      keywords: [
        "no interview",
        "without interview",
        "no interview required"
      ],
      points: 25,
      indicator: "Possible absence of a formal interview.",
      recommendation: "Confirm the official interview process."
    },

    {
      keywords: [
        "earn lakhs",
        "easy money",
        "double your income",
        "earn money instantly"
      ],
      points: 25,
      indicator: "Potentially unrealistic income promises.",
      recommendation: "Compare the offered salary with market standards."
    },

    {
      keywords: [
        "urgent hiring",
        "immediate joining",
        "limited seats",
        "apply immediately"
      ],
      points: 10,
      indicator: "Urgency-related recruitment language detected.",
      recommendation: "Do not make decisions under pressure."
    },

    {
      keywords: [
        "whatsapp only",
        "telegram only",
        "contact only on whatsapp"
      ],
      points: 15,
      indicator: "Recruitment through informal channels mentioned.",
      recommendation: "Contact the company through official channels."
    },

    {
      keywords: [
        "share otp",
        "send otp",
        "bank password",
        "atm pin",
        "credit card pin"
      ],
      points: 40,
      indicator: "Sensitive financial information mentioned.",
      recommendation: "Never provide OTPs, PINs or banking passwords."
    },

    {
      keywords: [
        "no experience required",
        "no qualification required"
      ],
      points: 5,
      indicator: "Minimal eligibility requirements mentioned.",
      recommendation: "Check whether the eligibility criteria are reasonable."
    }

  ];

  // Check Every Fraud Rule
  fraudRules.forEach((rule) => {

    const isMatched = rule.keywords.some((keyword) =>
      text.includes(keyword)
    );

    if (isMatched) {

      score += rule.points;

      indicators.push(rule.indicator);

      recommendations.push(rule.recommendation);

    }

  });

  // Limit Maximum Score to 100
  score = Math.min(score, 100);

  // Determine Risk Level
  let riskLevel;

  if (score <= 30) {
    riskLevel = "Low Risk";
  } else if (score <= 69) {
    riskLevel = "Medium Risk";
  } else {
    riskLevel = "High Risk";
  }

  // Return Final Demo Result
  return {
    score,
    riskLevel,
    indicators,
    recommendations: [...new Set(recommendations)],
    isDemo: true
  };

}
