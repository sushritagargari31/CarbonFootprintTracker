def recommend(activity, carbon):

    location = activity.get(
        "location",
        "City"
    )

    activity_type = activity.get(
        "type",
        ""
    )

    mode = activity.get(
        "mode",
        ""
    )

    carbon = float(carbon)

    recommendations = []


    # =====================================================
    # HOME
    # =====================================================

    if location == "Home":

        # AC
        if mode == "AC":

            temperature = float(
                activity.get(
                    "temperature",
                    25
                )
            )

            hours = float(
                activity.get(
                    "hours",
                    0
                )
            )

            if temperature < 24:

                recommendations.append(
                    "Your AC temperature is quite low. "
                    "EcoAI strongly recommends increasing "
                    "the setting toward 24–25°C when comfortable."
                )

            elif temperature == 24:

                recommendations.append(
                    "Your AC temperature is reasonable. "
                    "Try 25°C when comfortable to reduce cooling demand."
                )

            else:

                recommendations.append(
                    "Good AC temperature choice. "
                    "Maintaining a moderate setting can reduce energy demand."
                )

            if hours > 8:

                recommendations.append(
                    "Your AC usage exceeds 8 hours. "
                    "Consider reducing unnecessary operating time "
                    "and using a fan when practical."
                )

            if carbon > 5:

                recommendations.append(
                    "AC is creating a relatively high estimated "
                    "carbon contribution. Prioritize reducing usage "
                    "duration before focusing on smaller sources."
                )


        # Refrigerator
        elif mode == "Refrigerator":

            recommendations.append(
                "Keep the refrigerator properly maintained, "
                "avoid unnecessary door openings and allow adequate "
                "air circulation around the appliance."
            )


        # Oven
        elif mode == "Oven":

            recommendations.append(
                "Try batch cooking several items during one oven session "
                "and avoid unnecessary preheating time."
            )


        # Washing Machine
        elif mode == "Washing Machine":

            recommendations.append(
                "Run fuller loads and prefer lower-temperature wash cycles "
                "when appropriate."
            )


        # Geyser
        elif mode == "Geyser":

            recommendations.append(
                "Reduce unnecessary water-heating time and consider "
                "an efficient temperature setting."
            )


        # Fan
        elif mode == "Fan":

            recommendations.append(
                "Fans generally use less electricity than air conditioning. "
                "Use them when comfortable to reduce cooling demand."
            )


        # General home
        else:

            recommendations.append(
                "Switch off the appliance when it is not required "
                "and avoid unnecessary standby consumption."
            )


    # =====================================================
    # CITY
    # =====================================================

    elif location == "City":

        # Travel
        if activity_type == "Travel":

            if mode == "Car":

                fuel = activity.get(
                    "fuel_type",
                    "Petrol"
                )

                if fuel == "Petrol":

                    recommendations.append(
                        "Consider public transport, walking or cycling "
                        "for shorter trips. For unavoidable car journeys, "
                        "combine multiple errands into one trip."
                    )

                elif fuel == "Diesel":

                    recommendations.append(
                        "Reduce unnecessary car trips and consider "
                        "public transport or shared travel where practical."
                    )

                elif fuel == "CNG":

                    recommendations.append(
                        "CNG can reduce estimated emissions compared with "
                        "some conventional fuels, but reducing unnecessary "
                        "vehicle use remains the strongest action."
                    )

                elif fuel == "Electric":

                    recommendations.append(
                        "Your estimated direct travel emissions are lower "
                        "than conventional fuel options. Continue prioritizing "
                        "public transport, walking and cycling when practical."
                    )


            elif mode == "Flight":

                recommendations.append(
                    "Flights can have a significant carbon footprint. "
                    "For suitable journeys, consider rail or other ground transport."
                )


            elif mode in ["Bike", "Walk"]:

                recommendations.append(
                    "Excellent low-carbon travel choice. "
                    "Continue using active transport whenever practical."
                )


            elif mode == "Bus":

                recommendations.append(
                    "Good choice. Public transport can reduce emissions "
                    "compared with individual car travel."
                )


            elif mode == "Train":

                recommendations.append(
                    "Excellent choice. Rail travel is generally a "
                    "lower-emission transport option."
                )


        # Food
        elif activity_type == "Food":

            if mode in ["Beef", "Mutton"]:

                recommendations.append(
                    "This food choice has a relatively high estimated "
                    "carbon footprint. Consider replacing some meals with "
                    "lower-emission protein or plant-based alternatives."
                )

            elif mode == "Chicken":

                recommendations.append(
                    "Consider replacing some chicken meals with "
                    "vegetarian or plant-based options to reduce your footprint."
                )

            elif mode in ["Vegetarian", "Vegan"]:

                recommendations.append(
                    "Great choice. Maintaining more plant-based meals "
                    "can help reduce food-related emissions."
                )


        # Water
        elif activity_type == "Water":

            if carbon > 1:

                recommendations.append(
                    "Your estimated water-related footprint is elevated. "
                    "Reduce shower duration and avoid unnecessary water use."
                )

            else:

                recommendations.append(
                    "Continue conserving water and avoid unnecessary usage."
                )


        # Waste
        elif activity_type == "Waste":

            recommendations.append(
                "Prioritize reducing waste at source, reusing products "
                "and separating recyclable materials."
            )


        # Energy
        elif activity_type == "Energy":

            recommendations.append(
                "Reduce unnecessary electricity consumption, "
                "switch off unused devices and avoid standby power."
            )


    # =====================================================
    # CARBON SEVERITY
    # =====================================================

    if carbon >= 5:

        recommendations.insert(
            0,
            "🚨 High estimated impact: prioritize reducing "
            "this activity in your daily routine."
        )

    elif carbon >= 2:

        recommendations.insert(
            0,
            "⚠️ Moderate estimated impact: there is meaningful "
            "room to reduce this activity."
        )

    else:

        recommendations.insert(
            0,
            "🌱 Low estimated impact: this is currently a "
            "relatively small contributor."
        )


    return " ".join(recommendations)