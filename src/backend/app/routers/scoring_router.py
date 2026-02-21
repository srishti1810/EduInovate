from fastapi import APIRouter
from app.services.scoring import compute_scores

router = APIRouter()

@router.get("/test")
def test_score():
    features = {
        "audio": {"rms": 0.2, "pitch_std": 20},
        "text": {"word_count": 100, "has_questions": True, "has_examples": True},
        "visual": {"face_visibility_ratio": 0.9}
    }

    overall, breakdown, feedback = compute_scores(features)

    return {
        "overall_score": overall,
        "breakdown": breakdown.model_dump(),
        "feedback": feedback
    }
