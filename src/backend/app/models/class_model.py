from app.config import db
from bson import ObjectId

classes = db["classes"]

def create_class(className, subject, year, teacherId):
    doc = {
        "className": className,
        "subject": subject,
        "year": year,
        "teacherId": ObjectId(teacherId),
        "students": []
    }
    result = classes.insert_one(doc)
    doc["_id"] = str(result.inserted_id)
    return doc

def add_student(classId, studentName):
    classes.update_one(
        {"_id": ObjectId(classId)},
        {"$addToSet": {"students": studentName}}
    )

def remove_student(classId, studentName):
    classes.update_one(
        {"_id": ObjectId(classId)},
        {"$pull": {"students": studentName}}
    )

def get_classes_for_teacher(teacherId):
    docs = list(classes.find({"teacherId": ObjectId(teacherId)}))
    for d in docs:
        d["_id"] = str(d["_id"])
        d["teacherId"] = str(d["teacherId"])
    return docs
