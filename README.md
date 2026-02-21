EduInovate — AI-Powered Classroom Monitoring System
Real-time attention tracking, feedback analytics & personalized learning recommendations.



EduInovate is a hybrid AI + Education system designed to improve online learning.
It provides:

*Real-time AI Attention Detection using EfficientNet (DAiSEE dataset model)
*Anonymous Student Feedback System
*Join Live Classes (Popup + AutoDetect Camera)
*Personalized Recommendations for Students*
*Teacher & Admin Dashboards*
*MongoDB Database with users, classes, feedback & ML logs*

This project includes:
**FastAPI backend** (AI + APIs)
**React frontend**
**MongoDB database**
**Machine Learning model (.h5)**


### Frontend
* React.js
* Tailwind / Custom CSS
* Popup-based camera live window
* AutoDetect ML component


### Backend
* FastAPI
* PyMongo
* TensorFlow (EfficientNet)
* Uvicorn

### Database
* MongoDB (Compass / Atlas)




# Setup Instructions


# Backend Setup
 1) Create Virtual Environment
cd backend
python -m venv venv

2) Activate Environment
venv\Scripts\activate

3) nstall Dependencies
pip install -r requirements.txt

4) Run Backend
uvicorn app.main:app --reload

Backend will run on: http://127.0.0.1:8000




# Frontend Setup
1) Install dependencies
cd frontend
npm install

2) Run frontend
npm start

Frontend runs on: http://localhost:3000



# Database Collections

 users
{
  "_id": ObjectId(),
  "name": "Aman",
  "email": "aman@gmail.com",
  "password": "1234",
  "role": "teacher"
}


 classes
{
  "_id": ObjectId(),
  "className": "AI & ML - Batch A",
  "subject": "Artificial Intelligence",
  "year": "3rd Year",
  "teacherId": "<teacher_id>",
  "students": []
}


 feedback
{
  "_id": ObjectId(),
  "teacherId": "<id>",
  "studentName": "Anonymous",
  "text": "Please explain slowly.",
  "rating": 4,
  "mood": "Neutral",
  "timestamp": 1733940344
}


 ml_summaries
{
  "studentId": "rahul123",
  "classId": "AI-2025",
  "label": "attentive",
  "confidence": 0.87,
  "timestamp": 1733940000
}



**Example Credentials**
| Email                                         | Password | Role    |
| --------------------------------------------- | -------- | ------- |
| [admin@gmail.com](mailto:admin@gmail.com)     | 1234     | admin   |
| [aman@edu.com](mailto:aman@edu.com)           | 1234     | teacher |
| [student@gmail.com](mailto:student@gmail.com) | 1234     | student |



**Testing AI Camera (AutoDetect)**

Open:
Join Class → popup camera window → AutoDetect

This captures frames and prepares ML logging.


