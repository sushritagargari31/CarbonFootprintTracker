import sqlite3


DATABASE = "carbon.db"


# ============================================================
# CONNECTION
# ============================================================

def get_connection():

    conn = sqlite3.connect(DATABASE)

    conn.row_factory = sqlite3.Row

    return conn


# ============================================================
# INITIALIZE DATABASE
# ============================================================

def init_db():

    conn = get_connection()

    cursor = conn.cursor()


    # -----------------------------
    # Users
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            name TEXT NOT NULL,

            email TEXT UNIQUE NOT NULL,

            password_hash TEXT NOT NULL,

            created_at TIMESTAMP
            DEFAULT CURRENT_TIMESTAMP
        )
    """)


    # -----------------------------
    # Activities
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS activities(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            user_id INTEGER,

            type TEXT,

            mode TEXT,

            value REAL,

            carbon REAL,

            recommendation TEXT,

            date TEXT,

            created_at TIMESTAMP
            DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id)
            REFERENCES users(id)
        )
    """)

# -----------------------------
# Add date column if it doesn't exist
# -----------------------------

    try:
        cursor.execute(
            "ALTER TABLE activities ADD COLUMN date TEXT"
        )
    except sqlite3.OperationalError:
    # Column already exists
         pass

    conn.commit()

    conn.close()


# ============================================================
# CREATE USER
# ============================================================

def create_user(
    name,
    email,
    password_hash
):

    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""
        INSERT INTO users
        (
            name,
            email,
            password_hash
        )
        VALUES (?, ?, ?)
    """, (
        name,
        email,
        password_hash
    ))


    conn.commit()

    user_id = cursor.lastrowid

    conn.close()

    return user_id


# ============================================================
# GET USER BY EMAIL
# ============================================================

def get_user_by_email(email):

    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""
        SELECT *
        FROM users
        WHERE email = ?
    """, (email,))


    user = cursor.fetchone()

    conn.close()

    return dict(user) if user else None


# ============================================================
# GET USER BY ID
# ============================================================

def get_user_by_id(user_id):

    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""
        SELECT *
        FROM users
        WHERE id = ?
    """, (user_id,))


    user = cursor.fetchone()

    conn.close()

    return dict(user) if user else None


# ============================================================
# ADD ACTIVITY
# ============================================================

def add_activity(
    activity,
    user_id
):

    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""
        INSERT INTO activities
        (
            user_id,
            type,
            mode,
            value,
            carbon,
            recommendation,
            date
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (

        user_id,

        activity.get("type"),

        activity.get("mode"),

        float(
            activity.get("value", 0)
        ),

        float(
            activity.get("carbon", 0)
        ),

        activity.get(
            "recommendation",
            ""
        ),
        activity.get("date",
            "" )
    ))


    conn.commit()

    activity_id = cursor.lastrowid

    conn.close()

    return activity_id


# ============================================================
# GET USER ACTIVITIES
# ============================================================

def get_all_activities(user_id):

    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""
        SELECT *
        FROM activities
        WHERE user_id = ?
        ORDER BY id DESC
    """, (user_id,))


    rows = cursor.fetchall()

    conn.close()


    return [
        dict(row)
        for row in rows
    ]


# ============================================================
# DELETE USER ACTIVITY
# ============================================================

def delete_activity(
    activity_id,
    user_id
):

    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""
        DELETE FROM activities
        WHERE id = ?
        AND user_id = ?
    """, (
        activity_id,
        user_id
    ))


    deleted = cursor.rowcount > 0

    conn.commit()

    conn.close()


    return deleted