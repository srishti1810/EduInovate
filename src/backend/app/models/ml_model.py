from app.config import db
import time

ml_summaries = db["ml_summaries"]

def save_prediction(studentId, classId, label, confidence):
    doc = {
        "studentId": studentId,
        "classId": classId,
        "label": label,
        "confidence": confidence,
        "timestamp": int(time.time())
    }
    ml_summaries.insert_one(doc)
    return doc


def get_class_predictions(classId):
    docs = list(ml_summaries.find({"classId": classId}))
    for d in docs:
        d["_id"] = str(d["_id"])
    return docs
