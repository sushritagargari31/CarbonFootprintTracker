import sqlite3
import pandas as pd


def predict_tomorrow():

    conn = sqlite3.connect("carbon.db")

    df = pd.read_sql_query(
        "SELECT carbon FROM activities ORDER BY id DESC LIMIT 7",
        conn
    )

    conn.close()

    if len(df) == 0:
        return {
            "prediction": None,
            "trend": "No data available"
        }

    prediction = df["carbon"].mean()

    last = df.iloc[0]["carbon"]

    if prediction > last:
        trend = "Increasing 📈"

    elif prediction < last:
        trend = "Decreasing 📉"

    else:
        trend = "Stable ➖"

    return {
        "prediction": round(float(prediction), 2),
        "trend": trend
    }