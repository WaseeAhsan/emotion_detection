# Emotion Detection API & Frontend

A full-stack application for detecting emotions from images using a deep learning model. The project features a FastAPI backend, a TensorFlow-based inference engine, and a clean, responsive web frontend.

## 🚀 Features
- **Emotion Prediction**: Detects emotions (Angry, Disgust, Fear, Happy, Neutral, Sad, Surprise) from uploaded images.
- **FastAPI Backend**: High-performance asynchronous API.
- **Modern Frontend**: Simple and intuitive interface for image uploads and result display.
- **Dockerized**: Easy to containerize and deploy anywhere.
- **Heroku Ready**: Configuration included for easy deployment to Heroku.

## 🛠️ Tech Stack
- **Backend**: Python 3.10+, FastAPI, Uvicorn, TensorFlow, NumPy, Pillow.
- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript.
- **DevOps**: Docker, Heroku Container Registry.

## 📁 Project Structure
```text
.
├── backend/
│   ├── main.py            # FastAPI application routes
│   ├── model_handler.py   # TensorFlow model loading and inference logic
│   ├── requirements.txt   # Python dependencies
│   └── venv/              # Local virtual environment (ignored by git/docker)
├── frontend/
│   ├── index.html         # Web interface
│   ├── style.css          # Styling
│   └── script.js          # Frontend logic for API calls
├── emotion_model.h5       # Pre-trained TensorFlow model
├── Dockerfile             # Docker configuration
├── .dockerignore          # Files to exclude from Docker image
└── README.md              # Project documentation
```

## ⚡ Quick Start

### 1. Local Setup
1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd emotion-detection
   ```
2. **Setup Backend**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   pip install -r requirements.txt
   python main.py
   ```
3. **Open Frontend**:
   Simply open `frontend/index.html` in your favorite browser.

### 2. Docker Setup
1. **Build the image**:
   ```bash
   docker build -t emotion-detection-app .
   ```
2. **Run the container**:
   ```bash
   docker run -p 8000:8000 emotion-detection-app
   ```
   The API will be available at `http://localhost:8000`.

## ☁️ Deployment (Heroku)
1. **Login to Heroku**:
   ```bash
   heroku login
   heroku container:login
   ```
2. **Create and Push**:
   ```bash
   heroku create <your-app-name>
   heroku container:push web
   heroku container:release web
   ```

## 📝 API Usage
- **GET `/`**: Health check.
- **POST `/predict`**: Upload an image file to get the emotion prediction.
  - Body: `multipart/form-data` with `file` key.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
