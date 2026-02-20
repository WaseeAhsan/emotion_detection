import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
from PIL import Image
import io
import os

class EmotionModel:
    def __init__(self, model_path):
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file not found at {model_path}")
        self.model = load_model(model_path)
        self.labels = ['Angry', 'Disgust', 'Fear', 'Happy', 'Neutral', 'Sad', 'Surprise']

    def predict(self, image_bytes):
        # Open image and convert to grayscale
        img = Image.open(io.BytesIO(image_bytes)).convert('L')
        # Resize to 48x48
        img = img.resize((48, 48), Image.LANCZOS)
        # Convert to array and normalize
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0) # (1, 48, 48, 1)
        img_array /= 255.0

        # Predict
        prediction = self.model.predict(img_array)
        max_index = np.argmax(prediction[0])
        predicted_emotion = self.labels[max_index]
        confidence = float(np.max(prediction[0])) * 100

        return predicted_emotion, confidence
