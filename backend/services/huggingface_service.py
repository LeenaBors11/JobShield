
import torch
from threading import Lock
from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification
)

from core.config import settings
from core.logging_config import logger


class HuggingFaceService:

    def __init__(self):
        self.model_id = settings.HF_MODEL_ID
        self.tokenizer = None
        self.model = None
        self.device = torch.device("cpu")
        self._load_lock = Lock()

    def load_model(self):

        with self._load_lock:

            if self.model is not None:
                return

            if not self.model_id:
                raise RuntimeError(
                    "Hugging Face model ID is not configured."
                )

            if self.model_id != "rehan-ml/scamshield-scam-detector":
                raise RuntimeError(
                    "Model class mapping has not been verified."
                )

            try:
                logger.info("Loading Hugging Face AI model")

                tokenizer = AutoTokenizer.from_pretrained(
                    self.model_id,
                    trust_remote_code=False,
                    local_files_only=True
                )

                model = AutoModelForSequenceClassification.from_pretrained(
                    self.model_id,
                    trust_remote_code=False,
                    use_safetensors=True,
                    local_files_only=True
                )

                if model.config.num_labels != 2:
                    raise ValueError(
                        "Expected a binary classification model."
                    )

                model.to(self.device)
                model.eval()

                self.tokenizer = tokenizer
                self.model = model

                logger.info("AI model loaded successfully")

            except Exception as error:

                logger.error(
                    "AI model loading failed: %s",
                    type(error).__name__
                )

                raise RuntimeError(
                    "AI model is currently unavailable."
                ) from error

    def predict(self, job_description: str):

        if not isinstance(job_description, str):
            raise ValueError("Job description must be text.")

        if not job_description.strip():
            raise ValueError("Job description cannot be empty.")

        self.load_model()

        try:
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

                probabilities = torch.softmax(
                    outputs.logits,
                    dim=-1
                )[0]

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
                "confidence": round(confidence * 100, 2),
                "safeScore": round(safe_score * 100, 2),
                "scamScore": round(scam_score * 100, 2),
                "modelId": self.model_id
            }

            logger.info("AI prediction completed successfully")

            return result

        except Exception as error:

            logger.error(
                "AI prediction failed: %s",
                type(error).__name__
            )

            raise RuntimeError(
                "Unable to generate AI prediction."
            ) from error


huggingface_service = HuggingFaceService()
