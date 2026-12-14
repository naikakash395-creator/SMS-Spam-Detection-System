from flask import Flask, render_template, request, jsonify
from pathlib import Path
import io, zipfile, urllib.request
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

app = Flask(__name__)
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DATA_FILE = DATA_DIR / "SMSSpamCollection"
DATA_URL = "https://archive.ics.uci.edu/static/public/228/sms+spam+collection.zip"

model = None
metrics = {}
dataset_count = 0

def load_dataset():
    DATA_DIR.mkdir(exist_ok=True)
    if not DATA_FILE.exists():
        try:
            with urllib.request.urlopen(DATA_URL, timeout=30) as response:
                archive = zipfile.ZipFile(io.BytesIO(response.read()))
                DATA_FILE.write_bytes(archive.read("SMSSpamCollection"))
        except Exception as exc:
            raise RuntimeError(
                "Could not download the UCI SMS dataset. Check your internet connection "
                "and restart the app. Details: " + str(exc)
            )
    frame = pd.read_csv(
        DATA_FILE, sep="\\t", header=None, names=["label", "message"],
        quoting=3, encoding="utf-8"
    )
    frame = frame.dropna().drop_duplicates(subset="message")
    frame = frame[frame["label"].isin(["ham", "spam"])]
    return frame

def train_model():
    global model, metrics, dataset_count
    df = load_dataset()
    dataset_count = len(df)
    X_train, X_test, y_train, y_test = train_test_split(
        df["message"], df["label"], test_size=0.20,
        random_state=42, stratify=df["label"]
    )
    model = Pipeline([
        ("tfidf", TfidfVectorizer(lowercase=True, stop_words="english",
                                  ngram_range=(1, 2), sublinear_tf=True)),
        ("classifier", MultinomialNB(alpha=0.5))
    ])
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    metrics = {
        "accuracy": round(accuracy_score(y_test, predictions) * 100, 2),
        "precision": round(precision_score(y_test, predictions, pos_label="spam", zero_division=0) * 100, 2),
        "recall": round(recall_score(y_test, predictions, pos_label="spam", zero_division=0) * 100, 2),
        "f1": round(f1_score(y_test, predictions, pos_label="spam", zero_division=0) * 100, 2),
        "total": dataset_count
    }

train_model()

@app.route("/")
def home():
    return render_template("index.html", metrics=metrics)

@app.route("/predict", methods=["POST"])
def predict():
    payload = request.get_json(silent=True) or {}
    message = (payload.get("message") or "").strip()
    if not message:
        return jsonify({"error": "Please enter a message first."}), 400
    if len(message) > 2000:
        return jsonify({"error": "Please keep the message under 2,000 characters."}), 400

    prediction = model.predict([message])[0]
    probabilities = model.predict_proba([message])[0]
    classes = list(model.classes_)
    spam_probability = float(probabilities[classes.index("spam")]) * 100
    ham_probability = float(probabilities[classes.index("ham")]) * 100

    return jsonify({
        "label": "SPAM" if prediction == "spam" else "NOT SPAM",
        "is_spam": prediction == "spam",
        "spam_probability": round(spam_probability, 1),
        "safe_probability": round(ham_probability, 1),
        "message": message
    })

@app.route("/api/stats")
def stats():
    return jsonify(metrics)

if __name__ == "__main__":
    app.run(debug=True)
