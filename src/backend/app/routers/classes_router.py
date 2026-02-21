from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.config import db

router = APIRouter(prefix="/classes")

classes = db["classes"]
users = db["users"]


# --------------------------------------------------------
# 1️⃣ GET ALL CLASSES OF A TEACHER
# --------------------------------------------------------
@router.get("/teacher/{teacherId}")
def get_teacher_classes(teacherId: str):
    try:
        teacher_oid = ObjectId(teacherId)
    except:
        raise HTTPException(400, "Invalid teacher ID")

    cls = list(classes.find({"teacherId": teacher_oid}))

    for c in cls:
        c["_id"] = str(c["_id"])
        c["teacherId"] = str(c["teacherId"])

    return {"classes": cls}


# --------------------------------------------------------
# 2️⃣ GET ALL CLASSES JOINED BY A STUDENT
# --------------------------------------------------------
@router.get("/student/{studentId}")
def get_student_classes(studentId: str):
    student = studentId  # studentId is stored as string in DB

    cls = list(classes.find({"students": student}))

    for c in cls:
        c["_id"] = str(c["_id"])
        c["teacherId"] = str(c["teacherId"])

    return {"classes": cls}


# --------------------------------------------------------
# 3️⃣ STUDENT JOINS A CLASS
# --------------------------------------------------------
@router.post("/join")
def join_class(data: dict):
    studentId = data.get("studentId")
    classCode = data.get("classCode")

    if not studentId or not classCode:
        raise HTTPException(400, "Missing studentId or classCode")

    # Find class
    cls = classes.find_one({"_id": ObjectId(classCode)})
    if not cls:
        raise HTTPException(404, "Class not found")

    # Add student if not already joined
    if studentId not in cls.get("students", []):
        classes.update_one(
            {"_id": ObjectId(classCode)},
            {"$push": {"students": studentId}}
        )

    return {"status": "joined", "classId": classCode}
