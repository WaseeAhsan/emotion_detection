from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from model_handler import EmotionModel
import os

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize model
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "emotion_model.h5")
try:
    model_handler = EmotionModel(MODEL_PATH)
except Exception as e:
    print(f"Error loading model: {e}")
    model_handler = None

@app.get("/")
async def root():
    return {"message": "Emotion Detection API is running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if model_handler is None:
        raise HTTPException(status_code=500, detail="Model not loaded. Check server logs.")
    
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")

    try:
        contents = await file.read()
        emotion, confidence = model_handler.predict(contents)
        return {
            "emotion": emotion,
            "confidence": f"{confidence:.2f}%"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Inference error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    import os
    # Heroku provides the port via the PORT environment variable
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
