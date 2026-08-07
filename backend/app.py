import os

from flask import Flask, request, jsonify
from flask_cors import CORS

from calculator import calculate
from recommendation import recommend
from model import predict_tomorrow

from database import (
    init_db,
    add_activity,
    get_all_activities,
    delete_activity,
)

app = Flask(__name__)
CORS(app)

# Initialize SQLite database
init_db()


@app.route("/")
def home():
    return jsonify({
        "message": "EcoAI Backend Running 🚀"
    })


@app.route("/calculate", methods=["POST"])
def calculate_carbon():

    activity = request.json

    carbon = calculate(activity)

    recommendation = recommend(activity, carbon)

    activity["carbon"] = carbon
    activity["recommendation"] = recommendation

    # Save to SQLite
    activity_id = add_activity(activity)

    # Return activity with database ID
    activity["id"] = activity_id

    return jsonify(activity)


@app.route("/activities", methods=["GET"])
def activities():
    return jsonify(get_all_activities())


@app.route("/activities/<int:activity_id>", methods=["DELETE"])
def delete(activity_id):

    delete_activity(activity_id)

    return jsonify({
        "message": "Activity deleted successfully"
    })


@app.route("/predict", methods=["GET"])
def predict():

    result = predict_tomorrow()

    return jsonify(result)


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False,
    )