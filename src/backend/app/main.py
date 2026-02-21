from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ----------------------------
# Import Routers
# ----------------------------
from app.routers.users_router import router as users_router
from app.routers.predict_router import router as predict_router
from app.routers.scoring_router import router as scoring_router
from app.routers.admin_router import router as admin_router
from app.routers.classes_router import router as classes_router
from app.routers.feedback_router import router as feedback_router
from app.routers.ml_router import router as ml_router

# ----------------------------
# Create FastAPI Application
# ----------------------------
app = FastAPI(title="EduInovate Backend API")

# ----------------------------
# Enable CORS (Allow Frontend)
# ----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Register All Routers
# ----------------------------
app.include_router(users_router,    prefix="/users",     tags=["Users"])
app.include_router(classes_router,  prefix="/classes",   tags=["Classes"])
app.include_router(feedback_router, prefix="/feedback",  tags=["Feedback"])
app.include_router(ml_router,       prefix="/ml",        tags=["Machine Learning"])

app.include_router(predict_router,  prefix="/ai",        tags=["AI Prediction"])
app.include_router(scoring_router,  prefix="/score",     tags=["Scoring"])
app.include_router(admin_router,    prefix="/admin",     tags=["Admin"])

# ----------------------------
# Root API Endpoint
# ----------------------------
@app.get("/")
def root():
    return {
        "status": "running",
        "message": "EduInovate Backend is Live!"
    }
