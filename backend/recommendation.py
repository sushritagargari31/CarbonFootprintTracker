def recommend(activity, carbon):

    if activity["type"] == "Travel" and activity["mode"] == "Car":
        return "Consider using public transport or cycling tomorrow."

    if activity["type"] == "Food" and activity["mode"] == "Beef":
        return "Replacing one beef meal with a vegetarian meal can reduce emissions."

    if activity["type"] == "Energy":
        return "Switch off appliances when not in use."

    if carbon > 6:
        return "Your emissions are high today. Reduce travel and electricity usage."

    return "Great job! Keep maintaining your eco-friendly habits."