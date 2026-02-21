from fastapi import APIRouter
from app.config import db
from bson.objectid import ObjectId
import time

router = APIRouter(prefix="/feedback", tags=["Feedback"])

# 1️⃣ Submit feedback
@router.post("/submit")
def submit_feedback(payload: dict):
    feedback = {
        "teacherId": payload.get("teacherId"),
        "studentName": payload.get("studentName", "Anonymous"),
        "text": payload.get("text"),
        "rating": payload.get("rating", 5),
        "mood": payload.get("mood", "Neutral"),
        "timestamp": int(time.time())
    }

    result = db.feedback.insert_one(feedback)

    return {
        "status": "saved",
        "id": str(result.inserted_id)
    }


# 2️⃣ Get feedback for a teacher
@router.get("/teacher/{teacherId}")
def get_feedback_for_teacher(teacherId: str):
    feedback_docs = list(db.feedback.find({"teacherId": teacherId}))

    for fb in feedback_docs:
        fb["_id"] = str(fb["_id"])

    return {"feedback": feedback_docs}
