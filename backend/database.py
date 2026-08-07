import sqlite3

DATABASE = "carbon.db"


def get_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS activities(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        mode TEXT,
        value REAL,
        carbon REAL,
        recommendation TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    conn.commit()
    conn.close()


def add_activity(activity):
    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO activities
    (
        type,
        mode,
        value,
        carbon,
        recommendation
    )
    VALUES (?,?,?,?,?)
    """, (
        activity["type"],
        activity["mode"],
        activity["value"],
        activity["carbon"],
        activity["recommendation"]
    ))

    conn.commit()

    activity_id = cursor.lastrowid

    conn.close()

    return activity_id


def get_all_activities():
    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute("""
    SELECT *
    FROM activities
    ORDER BY id DESC
    """)

    rows = cursor.fetchall()

    conn.close()

    return [dict(row) for row in rows]

def delete_activity(activity_id):
    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM activities WHERE id = ?",
        (activity_id,)
    )

    conn.commit()
    conn.close()