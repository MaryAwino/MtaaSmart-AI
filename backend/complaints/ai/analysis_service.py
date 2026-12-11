
"""
MtaaSmart AI Complaint Analysis Service.

Combines complaint classification and department recommendation.
"""

from .classifier import classify_complaint
from .department_recommender import recommend_department


def analyse_complaint(title, description):
    """
    Analyse a complaint and return:
    - AI suggested category
    - AI confidence score
    - AI suggested department
    """

    # Step 1: Predict the complaint category.
    prediction = classify_complaint(
        title,
        description
    )

    # Extract the predicted category.
    predicted_category = prediction["category"]

    # Extract the model confidence.
    confidence = prediction["confidence"]

    # Step 2: Find a matching active department.
    suggested_department = recommend_department(
        predicted_category
    )

    # Step 3: Return all AI analysis results.
    return {
        "category": predicted_category,
        "confidence": confidence,
        "department": suggested_department,
    }
