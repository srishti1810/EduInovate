from fastapi import APIRouter, UploadFile, File, HTTPException
import numpy as np
from PIL import Image
import io

from app.services.attention_detector import load_model_once, predict_frame_preprocessed

router = APIRouter()   # <--- REQUIRED

model = load_model_once()


def preprocess(img_bytes):
    img = Image.open(io.BytesIO(img_bytes)).convert("RGB")
    img = img.resize((224, 224))
    arr = np.array(img).astype("float32") / 255.0
    arr = np.expand_dims(arr, axis=0)
    return arr


@router.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        img_bytes = await file.read()
        tensor = preprocess(img_bytes)
        label, conf = predict_frame_preprocessed(model, tensor)
        return {"class": label, "confidence": conf}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
