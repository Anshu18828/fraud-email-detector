from flask import Flask, request, jsonify
import pickle
import os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model_path = os.path.join(BASE_DIR, "fraud_model.pkl")
vectorizer_path = os.path.join(BASE_DIR, "vectorizer.pkl")

# Load trained model and vectorizer
with open(model_path, "rb") as f:
    model = pickle.load(f)

with open(vectorizer_path, "rb") as f:
    vectorizer = pickle.load(f)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True)

    if not data or "email" not in data:
        return jsonify({"error": "Invalid input"}), 400

    email = data["email"]

    X = vectorizer.transform([email])
    prob = float(model.predict_proba(X)[0][1])

    return jsonify({
        "fraud": prob > 0.6,
        "confidence": round(prob, 2)
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=6000, debug=False, use_reloader=False)
