
from pydantic import BaseModel, Field, HttpUrl, field_validator
from typing import Optional, List, Literal


# Request model
class JobAnalysisRequest(BaseModel):

    jobTitle: str = Field(..., min_length=3)

    companyName: str = Field(..., min_length=2)

    jobUrl: Optional[HttpUrl] = None

    jobDescription: str = Field(..., min_length=50)

    @field_validator(
        "jobTitle",
        "companyName",
        "jobDescription",
        mode="before"
    )
    @classmethod
    def strip_whitespace(cls, value):
        if isinstance(value, str):
            return value.strip()
        return value

    @field_validator("jobUrl", mode="before")
    @classmethod
    def validate_job_url(cls, value):
        if isinstance(value, str):
            value = value.strip()
            if not value:
                return None
        return value


# Response model
class JobAnalysisResponse(BaseModel):

    score: int = Field(..., ge=0, le=100)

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
