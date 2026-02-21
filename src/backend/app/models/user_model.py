from app.config import db
from bson import ObjectId

users = db["users"]

def create_user(name, email, password, role):
    doc = {
        "name": name,
        "email": email,
        "password": password,  # TODO: hash later
        "role": role
    }
    result = users.insert_one(doc)
    doc["_id"] = str(result.inserted_id)
    return doc


def get_user_by_email(email: str):
    user = users.find_one({"email": email})
    if user:
        user["_id"] = str(user["_id"])
    return user
