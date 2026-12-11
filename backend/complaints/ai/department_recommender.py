
"""
MtaaSmart AI Department Recommender.

Finds an active department matching the category
predicted by the AI classifier.
"""

from departments.models import Department


def recommend_department(predicted_category):
    """
    Find an active department matching the predicted category.

    Returns:
        A Department object if a matching active department exists.
        Otherwise, returns None.
    """

    # Find an active department whose department_type
    # matches the category predicted by the classifier.
    department = Department.objects.filter(
        department_type=predicted_category,
        is_active=True
    ).first()

    return department
