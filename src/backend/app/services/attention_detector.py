import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'   # Hide TF warnings for cleaner logs

import numpy as np
import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.layers import GlobalAveragePooling2D, Dense, Dropout
from tensorflow.keras.models import Model
from app.config import MODEL_PATH

# FINAL 3 CLASS LABELS (CONFIRMED BY YOU)
LABELS = ["attentive", "distracted", "bored"]

_model = None  # Global cached model instance


# ---------------------------------------------------
# Build EfficientNet Architecture (matches training)
# ---------------------------------------------------
def build_model(num_classes=3):
    """
    Rebuild EfficientNetB0 architecture exactly as used during training.
    """
    base = EfficientNetB0(
        include_top=False,
        weights=None,             # we load our own weights
        input_shape=(224, 224, 3)
    )

    x = GlobalAveragePooling2D()(base.output)
    x = Dropout(0.2)(x)
    outputs = Dense(num_classes, activation="softmax")(x)

    model = Model(inputs=base.input, outputs=outputs)
    return model


# ---------------------------------------------------
# Load model only once (fixes Uvicorn reload issues)
# ---------------------------------------------------
def load_model_once():
    global _model
    if _model is not None:
        return _model

    print("⏳ Loading EfficientNet model...")

    try:
        model = build_model(num_classes=len(LABELS))
        model.load_weights(str(MODEL_PATH))   # load weights only

        print("✅ EfficientNet model loaded successfully.")
        _model = model
        return _model

    except Exception as e:
        print("\n❌ ERROR: Could not load model weights\n", e, "\n")
        raise e


# ---------------------------------------------------
# Predict on a preprocessed frame
# ---------------------------------------------------
def predict_frame_preprocessed(model, tensor):
    """
    tensor shape: (1, 224, 224, 3)
    returns -> (label, confidence)
    """
    preds = model.predict(tensor)[0]
    idx = int(np.argmax(preds))
    return LABELS[idx], float(preds[idx])
