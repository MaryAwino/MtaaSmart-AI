
"""
MtaaSmart AI Complaint Classifier.

Uses:
- TF-IDF to convert complaint text into numerical features.
- Multinomial Naive Bayes to predict complaint categories.
"""

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

from .training_data import TRAINING_DATA


# Separate the complaint examples from their correct categories.
training_texts = [
    complaint for complaint, category in TRAINING_DATA
]

training_labels = [
    category for complaint, category in TRAINING_DATA
]


# Build a machine-learning pipeline.
# First, TF-IDF converts text into numerical features.
# Then, Naive Bayes learns to classify those features.
classifier = Pipeline([
    (
        "tfidf",
        TfidfVectorizer(
            lowercase=True,
            stop_words="english",
            ngram_range=(1, 2),
        ),
    ),
    (
        "model",
        MultinomialNB(alpha=0.3),
    ),
])


# Train the classifier using our labelled examples.
classifier.fit(training_texts, training_labels)


def classify_complaint(title, description):
    """
    Predict the category of a complaint.

    Returns:
        A dictionary containing the predicted category
        and the model's prediction confidence.
    """

    # Combine the complaint title and description.
    complaint_text = f"{title} {description}".strip()

    # Return a safe fallback if no text was supplied.
    if not complaint_text:
        return {
            "category": "OTHER",
            "confidence": 0.0,
        }

    predicted_category = str(
    classifier.predict([complaint_text])[0]
)

    # Obtain the model's probability estimates.
    probabilities = classifier.predict_proba(
        [complaint_text]
    )[0]

    # Find the probability associated with the prediction.
    confidence = float(max(probabilities))

    return {
        "category": predicted_category,
        "confidence": round(confidence, 4),
    }
