from app.config import db
import time

feedback = db["feedback"]

def add_feedback(teacherId, studentName, text, rating=None, mood=None):
    doc = {
        "teacherId": teacherId,
        "studentName": studentName,
        "text": text,
        "rating": rating,
        "mood": mood,
        "timestamp": int(time.time())
    }
    feedback.insert_one(doc)
    return doc


def get_feedback_for_teacher(teacherId):
    docs = list(feedback.find({"teacherId": teacherId}))
    for d in docs:
        d["_id"] = str(d["_id"])
    return docs
