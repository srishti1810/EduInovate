from pydantic import BaseModel

class ScoreBreakdown(BaseModel):
    clarity: float
    engagement: float
    confidence: float
    pacing: float
    technical_correctness: float
    interaction_quality: float

def clamp(v, lo=0.0, hi=1.0):
    return max(lo, min(hi, v))

def compute_scores(features):
    audio = features.get("audio", {})
    text = features.get("text", {})
    visual = features.get("visual", {})

    rms = audio.get("rms", 0.01)
    pitch_std = audio.get("pitch_std", 0.01)

    has_questions = text.get("has_questions", False)
    has_examples = text.get("has_examples", False)

    face_visibility_ratio = visual.get("face_visibility_ratio", 0.0)

    clarity = clamp(rms * 10)

    engagement = clamp(
        (0.3 if has_questions else 0) +
        (0.3 if has_examples else 0) +
        (pitch_std / 300) +
        face_visibility_ratio * 0.4
    )

    confidence = clamp((rms * 8) + (pitch_std / 500) + (face_visibility_ratio * 0.6))

    pacing = clamp(0.7)
    technical_correctness = clamp(0.8)
    interaction_quality = clamp(0.5 + face_visibility_ratio * 0.2)

    breakdown = ScoreBreakdown(
        clarity=round(clarity * 100, 1),
        engagement=round(engagement * 100, 1),
        confidence=round(confidence * 100, 1),
        pacing=round(pacing * 100, 1),
        technical_correctness=round(technical_correctness * 100, 1),
        interaction_quality=round(interaction_quality * 100, 1),
    )

    overall = round(
        sum([
            breakdown.clarity,
            breakdown.engagement,
            breakdown.confidence,
            breakdown.pacing,
            breakdown.technical_correctness,
            breakdown.interaction_quality
        ]) / 6, 1
    )

    feedback = {
        "clarity": "Good clarity but can improve.",
        "engagement": "Engagement acceptable; add more examples.",
        "confidence": "Confidence inferred from vocal consistency.",
        "pacing": "Pacing is placeholder (WPM detection coming soon).",
        "technical_correctness": "Basic correctness; NLP scoring needed.",
        "interaction_quality": "Interaction based on visible attention cues."
    }

    return overall, breakdown, feedback
