from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.config import db

router = APIRouter()

@router.get("/sessions")
def list_sessions():
    sessions = list(db.ml_summaries.find())
    for s in sessions:
        s["_id"] = str(s["_id"])
    return sessions

@router.get("/session/{session_id}")
def get_session(session_id: str):
    data = db.ml_summaries.find_one({"session_id": session_id})
    if not data:
        raise HTTPException(status_code=404, detail="Session not found")
    data["_id"] = str(data["_id"])
    return data
