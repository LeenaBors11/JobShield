import time
import torch

from threading import Lock

from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification
)

from core.config import settings
from core.logging_config import logger


# ==========================================
# CUSTOM AI EXCEPTIONS
# ==========================================

class AIServiceError(RuntimeError):
    pass


class ModelLoadingError(AIServiceError):
    pass


class ModelPredictionError(AIServiceError):
    pass


# ==========================================
# HUGGING FACE SERVICE
# ==========================================

class HuggingFaceService:

    def __init__(self):

        self.model_id = settings.HF_MODEL_ID

        self.tokenizer = None
        self.model = None

        self.device = torch.device("cpu")

        self._load_lock = Lock()
        self._prediction_lock = Lock()

        self._last_load_failure = None

        self._retry_cooldown = 60


    # ======================================
    # LOAD MODEL
    # ======================================

    def load_model(self):

        with self._load_lock:

            # Reuse already loaded model
            if (
                self.model is not None
                and self.tokenizer is not None
            ):

                return

            # Prevent repeated failed loading attempts
            if self._last_load_failure is not None:

                elapsed_time = (
                    time.monotonic()
                    - self._last_load_failure
                )

                if elapsed_time < self._retry_cooldown:

                    raise ModelLoadingError(
                        "AI model is temporarily unavailable."
                    )

            try:

                # Validate model configuration
                if not self.model_id:

                    raise ValueError(
                        "Hugging Face model ID is not configured."
                    )

                if self.model_id != (
                    "rehan-ml/scamshield-scam-detector"
                ):

                    raise ValueError(
                        "Model class mapping has not been verified."
                    )

                logger.info(
                    "Loading Hugging Face AI model"
                )

                tokenizer = AutoTokenizer.from_pretrained(

                    self.model_id,

                    trust_remote_code=False,

                    local_files_only=settings.HF_LOCAL_FILES_ONLY
                )

                model = (
                    AutoModelForSequenceClassification
                    .from_pretrained(

                        self.model_id,

                        trust_remote_code=False,

                        use_safetensors=True,

                        local_files_only=settings.HF_LOCAL_FILES_ONLY
                    )
                )

                # Validate classification model
                if model.config.num_labels != 2:

                    raise ValueError(
                        "Expected a binary classification model."
                    )

                model.to(self.device)

                model.eval()

                # Store successfully loaded model
                self.tokenizer = tokenizer

                self.model = model

                self._last_load_failure = None

                logger.info(
                    "AI model loaded successfully"
                )

            except Exception as error:

                # Clear incomplete model state
                self.tokenizer = None

                self.model = None

                self._last_load_failure = time.monotonic()

                logger.error(

                    "AI model loading failed: %s",

                    type(error).__name__
                )

                raise ModelLoadingError(

                    "AI model is currently unavailable."

                ) from error


    # ======================================
    # GENERATE AI PREDICTION
    # ======================================

    def predict(self, job_description: str):

        # Validate input
        if not isinstance(job_description, str):

            raise ValueError(
                "Job description must be text."
            )

        if not job_description.strip():

            raise ValueError(
                "Job description cannot be empty."
            )

        # Load model if necessary
        self.load_model()

        try:

            # Prevent simultaneous model inference
            with self._prediction_lock:

                inputs = self.tokenizer(

                    job_description.strip(),

                    return_tensors="pt",

                    truncation=True,

                    max_length=512
                )

                inputs = {

                    key: value.to(self.device)

                    for key, value in inputs.items()
                }

                with torch.inference_mode():

                    outputs = self.model(**inputs)

                    logits = outputs.logits

                    # Validate model output shape
                    if logits.shape != (1, 2):

                        raise ValueError(
                            "Unexpected AI output shape."
                        )

                    # Reject invalid model values
                    if not torch.isfinite(logits).all().item():

                        raise ValueError(
                            "Invalid AI output values."
                        )

                    probabilities = torch.softmax(

                        logits,

                        dim=-1

                    )[0]

                    if not torch.isfinite(
                        probabilities
                    ).all().item():

                        raise ValueError(
                            "Invalid AI probabilities."
                        )

                safe_score = probabilities[0].item()

                scam_score = probabilities[1].item()

                predicted_class = torch.argmax(

                    probabilities

                ).item()

                label = (

                    "SCAM"

                    if predicted_class == 1

                    else "SAFE"
                )

                confidence = probabilities[

                    predicted_class

                ].item()

                result = {

                    "success": True,

                    "label": label,

                    "confidence": round(
                        confidence * 100, 2
                    ),

                    "safeScore": round(
                        safe_score * 100, 2
                    ),

                    "scamScore": round(
                        scam_score * 100, 2
                    ),

                    "modelId": self.model_id
                }

            logger.info(
                "AI prediction completed successfully"
            )

            return result

        except Exception as error:

            logger.error(

                "AI prediction failed: %s",

                type(error).__name__
            )

            raise ModelPredictionError(

                "Unable to generate AI prediction."

            ) from error


# ==========================================
# SINGLE SERVICE INSTANCE
# ==========================================

huggingface_service = HuggingFaceService()