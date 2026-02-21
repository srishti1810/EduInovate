from pathlib import Path
import os
from pymongo import MongoClient
from dotenv import load_dotenv


load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_DIR = BASE_DIR / "app" / "models"
MODEL_PATH = MODEL_DIR / "attention_efficientnet_daisee.h5"


MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb://127.0.0.1:27017/" 
)

DB_NAME = "eduinovate"

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
