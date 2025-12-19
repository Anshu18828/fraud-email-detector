import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
import pickle

# Simple training dataset (demo)
data = {
    "text": [
        "urgent free money bank",
        "click here to win prize",
        "verify your bank account",
        "limited time offer click now",
        "meeting scheduled tomorrow",
        "project update attached",
        "let us catch up tomorrow",
        "team meeting agenda shared"
    ],
    "label": [1, 1, 1, 1, 0, 0, 0, 0]  # 1 = fraud, 0 = safe
}

df = pd.DataFrame(data)

# Convert text to numerical features
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(df["text"])
y = df["label"]

# Train Naive Bayes model
model = MultinomialNB()
model.fit(X, y)

# Save model and vectorizer
with open("fraud_model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)

print("✅ Model trained and saved successfully")
