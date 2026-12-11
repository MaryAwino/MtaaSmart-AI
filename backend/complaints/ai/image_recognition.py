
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


# Define community problem descriptions for CLIP to compare against.
# Each description maps to one of MtaaSmart's complaint categories.
IMAGE_CATEGORIES = {
    "ROADS": "a photograph of a pothole, damaged road, or broken pavement",
    "WASTE": "a photograph of overflowing garbage bins or uncollected rubbish",
    "WATER": "a photograph of a leaking water pipe, burst pipe, or water flooding",
    "DRAINAGE": "a photograph of a blocked drain, clogged sewer, or stagnant wastewater",
    "HEALTH": "a photograph of an unsanitary public area or public health hazard",
    "LIGHTING": "a photograph of a broken streetlight or damaged electrical street lamp",
    "ENVIRONMENT": "a photograph of environmental pollution, illegal dumping, or a polluted area",
    "OTHER": "a photograph of a general community problem that does not fit other categories",
}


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
    Analyse a complaint photograph using the pretrained CLIP model.

    CLIP compares the uploaded photograph with descriptions
    of common community problems and returns the closest category.
    """

    # Load the model when the first image needs analysis.
    current_model, current_processor = load_image_model()

    # Open the uploaded photograph and convert it to RGB.
    with Image.open(image_path) as image:
        image = image.convert("RGB")

        # Prepare the image and category descriptions for CLIP.
        inputs = current_processor(
            text=list(IMAGE_CATEGORIES.values()),
            images=image,
            return_tensors="pt",
            padding=True
        )

        # Run the model without calculating gradients.
        # This saves memory because we are only making predictions.
        with torch.no_grad():
            outputs = current_model(**inputs)

        # Calculate relative similarity scores across the categories.
        similarity_scores = outputs.logits_per_image.softmax(dim=1)[0]

        # Find the category with the highest similarity score.
        best_index = int(torch.argmax(similarity_scores).item())

        # Retrieve the category corresponding to that score.
        predicted_category = list(IMAGE_CATEGORIES.keys())[best_index]

        # Convert the selected score into a Python float.
        confidence = float(similarity_scores[best_index].item())

        # Return the prediction and its relative similarity score.
        return {
            "category": predicted_category,
            "confidence": round(confidence, 4)
        }
