from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.models.user_model import create_user, get_user_by_email
from app.config import db

router = APIRouter(prefix="/users", tags=["Users"])
users = db["users"]


# ---------------------- REQUEST MODELS ----------------------
class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str   # student, teacher, admin


class LoginRequest(BaseModel):
    email: str
    password: str


# ---------------------- REGISTER USER ------------------------
@router.post("/register")
def register_user(data: RegisterRequest):

    existing_user = get_user_by_email(data.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = create_user(
        name=data.name,
        email=data.email,
        password=data.password,
        role=data.role,
    )

    return {"status": "ok", "user": new_user}


# ---------------------- LOGIN USER ------------------------
@router.post("/login")
def login(data: LoginRequest):

    user = get_user_by_email(data.email)

    if not user or user["password"] != data.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {
        "status": "ok",
        "userId": str(user["_id"]),
        "name": user["name"],
        "role": user["role"],
    }


# ---------------------- GET ALL TEACHERS ------------------------
@router.get("/teachers")
def get_teachers():

    teachers = list(users.find({"role": "teacher"}))

    for t in teachers:
        t["_id"] = str(t["_id"])

    return {"teachers": teachers}
