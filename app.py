from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

# ✅ Simple database
database = {
    "what is ai": "AI stands for Artificial Intelligence.",
    "what is ml": "Machine Learning is a subset of AI.",
    "what is sql": "SQL is used to manage databases.",
}

# ---------------- AI CHAT ----------------
@app.route('/ask', methods=['POST'])
def ask():
    data = request.get_json()
    question = data.get("question", "").lower()

    answer = database.get(question, "Sorry, I don't have an answer for that yet.")

    return jsonify({
        "answer": answer,
        "source": "database"
    })


# ---------------- QUIZ GENERATOR ----------------
@app.route('/generate-quiz', methods=['POST'])
def generate_quiz():
    data = request.get_json()
    topic = data.get("topic", "").lower()
    difficulty = data.get("difficulty", "").lower()

    quiz_data = {
        "maths": [
            {
                "question": "What is 12 * 8?",
                "options": ["96", "88", "108", "112"],
                "answer": "96"
            },
            {
                "question": "Solve: 25^2",
                "options": ["625", "525", "725", "600"],
                "answer": "625"
            },
            {
                "question": "Integral of x dx?",
                "options": ["x^2/2", "x", "1/x", "log x"],
                "answer": "x^2/2"
            }
        ],
        "ai": [
            {
                "question": "What does AI stand for?",
                "options": ["Artificial Intelligence", "Auto Input", "Advanced Internet", "None"],
                "answer": "Artificial Intelligence"
            }
        ]
    }

    questions = quiz_data.get(topic)

    if not questions:
        return jsonify({"quiz": []})

    selected = random.sample(questions, min(3, len(questions)))

    return jsonify({"quiz": selected})


# ---------------- HOME ----------------
@app.route('/')
def home():
    return "Backend running 🚀"


if __name__ == '__main__':
    app.run(debug=True)