from typing import Literal, List

from pydantic import (
    BaseModel,
    Field,
    ConfigDict,
    field_validator,
    HttpUrl,
    TypeAdapter
)


# ==========================================
# 1. JOB ANALYSIS REQUEST
# ==========================================

class JobAnalysisRequest(BaseModel):

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid",
        strict=True
    )

    jobTitle: str = Field(
        ...,
        min_length=3,
        max_length=150
    )

    companyName: str = Field(
        ...,
        min_length=2,
        max_length=150
    )

    jobUrl: str | None = Field(
        default=None,
        max_length=2048
    )

    jobDescription: str = Field(
        ...,
        min_length=50,
        max_length=10000
    )


    # Validate optional job URL

    @field_validator("jobUrl", mode="before")
    @classmethod
    def validate_job_url(cls, value):

        if value is None:
            return None

        if not isinstance(value, str):
            raise ValueError(
                "Job URL must be a string."
            )

        value = value.strip()

        if not value:
            return None

        if len(value) > 2048:
            raise ValueError(
                "Job URL is too long."
            )

        try:

            TypeAdapter(HttpUrl).validate_python(value)

        except ValueError:

            raise ValueError(
                "Enter a valid HTTP or HTTPS job URL."
            )

        return value


# ==========================================
# 2. JOB ANALYSIS RESPONSE
# ==========================================

class JobAnalysisResponse(BaseModel):

    score: int = Field(
        ...,
        ge=0,
        le=100
    )

    riskLevel: Literal[
        "Low Risk",
        "Medium Risk",
        "High Risk"
    ]

    indicators: List[str]

    recommendations: List[str]

    isDemo: bool = True

    analysisType: str = "keyword"

    keywordScore: float | None = None

    aiScore: float | None = None

    aiPrediction: dict | None = None