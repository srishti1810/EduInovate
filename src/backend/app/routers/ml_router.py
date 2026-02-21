from fastapi import APIRouter
from app.config import db
from bson import ObjectId

router = APIRouter()

@router.get("/summary/{teacherId}")
def summary(teacherId: str):

    # 1️⃣ Get all class IDs handled by teacher
    class_docs = list(db.classes.find({"teacherId": ObjectId(teacherId)}))
    class_ids = [str(c["_id"]) for c in class_docs]

    if not class_ids:
        return {
            "attentive": 0,
            "confused": 0,
            "distracted": 0
        }

    # 2️⃣ Count ML predictions for all those classIds
    attentive = db.ml_summaries.count_documents({
        "label": "attentive",
        "classId": {"$in": class_ids}
    })

    confused = db.ml_summaries.count_documents({
        "label": "confused",
        "classId": {"$in": class_ids}
    })

    distracted = db.ml_summaries.count_documents({
        "label": "distracted",
        "classId": {"$in": class_ids}
    })

    return {
        "attentive": attentive,
        "confused": confused,
        "distracted": distracted
    }
