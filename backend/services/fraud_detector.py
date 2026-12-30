import re
import unicodedata


# ==========================================
# TEXT NORMALIZATION
# ==========================================

def normalize_text(text):

    text = unicodedata.normalize("NFKC", str(text or ""))

    text = text.lower()

    text = text.replace("’", "'")

    text = re.sub(r"[-_/]", " ", text)

    text = re.sub(r"\s+", " ", text)

    return text.strip()


# ==========================================
# SAFE PHRASES
# ==========================================

SAFE_PHRASES = [

     # Handle combined negative payment phrases
    r"\bno\s+(?:(?:registration|application|processing|joining|training|recruitment|verification|equipment)\s+fees?|upfront\s+payment|security\s+deposit|refundable\s+deposit)(?:\s*(?:,\s*(?:or\s+|and\s+)?|\s+(?:or|and)\s+)(?:(?:registration|application|processing|joining|training|recruitment|verification|equipment)\s+fees?|upfront\s+payment|security\s+deposit|refundable\s+deposit))+\s+(?:is|are)\s+required\b",

    r"\bno\s+(?:registration|application|processing|joining|training|recruitment|verification|equipment)\s+fees?(?:\s+(?:is|are))?(?:\s+required)?\b",

    r"\bno\s+(?:upfront\s+payment|security\s+deposit|refundable\s+deposit)(?:\s+required)?\b",

    r"\b(?:registration|application|processing|joining|training|recruitment)\s+fees?\s+(?:is|are)\s+not\s+required\b",

    r"\b(?:never|do not|don't)\s+(?:pay|send)\s+(?:any\s+)?(?:money|fees?|registration\s+fees?)\b",

    r"\b(?:never|do not|don't)\s+(?:share|send|provide)\s+(?:your\s+)?(?:otp|password|bank\s+password|atm\s+pin|banking\s+details)\b",

    r"\b(?:we|the company)\s+(?:will\s+)?never\s+ask\s+for\s+(?:your\s+)?(?:otp|password|bank\s+password|atm\s+pin)\b",

    r"\bfree\s+of\s+charge\b",

    r"\bno\s+guaranteed\s+(?:job|selection|placement)\b"
]


def remove_safe_phrases(text):

    for pattern in SAFE_PHRASES:

        text = re.sub(pattern, " ", text)

    return text


# ==========================================
# KEYWORD MATCHING
# ==========================================

def contains_keyword(text, keyword):

    keyword = normalize_text(keyword)

    pattern = r"\b" + re.escape(keyword) + r"\b"

    return bool(re.search(pattern, text))


# ==========================================
# FRAUD DETECTION RULES
# ==========================================

