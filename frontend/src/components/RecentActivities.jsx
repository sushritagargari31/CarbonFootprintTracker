import {
  Trash2,
  Home,
  Building2,
  Car,
  Utensils,
  Zap,
  Droplets,
  Recycle,
  Wind,
  Refrigerator,
  Flame,
  WashingMachine,
  Tv,
} from "lucide-react";

export default function RecentActivities({
  activities = [],
  onDelete,
}) {

  // =====================================================
  // GET ICON
  // =====================================================

  const getIcon = (activity) => {

    const type = String(
      activity.type || ""
    ).toLowerCase();

    const mode = String(
      activity.mode || ""
    ).toLowerCase();


    // HOME APPLIANCES

    if (mode.includes("ac")) {
      return Wind;
    }

    if (mode.includes("refrigerator")) {
      return Refrigerator;
    }

    if (mode.includes("oven")) {
      return Flame;
    }

    if (mode.includes("washing")) {
      return WashingMachine;
    }

    if (mode.includes("tv")) {
      return Tv;
    }


    // CITY ACTIVITIES

    if (
      type.includes("travel") ||
      mode.includes("car") ||
      mode.includes("bus") ||
      mode.includes("train") ||
      mode.includes("bike") ||
      mode.includes("flight")
    ) {
      return Car;
    }

    if (type.includes("food")) {
      return Utensils;
    }

    if (type.includes("energy")) {
      return Zap;
    }

    if (type.includes("water")) {
      return Droplets;
    }

    if (type.includes("waste")) {
      return Recycle;
    }


    return Home;
  };


  // =====================================================
  // GET LOCATION
  // =====================================================

  const getLocation = (activity) => {

    const location =
      String(
        activity.location || ""
      ).toLowerCase();


    if (location === "home") {
      return "Home";
    }

    if (location === "city") {
      return "City";
    }


    // Backward compatibility:
    // If old records don't have location,
    // identify home appliances automatically.

    const homeModes = [
      "ac",
      "refrigerator",
      "oven",
      "washing machine",
      "fan",
      "tv",
      "geyser",
      "microwave",
      "air conditioner",
    ];


    const mode =
      String(
        activity.mode || ""
      ).toLowerCase();


    if (
      homeModes.some(
        (item) =>
          mode.includes(item)
      )
    ) {
      return "Home";
    }


    return "City";
  };


  // =====================================================
  // FORMAT VALUE
  // =====================================================

  const formatValue = (activity) => {
  const value = Number(activity.value || 0);

  // If backend already provides a unit, use it
  if (activity.unit) {
    return `${value} ${activity.unit}`;
  }

  // CITY ACTIVITIES
  const type = String(activity.type || "").toLowerCase();

  if (type.includes("food")) {
    return `${value.toFixed(1)} kg/day`;
  }

  if (type.includes("travel")) {
    return `${value.toFixed(1)} km/day`;
  }

  if (type.includes("energy")) {
    return `${value.toFixed(1)} kWh/day`;
  }

  if (type.includes("water")) {
    return `${value.toFixed(1)} L/day`;
  }

  if (type.includes("waste")) {
    return `${value.toFixed(1)} kg/day`;
  }

  // HOME APPLIANCES
  if (
    activity.hours !== undefined &&
    activity.hours !== null
  ) {
    return `${Number(activity.hours).toFixed(1)} hours/day`;
  }

  // AC temperature
  if (
    activity.temperature !== undefined &&
    activity.temperature !== null
  ) {
    return `${Number(activity.temperature).toFixed(1)}°C`;
  }

  return value.toFixed(2);
};

  // =====================================================
  // FORMAT CARBON
  // =====================================================

  const formatCarbon = (carbon) => {

    const value =
      Number(
        carbon || 0
      );


    if (
      !Number.isFinite(value)
    ) {
      return "0.000";
    }


    return value.toFixed(3);

  };
  // =====================================================
// FORMAT DATE
// =====================================================

const formatDate = (activity) => {
  if (!activity.created_at) {
    return "Date unavailable";
  }

  const date = new Date(
    activity.created_at.replace(" ", "T")
  );

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = async (
    activity
  ) => {

    if (!onDelete) {
      return;
    }


    const confirmed =
      window.confirm(
        "Are you sure you want to delete this activity?"
      );


    if (!confirmed) {
      return;
    }


    try {

      await onDelete(
        activity.id
      );

    } catch (error) {

      console.error(
        "Failed to delete activity:",
        error
      );

      alert(
        "Unable to delete this activity. Please try again."
      );

    }

  };


  // =====================================================
  // EMPTY STATE
  // =====================================================

  if (
    !activities ||
    activities.length === 0
  ) {

    return (

      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <div className="flex items-center justify-between mb-2">

          <div>

            <h2 className="text-2xl font-bold text-white">
              Recent Activities
            </h2>

            <p className="text-slate-400 mt-1">
              Your latest carbon footprint records
            </p>

          </div>

          <span className="px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm">
            0 Activities
          </span>

        </div>


        <div className="py-12 text-center">

          <div className="text-5xl mb-4">
            🌱
          </div>

          <h3 className="text-lg font-semibold text-white">
            No activities yet
          </h3>

          <p className="text-slate-400 mt-2">
            Start tracking your Home and City
            activities to see your carbon footprint.
          </p>

        </div>

      </section>

    );

  }


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Recent Activities
          </h2>

          <p className="text-slate-400 mt-1">
            Your latest carbon footprint records
          </p>

        </div>


        <span className="px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-medium">

          {activities.length}{" "}

          {activities.length === 1
            ? "Activity"
            : "Activities"}

        </span>

      </div>


      {/* =================================================
          ACTIVITY LIST
      ================================================= */}

      <div className="space-y-4">

        {activities.map(
          (activity, index) => {

            const Icon =
              getIcon(activity);

            const location =
              getLocation(activity);

            const isHome =
              location === "Home";


            const carbon =
              Number(
                activity.carbon || 0
              );


            return (

              <div
                key={
                  activity.id ??
                  `${activity.type}-${activity.mode}-${index}`
                }
                className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 sm:p-5 hover:border-slate-600 transition"
              >

                {/* =====================================
                    TOP ROW
                ===================================== */}

                <div className="flex items-start justify-between gap-4">

                  {/* LEFT */}

                  <div className="flex items-start gap-3">

                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        isHome
                          ? "bg-green-500/10"
                          : "bg-blue-500/10"
                      }`}
                    >

                      <Icon
                        size={23}
                        className={
                          isHome
                            ? "text-green-400"
                            : "text-blue-400"
                        }
                      />

                    </div>


                    <div>

                      {/* NAME */}

                      <div className="flex flex-wrap items-center gap-2">

                        <h3 className="font-bold text-white text-lg">

                          {activity.mode ||
                            activity.type ||
                            "Activity"}

                        </h3>


                        {/* LOCATION */}

                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            isHome
                              ? "bg-green-500/10 text-green-400"
                              : "bg-blue-500/10 text-blue-400"
                          }`}
                        >

                          {isHome ? (
                            <Home size={12} />
                          ) : (
                            <Building2 size={12} />
                          )}

                          {location}

                        </span>

                      </div>


                      {/* TYPE */}

                      <p className="text-slate-400 text-sm mt-1">

                        {isHome
                          ? "Home Appliance"
                          : activity.type ||
                            "City Activity"}

                      </p>


                      {/* BASIC VALUE */}

                      <p className="text-slate-500 text-sm mt-1">
                        {formatValue(activity)}
                      </p>

                          {/* DATE */}

                      <p className="text-slate-500 text-xs mt-2">
                        📅 {formatDate(activity)}
                      </p>

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="flex items-start gap-3">

                    <div className="text-right">

                      <p className="text-white font-bold text-lg">

                        {formatCarbon(
                          carbon
                        )}{" "}

                        kg

                      </p>

                      <p className="text-slate-500 text-xs">
                        CO₂e
                      </p>

                    </div>


                    {/* DELETE */}

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(
                          activity
                        )
                      }
                      className="w-10 h-10 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 flex items-center justify-center transition"
                      title="Delete activity"
                    >

                      <Trash2 size={18} />

                    </button>

                  </div>

                </div>


                {/* =================================================
                    HOME DETAILS
                ================================================= */}

                {isHome && (

                  <div className="mt-4 bg-slate-900/70 rounded-xl p-4">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">


                      {/* AC TEMPERATURE */}

                      {activity.temperature !==
                        undefined &&
                        activity.temperature !==
                          null && (

                        <div>

                          <p className="text-slate-500 text-sm">
                            ❄️ Temperature
                          </p>

                          <p className="text-white font-semibold mt-1">

                            {Number(
                              activity.temperature
                            ).toFixed(1)}
                            °C

                          </p>

                        </div>

                      )}


                      {/* HOURS */}

                      {activity.hours !==
                        undefined &&
                        activity.hours !==
                          null && (

                        <div>

                          <p className="text-slate-500 text-sm">
                            Usage
                          </p>

                          <p className="text-white font-semibold mt-1">

                            {Number(
                              activity.hours
                            ).toFixed(1)}

                            {" "}
                            hours/day

                          </p>

                        </div>

                      )}


                      {/* POWER */}

                      {activity.power_watts !==
                        undefined &&
                        activity.power_watts !==
                          null && (

                        <div>

                          <p className="text-slate-500 text-sm">
                            ⚡ Power
                          </p>

                          <p className="text-white font-semibold mt-1">

                            {Number(
                              activity.power_watts
                            ).toFixed(0)}

                            W

                          </p>

                        </div>

                      )}


                      {/* PLANTS */}

                      {activity.plants !==
                        undefined &&
                        activity.plants !==
                          null && (

                        <div>

                          <p className="text-slate-500 text-sm">
                            🌱 Plants
                          </p>

                          <p className="text-green-400 font-semibold mt-1">

                            {Number(
                              activity.plants
                            ).toFixed(0)}

                          </p>

                        </div>

                      )}

                    </div>


                    {/* PLANT ABSORPTION */}

                    {activity.plant_absorption !==
                      undefined &&
                      activity.plant_absorption !==
                        null && (

                      <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">

                        <span className="text-slate-400 text-sm">
                          🌿 Estimated plant absorption
                        </span>

                        <span className="text-green-400 font-semibold">

                          {Number(
                            activity.plant_absorption
                          ).toFixed(3)}

                          {" "}
                          kg CO₂e

                        </span>

                      </div>

                    )}

                  </div>

                )}


                {/* =================================================
                    RECOMMENDATION
                ================================================= */}

                {activity.recommendation && (

                  <div className="mt-4 rounded-xl bg-green-500/5 border border-green-500/10 p-4">

                    <p className="text-green-400 text-sm font-semibold mb-1">
                      🌱 EcoAI Recommendation
                    </p>

                    <p className="text-slate-300 text-sm leading-6">

                      {activity.recommendation}

                    </p>

                  </div>

                )}

              </div>

            );

        }
        )}

      </div>

    </section>

  );
}