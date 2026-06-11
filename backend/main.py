from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(
    title="EmotiX Quest API"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# LOAD MODEL
# ==========================

model = joblib.load("emotion_model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

# ==========================
# LOAD DATASET
# ==========================

recommendations_df = pd.read_csv(
    "emotix_recommendations.csv"
)

# ==========================
# REQUEST MODEL
# ==========================

class UserInput(BaseModel):
    text: str

# ==========================
# EMOTION MAP
# ==========================

emotion_map = {
    0: "sadness",
    1: "joy",
    2: "love",
    3: "anger",
    4: "fear",
    5: "surprise"
}

# ==========================
# HOME ROUTE
# ==========================

@app.get("/")
def home():
    return {
        "message": "EmotiX Quest Running"
    }

# ==========================
# RECOMMENDATION FUNCTION
# ==========================

def get_recommendations(
    category,
    limit=5
):

    results = recommendations_df[
        recommendations_df["category"] == category
    ]

    results = results.sort_values(
        by="rating",
        ascending=False
    )

    return (
        results["title"]
        .head(limit)
        .tolist()
    )

# ==========================
# PREDICT ROUTE
# ==========================

@app.post("/predict")
def predict_emotion(
    user_input: UserInput
):

    text = user_input.text

    vector = vectorizer.transform(
        [text]
    )

    prediction = model.predict(
        vector
    )[0]

    emotion = emotion_map[
        prediction
    ]

    return {

        "emotion": emotion,

        "games":
            get_recommendations("Game"),

        "movies":
            get_recommendations("Movie"),

        "anime":
            get_recommendations("Anime"),

        "music":
            get_recommendations("Music"),

        "travel":
            get_recommendations("Travel")
    }