FRAUD_RULES = [

    # 1. Upfront recruitment payments
    {
        "keywords": [
            "registration fee",
            "registration fees",
            "application fee",
            "upfront payment",
            "processing fee",
            "joining fee",
            "recruitment fee",
            "verification fee",
            "documentation fee",
            "interview fee",
            "pay to apply",
            "pay to get hired",
            "job confirmation fee"
        ],

        "points": 40,

        "indicator":
            "Possible upfront recruitment payment detected.",

        "recommendation":
            "Do not pay recruitment fees without independently "
            "verifying the employer and payment request."
    },

    # 2. Deposits and equipment payments
    {
        "keywords": [
            "security deposit",
            "training fee",
            "refundable deposit",
            "equipment fee",
            "laptop deposit",
            "uniform fee",
            "mandatory training payment",
            "refundable registration amount"
        ],

        "points": 30,

        "indicator":
            "Possible deposit, equipment or training payment detected.",

        "recommendation":
            "Verify deposit and equipment payment requests "
            "through official company channels."
    },

    # 3. Guaranteed employment
    {
        "keywords": [
            "guaranteed job",
            "guaranteed selection",
            "100% placement",
            "100% job guarantee",
            "assured job",
            "confirmed job without interview",
            "guaranteed employment",
            "direct selection without interview"
        ],

        "points": 20,

        "indicator":
            "Guaranteed employment or selection promise detected.",

        "recommendation":
            "Verify whether the company follows a genuine "
            "recruitment and selection process."
    },

    # 4. No formal interview
    {
        "keywords": [
            "no interview",
            "without interview",
            "no interview required",
            "no interview needed",
            "no selection process",
            "direct hiring without interview",
            "no background verification"
        ],

        "points": 20,

        "indicator":
            "Possible absence of a formal recruitment process.",

        "recommendation":
            "Confirm the company's official interview "
            "and selection process."
    },

    # 5. Unrealistic income promises
    {
        "keywords": [
            "earn lakhs",
            "easy money",
            "double your income",
            "earn money instantly",
            "instant income",
            "unlimited earnings",
            "guaranteed daily income",
            "earn without working",
            "get rich quickly",
            "earn lakhs daily",
            "high income without effort"
        ],

        "points": 25,

        "indicator":
            "Potentially unrealistic income promises detected.",

        "recommendation":
            "Compare the offered salary with industry standards "
            "and verify the actual job responsibilities."
    },

    # 6. General urgency
    {
        "keywords": [
            "urgent hiring",
            "immediate joining",
            "limited seats",
            "apply immediately",
            "last chance",
            "limited time offer"
        ],

        "points": 5,

        "indicator":
            "Urgency-related recruitment language detected.",

        "recommendation":
            "Take sufficient time to verify the opportunity "
            "before making a decision."
    },

    # 7. Pressure to make payments
    {
        "keywords": [
            "pay immediately",
            "pay today",
            "send money now",
            "payment required immediately",
            "pay to confirm",
            "pay to secure your position",
            "deposit immediately"
        ],

        "points": 25,

        "indicator":
            "Pressure to make an immediate payment detected.",

        "recommendation":
            "Do not transfer money under pressure. "
            "Verify the request independently."
    },

    # 8. Informal recruitment channels
    {
        "keywords": [
            "whatsapp only",
            "telegram only",
            "contact only on whatsapp",
            "contact only on telegram",
            "whatsapp interview only",
            "telegram interview only",
            "apply through telegram only"
        ],

        "points": 15,

        "indicator":
            "Recruitment restricted to informal communication channels.",

        "recommendation":
            "Contact the company using its official website "
            "or verified corporate email address."
    },

    # 9. Sensitive information requests
    {
        "keywords": [
            "share otp",
            "share your otp",
            "send otp",
            "send your otp",
            "provide otp",
            "provide your otp",
            "share bank password",
            "send bank password",
            "share your password",
            "provide your password",
            "share atm pin",
            "share your atm pin",
            "provide credit card pin",
            "share upi pin",
            "share your upi pin",
            "provide your upi pin",
            "send your cvv",
            "share your cvv"
        ],

        "points": 70,

        "indicator":
            "Critical warning: Request for sensitive credentials detected.",

        "recommendation":
            "Never provide OTPs, passwords, PINs or CVV numbers "
            "to recruiters."
    },

    # 10. Suspicious financial activities
    {
        "keywords": [
            "receive money in your account",
            "transfer money on our behalf",
            "use your bank account",
            "purchase cryptocurrency",
            "crypto deposit required",
            "recharge to earn",
            "deposit to unlock tasks",
            "pay to unlock tasks",
            "complete prepaid tasks"
        ],

        "points": 50,

        "indicator":
            "Potentially suspicious financial activity detected.",

        "recommendation":
            "Do not use your personal bank account or transfer "
            "money on behalf of an unverified employer."
    },

    # 11. Minimal eligibility requirements
    {
        "keywords": [
            "no experience required",
            "no qualification required",
            "no skills required",
            "anyone can earn",
            "no education required"
        ],

        "points": 5,

        "indicator":
            "Minimal eligibility requirements mentioned.",

        "recommendation":
            "Check whether the eligibility requirements "
            "are reasonable for the advertised position."
    }
]


# ==========================================
# MAIN FRAUD DETECTION FUNCTION
# ==========================================

def detect_fraud(job_data):

    # Combine job title and description
    text = f"""
    {job_data.jobTitle}
    {job_data.jobDescription}
    """

    # Normalize input
    text = normalize_text(text)

    # Remove recognized legitimate safety phrases
    text = remove_safe_phrases(text)

    score = 0

    indicators = []

    recommendations = [
        "Verify the company's official website.",
        "Check the recruiter's professional profile.",
        "Never share passwords, OTPs or banking details."
    ]

    # Apply fraud detection rules
    for rule in FRAUD_RULES:

        matched_keywords = [

            keyword

            for keyword in rule["keywords"]

            if contains_keyword(text, keyword)
        ]

        # Each rule contributes points only once
        if matched_keywords:

            score += rule["points"]

            indicators.append(rule["indicator"])

            recommendations.append(
                rule["recommendation"]
            )

    # Limit score to 100
    score = min(score, 100)

    # Determine risk level
    if score <= 30:

        risk_level = "Low Risk"

    elif score <= 69:

        risk_level = "Medium Risk"

    else:

        risk_level = "High Risk"

    # Return analysis result
    return {

        "score": score,

        "riskLevel": risk_level,

        "indicators": indicators,

        "recommendations": list(
            dict.fromkeys(recommendations)
        ),

        "isDemo": True
    }