# ==========================================
# EcoAI Carbon Calculator
# ==========================================

# Electricity emission factor
# kg CO2e per kWh
GRID_EMISSION_FACTOR = 0.82


# ==========================================
# HOME APPLIANCE POWER RATINGS
# ==========================================
# Typical/representative values.
# These are configurable for your project.

APPLIANCE_POWER_KW = {
    "AC": 1.50,
    "Refrigerator": 0.15,
    "Oven": 2.00,
    "Washing Machine": 0.50,
    "Fan": 0.075,
    "TV": 0.10,
    "Laptop": 0.065,
    "Computer": 0.20,
    "Geyser": 2.00,
    "Induction Stove": 1.80,
}


# ==========================================
# CITY TRAVEL FACTORS
# kg CO2e per km
# ==========================================

TRAVEL_FACTORS = {
    "Car": {
        "Petrol": 0.192,
        "Diesel": 0.171,
        "CNG": 0.120,
        "Electric": 0.040,
    },

    "Bus": 0.105,

    "Train": 0.041,

    "Bike": 0.0,

    "Walk": 0.0,

    "Flight": 0.255,
}


# ==========================================
# FOOD FACTORS
# kg CO2e per kg/serving
# ==========================================

FOOD_FACTORS = {
    "Beef": 4.0,
    "Chicken": 1.5,
    "Vegetarian": 0.8,
    "Vegan": 0.5,
}


# ==========================================
# PLANT ABSORPTION
# ==========================================
# Approximate project-level estimate.
#
# This is deliberately configurable because
# actual sequestration varies greatly with
# species, size, light, age and growing conditions.
#
# kg CO2e absorbed per plant per year

PLANT_ABSORPTION_PER_YEAR = 0.5


# ==========================================
# AC TEMPERATURE FACTOR
# ==========================================

def get_ac_temperature_factor(temperature):
    """
    Estimates increased AC electricity consumption
    when the thermostat is set below 24°C.

    Base:
        24°C = 1.00

    For every 1°C below 24:
        +6% estimated electricity use

    For every 1°C above 24:
        -3% estimated electricity use

    The factor is limited to avoid unrealistic values.
    """

    try:
        temperature = float(temperature)
    except (TypeError, ValueError):
        temperature = 24.0

    if temperature < 24:
        factor = 1 + ((24 - temperature) * 0.06)

    elif temperature > 24:
        factor = 1 - ((temperature - 24) * 0.03)

    else:
        factor = 1.0

    return max(0.70, min(factor, 1.60))


# ==========================================
# HOME CALCULATION
# ==========================================

def calculate_home(activity):
    """
    Calculates daily home carbon emissions.

    Required:
        mode
        hours

    Optional:
        temperature
        power_kw
    """

    mode = activity.get("mode", "")
    
    try:
        hours = float(
            activity.get(
                "hours",
                activity.get("value", 0)
            )
        )
    except (TypeError, ValueError):
        hours = 0.0

    hours = max(0.0, hours)

    # Prevent impossible daily usage
    hours = min(hours, 24.0)

    # Use custom power if provided,
    # otherwise use appliance default.
    try:
        power_kw = float(
            activity.get(
                "power_kw",
                APPLIANCE_POWER_KW.get(mode, 0)
            )
        )
    except (TypeError, ValueError):
        power_kw = APPLIANCE_POWER_KW.get(mode, 0)

    power_kw = max(0.0, power_kw)

    # --------------------------------------
    # AC temperature adjustment
    # --------------------------------------

    temperature = activity.get("temperature")

    temperature_factor = 1.0

    if mode == "AC":
        temperature_factor = get_ac_temperature_factor(
            temperature
        )

    # --------------------------------------
    # Refrigerator duty cycle
    # --------------------------------------

    duty_cycle = 1.0

    if mode == "Refrigerator":
        # Refrigerator compressor does not
        # continuously consume rated power.
        duty_cycle = 0.35

    # --------------------------------------
    # Energy calculation
    # --------------------------------------

    energy_kwh = (
        power_kw
        * hours
        * temperature_factor
        * duty_cycle
    )

    carbon = (
        energy_kwh
        * GRID_EMISSION_FACTOR
    )

    return round(carbon, 4)


# ==========================================
# PLANT ABSORPTION
# ==========================================

def calculate_plant_absorption(plants):
    """
    Estimates daily CO2 absorption from plants.
    """

    try:
        plants = float(plants or 0)
    except (TypeError, ValueError):
        plants = 0.0

    plants = max(0.0, plants)

    annual_absorption = (
        plants *
        PLANT_ABSORPTION_PER_YEAR
    )

    daily_absorption = (
        annual_absorption / 365
    )

    return round(daily_absorption, 4)


# ==========================================
# CITY TRAVEL
# ==========================================

def calculate_travel(activity):
    mode = activity.get("mode", "Car")

    try:
        distance = float(
            activity.get("value", 0)
        )
    except (TypeError, ValueError):
        distance = 0.0

    distance = max(0.0, distance)

    if mode == "Car":

        fuel = activity.get(
            "fuel_type",
            "Petrol"
        )

        factor = TRAVEL_FACTORS["Car"].get(
            fuel,
            TRAVEL_FACTORS["Car"]["Petrol"]
        )

    else:

        factor = TRAVEL_FACTORS.get(
            mode,
            0
        )

    carbon = distance * factor

    return round(carbon, 4)


# ==========================================
# CITY FOOD
# ==========================================

def calculate_food(activity):

    mode = activity.get(
        "mode",
        "Vegetarian"
    )

    try:
        quantity = float(
            activity.get("value", 0)
        )
    except (TypeError, ValueError):
        quantity = 0.0

    quantity = max(0.0, quantity)

    factor = FOOD_FACTORS.get(
        mode,
        0
    )

    carbon = quantity * factor

    return round(carbon, 4)


# ==========================================
# CITY OTHER ACTIVITIES
# ==========================================

def calculate_city_other(activity):

    activity_type = activity.get(
        "type",
        ""
    )

    try:
        value = float(
            activity.get("value", 0)
        )
    except (TypeError, ValueError):
        value = 0.0

    value = max(0.0, value)

    if activity_type == "Energy":
        # kWh
        carbon = value * GRID_EMISSION_FACTOR

    elif activity_type == "Water":
        # litres
        carbon = value * 0.0003

    elif activity_type == "Waste":
        # kg
        carbon = value * 0.45

    else:
        carbon = 0.0

    return round(carbon, 4)


# ==========================================
# MAIN CALCULATOR
# ==========================================

def calculate(activity):

    location = activity.get(
        "location",
        "City"
    )

    activity_type = activity.get(
        "type",
        ""
    )

    if location == "Home":

        return calculate_home(activity)

    if activity_type == "Travel":

        return calculate_travel(activity)

    if activity_type == "Food":

        return calculate_food(activity)

    return calculate_city_other(activity)