travel_factor = {
    "Car": 0.192,
    "Bus": 0.105,
    "Train": 0.041,
    "Bike": 0,
    "Walk": 0,
    "Flight": 0.255,
}

food_factor = {
    "Beef": 4.0,
    "Chicken": 1.5,
    "Vegetarian": 0.8,
    "Vegan": 0.5,
}

def calculate(activity):
    activity_type = activity["type"]
    mode = activity["mode"]
    value = float(activity["value"])

    if activity_type == "Travel":
        return travel_factor.get(mode, 0) * value
    elif activity_type == "Food":
        return food_factor.get(mode, 0)
    elif activity_type == "Energy":
        return value * 0.82
    elif activity_type == "Water":
        return value * 0.0003
    elif activity_type == "Waste":
        return value * 0.45

    return 0