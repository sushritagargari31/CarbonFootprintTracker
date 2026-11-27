from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity,
)
from werkzeug.security import generate_password_hash, check_password_hash

from calculator import calculate
from recommendation import recommend
from model import predict_tomorrow

from database import (
    init_db,
    create_user,
    get_user_by_email,
    add_activity,
    get_all_activities,
    delete_activity,
)


# ============================================================
# FLASK APP
# ============================================================

app = Flask(__name__)


# ============================================================
# CORS
# ============================================================

CORS(
    app,
    resources={
        r"/*": {
            "origins": [
                "http://localhost:5173",
                "http://127.0.0.1:5173",
            ]
        }
    },
    supports_credentials=True,
)


# ============================================================
# JWT
# ============================================================

app.config["JWT_SECRET_KEY"] = "ecoai-super-secret-key-change-this"

jwt = JWTManager(app)


# ============================================================
# DATABASE
# ============================================================

init_db()


# ============================================================
# HOME / HEALTH CHECK
# ============================================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "EcoAI Backend Running",
        "status": "success"
    })


# ============================================================
# REGISTER
# ============================================================

@app.route("/register", methods=["POST"])
def register():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "message": "No data received"
            }), 400

        name = data.get("name", "").strip()
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")


        # -----------------------------
        # Validation
        # -----------------------------

        if not name:
            return jsonify({
                "message": "Name is required"
            }), 400

        if not email:
            return jsonify({
                "message": "Email is required"
            }), 400

        if not password:
            return jsonify({
                "message": "Password is required"
            }), 400

        if len(password) < 6:
            return jsonify({
                "message": "Password must contain at least 6 characters"
            }), 400


        # -----------------------------
        # Check existing user
        # -----------------------------

        existing_user = get_user_by_email(email)

        if existing_user:

            return jsonify({
                "message": "An account with this email already exists"
            }), 409


        # -----------------------------
        # Hash password
        # -----------------------------

        password_hash = generate_password_hash(password)


        # -----------------------------
        # Create user
        # -----------------------------

        user_id = create_user(
            name,
            email,
            password_hash
        )


        return jsonify({
            "message": "Account created successfully",
            "user": {
                "id": user_id,
                "name": name,
                "email": email
            }
        }), 201


    except Exception as e:

        print("REGISTER ERROR:", e)

        return jsonify({
            "message": "Registration failed",
            "error": str(e)
        }), 500


# ============================================================
# LOGIN
# ============================================================

@app.route("/login", methods=["POST"])
def login():

    try:

        data = request.get_json()

        if not data:

            return jsonify({
                "message": "No login data received"
            }), 400


        email = data.get("email", "").strip().lower()
        password = data.get("password", "")


        if not email or not password:

            return jsonify({
                "message": "Email and password are required"
            }), 400


        # -----------------------------
        # Find user
        # -----------------------------

        user = get_user_by_email(email)


        if not user:

            return jsonify({
                "message": "Invalid email or password"
            }), 401


        # -----------------------------
        # Check password
        # -----------------------------

        if not check_password_hash(
            user["password_hash"],
            password
        ):

            return jsonify({
                "message": "Invalid email or password"
            }), 401


        # -----------------------------
        # Create JWT
        # -----------------------------

        access_token = create_access_token(
            identity=str(user["id"])
        )


        return jsonify({

            "message": "Login successful",

            "token": access_token,

            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"]
            }

        }), 200


    except Exception as e:

        print("LOGIN ERROR:", e)

        return jsonify({
            "message": "Login failed",
            "error": str(e)
        }), 500


# ============================================================
# GET CURRENT USER
# ============================================================

@app.route("/me", methods=["GET"])
@jwt_required()
def current_user():

    try:

        user_id = int(get_jwt_identity())

        from database import get_user_by_id

        user = get_user_by_id(user_id)


        if not user:

            return jsonify({
                "message": "User not found"
            }), 404


        return jsonify({

            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"]
            }

        }), 200


    except Exception as e:

        print("ME ERROR:", e)

        return jsonify({
            "message": "Unable to get user"
        }), 500


# ============================================================
# CALCULATE CARBON + SAVE ACTIVITY
# ============================================================

@app.route("/calculate", methods=["POST"])
@jwt_required()
def calculate_carbon():

    try:

        user_id = int(get_jwt_identity())

        activity = request.get_json()


        if not activity:

            return jsonify({
                "message": "Activity data is required"
            }), 400


        # Calculate carbon

        carbon = calculate(activity)


        # Recommendation

        recommendation = recommend(
            activity,
            carbon
        )


        # Add calculated information

        activity["carbon"] = round(
            float(carbon),
            6
        )

        activity["recommendation"] = recommendation


        # Save activity for current user

        activity_id = add_activity(
            activity,
            user_id
        )


        activity["id"] = activity_id


        return jsonify(activity), 200


    except Exception as e:

        print("CALCULATION ERROR:", e)

        return jsonify({
            "message": "Unable to calculate carbon",
            "error": str(e)
        }), 500


# ============================================================
# GET ACTIVITIES FOR CURRENT USER
# ============================================================

@app.route("/activities", methods=["GET"])
@jwt_required()
def activities():

    try:

        user_id = int(get_jwt_identity())

        return jsonify(
            get_all_activities(user_id)
        ), 200


    except Exception as e:

        print("ACTIVITIES ERROR:", e)

        return jsonify({
            "message": "Unable to fetch activities"
        }), 500


# ============================================================
# DELETE ACTIVITY
# ============================================================

@app.route(
    "/activities/<int:activity_id>",
    methods=["DELETE"]
)
@jwt_required()
def delete(activity_id):

    try:

        user_id = int(get_jwt_identity())

        deleted = delete_activity(
            activity_id,
            user_id
        )


        if not deleted:

            return jsonify({
                "message": "Activity not found"
            }), 404


        return jsonify({
            "message": "Activity deleted successfully"
        }), 200


    except Exception as e:

        print("DELETE ERROR:", e)

        return jsonify({
            "message": "Unable to delete activity"
        }), 500


# ============================================================
# AI PREDICTION
# ============================================================

@app.route("/predict", methods=["GET"])
@jwt_required()
def predict():

    try:

        result = predict_tomorrow()

        return jsonify(result), 200


    except Exception as e:

        print("PREDICTION ERROR:", e)

        return jsonify({
            "message": "Prediction unavailable"
        }), 500


# ============================================================
# RUN
# ============================================================

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )