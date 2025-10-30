import numpy as np
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense

# Actions that we try to detect
actions = np.array(['hello', 'thanks', 'iloveyou', 'yes', 'no', 'how are you', 'good', 'sorry', 'please', 'bad', 'had lunch'])

# Load the model
model = Sequential()
model.add(LSTM(64, return_sequences=True, activation='relu', input_shape=(5,1662)))
model.add(LSTM(128, return_sequences=True, activation='relu'))
model.add(LSTM(64, return_sequences=False, activation='relu'))
model.add(Dense(64, activation='relu'))
model.add(Dense(32, activation='relu'))
model.add(Dense(actions.shape[0], activation='softmax'))

try:
    model.load_weights('action_expanded.h5')
    print("Model weights loaded successfully.")
except Exception as e:
    print(f"Error loading model weights: {e}")
    exit()

# Create dummy input (5 frames of keypoints, shape (5, 1662))
dummy_sequence = np.random.rand(5, 1662)

# Make prediction
try:
    res = model.predict(np.expand_dims(dummy_sequence, axis=0))[0]
    predicted_action = actions[np.argmax(res)]
    print(f"Model prediction successful. Predicted action: {predicted_action}")
    print(f"Prediction probabilities: {res}")
except Exception as e:
    print(f"Error during prediction: {e}")
