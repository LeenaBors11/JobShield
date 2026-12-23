
import torch
from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification
)
from core.config import settings


def main():

    MODEL_ID = settings.HF_MODEL_ID

    if not MODEL_ID:
        raise ValueError("HF_MODEL_ID is not configured.")

    print("=" * 60)
    print("JobShield - AI Model Testing")
    print("=" * 60)

    print("\nModel ID:", MODEL_ID)
    print("Device: CPU")

    print("\nLoading tokenizer...")

    tokenizer = AutoTokenizer.from_pretrained(
        MODEL_ID,
        trust_remote_code=False
    )

    print("Tokenizer loaded successfully!")

    print("\nLoading AI model...")

    model = AutoModelForSequenceClassification.from_pretrained(
        MODEL_ID,
        trust_remote_code=False,
        use_safetensors=True
    )

    model.to("cpu")
    model.eval()

    print("AI model loaded successfully!")
    print("Model labels:", model.config.id2label)

    if model.config.num_labels != 2:
        raise ValueError("Expected a binary classification model.")

    test_cases = [
        {
            "name": "Test 1 - Legitimate-looking Job",
            "description": (
                "We are hiring a Python developer with "
                "knowledge of Python, SQL and problem-solving "
                "skills. Candidates will attend a technical "
                "interview followed by an HR discussion."
            )
        },
        {
            "name": "Test 2 - Suspicious Job",
            "description": (
                "Earn money working from home. "
                "No experience required. No interview required. "
                "Pay a registration fee of Rs. 2000 "
                "to secure your position."
            )
        },
        {
            "name": "Test 3 - Highly Suspicious Job",
            "description": (
                "Urgent hiring! Guaranteed job. "
                "No experience required. No interview required. "
                "Pay a registration fee and security deposit "
                "immediately. Contact only on WhatsApp. "
                "Share OTP to confirm your position."
            )
        },
        {
            "name": "Test 4 - Ambiguous Job",
            "description": (
                "We are hiring fresh graduates for remote work. "
                "Flexible working hours and attractive salary. "
                "Contact our recruiter on WhatsApp "
                "for further details."
            )
        }
    ]

    for test in test_cases:

        print("\n" + "=" * 60)
        print(test["name"])
        print("=" * 60)

        print("\nJob Description:")
        print(test["description"])

        inputs = tokenizer(
            test["description"],
            return_tensors="pt",
            truncation=True,
            max_length=512
        )

        with torch.inference_mode():
            outputs = model(**inputs)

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

        print("\nAI Prediction:", label)
        print(f"Model Confidence: {confidence * 100:.2f}%")
        print(f"Safe Score: {safe_score * 100:.2f}%")
        print(f"Scam Score: {scam_score * 100:.2f}%")

    print("\n" + "=" * 60)
    print("All AI model tests executed successfully!")
    print("=" * 60)


if __name__ == "__main__":
    main()
