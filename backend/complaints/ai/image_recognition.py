
# Import PyTorch for running the CLIP model.
import torch

# Import the pretrained CLIP model and its image/text processor.
from transformers import CLIPModel, CLIPProcessor

# Import the Image class for opening uploaded photographs.
from PIL import Image

# Import logging for recording image analysis problems.
import logging


# Create a logger for this module.
logger = logging.getLogger(__name__)


# Identify the pretrained model hosted on Hugging Face.
MODEL_NAME = "openai/clip-vit-base-patch32"


# Define visual descriptions for each MtaaSmart complaint category.
# CLIP compares the uploaded photograph against these descriptions.
IMAGE_CATEGORIES = {
    "ROADS": (
        "a photograph showing a pothole, cracked road, "
        "damaged pavement, or deteriorating road surface"
    ),

    "WASTE": (
        "a photograph showing overflowing rubbish bins, "
        "uncollected garbage, or scattered solid waste"
    ),

    "WATER": (
        "a photograph showing a leaking water pipe, "
        "burst water pipe, water leakage, or flooding"
    ),

    "DRAINAGE": (
        "a photograph showing a blocked drainage channel, "
        "clogged drain, damaged sewer, or stagnant wastewater"
    ),

    "HEALTH": (
        "a photograph showing an unsanitary public environment, "
        "unsafe sanitation conditions, or a visible public health hazard"
    ),

    "LIGHTING": (
        "a photograph showing a broken streetlight, "
        "damaged lamp post, or faulty public lighting"
    ),

    "ENVIRONMENT": (
        "a photograph showing overgrown vegetation, "
        "unmaintained bushes, excessive grass, fallen trees, "
        "environmental degradation, or damage to public green spaces"
    ),

    "OTHER": (
        "a photograph showing a general community problem "
        "that does not clearly fit the other categories"
    ),
}

# Keep category names in the same order as their descriptions.
# This ensures model scores always map to the correct categories.
CATEGORY_NAMES = list(IMAGE_CATEGORIES.keys())

# Define the minimum score margin used to flag uncertain predictions.
# This is an initial heuristic, not a scientifically calibrated threshold.
IMAGE_UNCERTAINTY_THRESHOLD = 0.10


# Keep the model and processor unavailable until they are needed.
# These global variables will hold the loaded objects.
processor = None
model = None


def load_image_model():
    """
    Load the CLIP model only when image recognition is requested.

    Once loaded, reuse the same model and processor for future images.
    """

    # Make the global model variables accessible for updating.
    global processor, model

    # Avoid loading the model again if it is already available.
    if model is not None and processor is not None:
        return model, processor

    try:
        # Load the image and text processor.
        processor = CLIPProcessor.from_pretrained(MODEL_NAME)

        # Load the pretrained CLIP model.
        model = CLIPModel.from_pretrained(MODEL_NAME)

        # Set evaluation mode because we are not training the model.
        model.eval()

        logger.info("CLIP image recognition model loaded successfully.")

        return model, processor

    except Exception:
        # Record the error for troubleshooting.
        logger.exception("Unable to load the CLIP image recognition model.")

        # Reset both variables if loading fails.
        processor = None
        model = None

        # Allow the calling service to handle the failure.
        raise RuntimeError(
            "The image recognition model could not be loaded."
        )



def recognise_complaint_image(image_path):
    """
    Analyse a complaint image using the CLIP model.

    Returns the most likely category, its relative similarity score,
    the top three category scores, and the difference between the
    two highest scores.

    Note: CLIP softmax scores are relative to the categories supplied.
    They are not calibrated probabilities.
    """

    # Load the pretrained CLIP model and its processor.
    current_model, current_processor = load_image_model()

    # Open the uploaded image safely.
    with Image.open(image_path) as image:

        # Convert the image to RGB for consistent model processing.
        image = image.convert("RGB")

        # Prepare the category descriptions and image for CLIP.
        inputs = current_processor(
            text=list(IMAGE_CATEGORIES.values()),
            images=image,
            return_tensors="pt",
            padding=True
        )

        # Disable gradient calculations because this is inference,
        # not model training.
        with torch.no_grad():
            outputs = current_model(**inputs)

        # Convert image-text similarity scores into relative scores.
        similarity_scores = outputs.logits_per_image.softmax(dim=1)[0]

        # Retrieve up to the three highest-scoring categories.
        top_values, top_indices = torch.topk(
            similarity_scores,
            k=min(3, len(CATEGORY_NAMES))
        )

        # Identify the category with the highest score.
        best_index = int(top_indices[0].item())
        predicted_category = CATEGORY_NAMES[best_index]

        # Extract the highest relative similarity score.
        confidence = float(top_values[0].item())

        # Extract the second-highest score, if available.
        second_score = (
            float(top_values[1].item())
            if len(top_values) > 1
            else 0.0
        )

        # Calculate the difference between the top two scores.
        score_margin = confidence - second_score

        # Flag predictions where the top two category scores are too close.
        # This is a provisional uncertainty indicator, not a calibrated probability.
        is_uncertain = score_margin < IMAGE_UNCERTAINTY_THRESHOLD

        # Prepare a readable list of the top category predictions.
        top_categories = [
            {
                "category": CATEGORY_NAMES[int(index.item())],
                "score": round(float(score.item()), 4)
            }
            for score, index in zip(top_values, top_indices)
        ]

        # Return the prediction while preserving the existing keys
        # used by the complaint submission service.
        return {
            "category": predicted_category,
            "confidence": round(confidence, 4),
            "top_categories": top_categories,
            "score_margin": round(score_margin, 4),
            "is_uncertain": is_uncertain
        }
