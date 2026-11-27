import { useEffect, useState } from "react";
import { X, Home, Building2 } from "lucide-react";

export default function AddActivityModal({
  open,
  onClose,
  onSave,
  user,
}) {
  const [location, setLocation] = useState("Home");

  const [type, setType] = useState("AC");
  const [mode, setMode] = useState("Car");

  const [value, setValue] = useState("");

  const [temperature, setTemperature] = useState("24");

  const [hours, setHours] = useState("6");

  const [plants, setPlants] = useState("0");

  const [activityDate, setActivityDate] = useState(
  new Date().toISOString().split("T")[0]
);
  // =====================================================
  // HOME APPLIANCES
  // =====================================================

  const homeAppliances = [
    "AC",
    "Refrigerator",
    "Oven",
    "Washing Machine",
    "Fan",
    "TV",
    "Geyser",
    "Microwave",
    "Iron",
    "Other",
  ];


  // =====================================================
  // CITY ACTIVITIES
  // =====================================================

  const cityTypes = {
    Travel: [
      "Car",
      "Bus",
      "Train",
      "Bike",
      "Walk",
      "Flight",
    ],

    Food: [
      "Beef",
      "Chicken",
      "Vegetarian",
      "Vegan",
    ],

    Energy: [
      "Electricity",
    ],

    Water: [
      "Water Usage",
    ],

    Waste: [
      "Household Waste",
    ],
  };


  // =====================================================
  // CHANGE CITY CATEGORY
  // =====================================================

  useEffect(() => {
    if (location === "City") {
      setMode(cityTypes[type]?.[0] || "");
    }
  }, [type, location]);


  // =====================================================
  // RESET
  // =====================================================

  useEffect(() => {
    if (open) {
      setValue("");
      setTemperature("24");
      setHours("6");
      setPlants("0");
      setActivityDate(
           new Date().toISOString().split("T")[0]
);
    }
  }, [open]);


  if (!open) {
    return null;
  }


  // =====================================================
  // SAVE ACTIVITY
  // =====================================================

  const handleSubmit = async () => {

    // ===================================================
    // THIS IS NOW THE ONLY LOGIN CHECK
    // ===================================================

    if (!user) {
      alert("Please login before adding an activity.");
      return;
    }


    // ===================================================
    // HOME
    // ===================================================

    if (location === "Home") {

      const numericHours = Number(hours);
      const numericTemperature = Number(temperature);
      const numericPlants = Number(plants);


      if (
        !Number.isFinite(numericHours) ||
        numericHours < 0 ||
        numericHours > 24
      ) {
        alert(
          "Please enter valid usage hours between 0 and 24."
        );
        return;
      }


      if (!Number.isFinite(numericTemperature)) {
        alert("Please enter a valid temperature.");
        return;
      }


      if (
        !Number.isFinite(numericPlants) ||
        numericPlants < 0
      ) {
        alert(
          "Please enter a valid number of plants."
        );
        return;
      }


      try {

        await onSave({
          location: "Home",

          type: "Home",

          mode: type,

          appliance: type,

          temperature: numericTemperature,

          hours: numericHours,

          plants: numericPlants,

          value: numericHours,
          date: activityDate,
          user_id: user.id,
        });

        setValue("");

        onClose();

      } catch (error) {

        console.error(
          "Home activity error:",
          error
        );

        alert(
          error.message ||
          "Failed to save home activity."
        );
      }

      return;
    }


    // ===================================================
    // CITY
    // ===================================================

    const numericValue = Number(value);


    if (
      !Number.isFinite(numericValue) ||
      numericValue <= 0
    ) {
      alert("Please enter a valid value.");
      return;
    }


    try {

      await onSave({

        location: "City",

        type,

        mode,

        value: numericValue,
        date: activityDate,
        user_id: user.id,

      });

      setValue("");

      onClose();

    } catch (error) {

      console.error(
        "City activity error:",
        error
      );

      alert(
        error.message ||
        "Failed to save city activity."
      );
    }
  };


  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">


        {/* HEADER */}

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold text-white">
            Add Activity
          </h2>

          <button
            onClick={onClose}
            className="text-white hover:text-green-400"
          >
            <X size={28} />
          </button>

        </div>


        {/* LOGGED IN USER */}

        <div className="mb-5 rounded-xl bg-green-500/10 border border-green-500/20 px-4 py-3">

          <p className="text-sm text-slate-400">
            Logged in as
          </p>

          <p className="text-green-400 font-semibold">
            {user?.name || user?.email}
          </p>

        </div>


        {/* HOME / CITY */}

        <div className="mb-6">

          <label className="text-slate-300">
            Activity Area
          </label>


          <div className="grid grid-cols-2 gap-3 mt-2">

            <button
              type="button"
              onClick={() => setLocation("Home")}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl font-semibold ${
                location === "Home"
                  ? "bg-green-500 text-white"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              <Home size={20} />
              Home
            </button>


            <button
              type="button"
              onClick={() => setLocation("City")}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl font-semibold ${
                location === "City"
                  ? "bg-blue-500 text-white"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              <Building2 size={20} />
              City
            </button>

          </div>

        </div>


        {/* =================================================
            HOME
        ================================================= */}

        {location === "Home" && (

          <div className="space-y-5">

            <div>

              <label className="text-slate-300">
                Home Appliance
              </label>

              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value)
                }
                className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
              >

                {homeAppliances.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}

              </select>

            </div>


            {/* AC TEMPERATURE */}

            {type === "AC" && (

              <div>

                <label className="text-slate-300">
                  AC Temperature (°C)
                </label>

                <input
                  type="number"
                  min="16"
                  max="35"
                  value={temperature}
                  onChange={(e) =>
                    setTemperature(e.target.value)
                  }
                  className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
                />

              </div>

            )}


            {/* HOURS */}

            <div>

              <label className="text-slate-300">
                Usage (hours/day)
              </label>

              <input
                type="number"
                min="0"
                max="24"
                step="0.1"
                value={hours}
                onChange={(e) =>
                  setHours(e.target.value)
                }
                className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
              />

            </div>


            {/* PLANTS */}

            <div>

              <label className="text-slate-300">
                Average Plants in Your Home 🌱
              </label>

              <input
                type="number"
                min="0"
                step="1"
                value={plants}
                onChange={(e) =>
                  setPlants(e.target.value)
                }
                className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
              />

            </div>

          </div>
        )}


        {/* =================================================
            CITY
        ================================================= */}

        {location === "City" && (

          <div className="space-y-5">

            <div>

              <label className="text-slate-300">
                Activity
              </label>

              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value)
                }
                className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
              >

                {Object.keys(cityTypes).map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}

              </select>

            </div>


            <div>

              <label className="text-slate-300">
                Category
              </label>

              <select
                value={mode}
                onChange={(e) =>
                  setMode(e.target.value)
                }
                className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
              >

                {(cityTypes[type] || []).map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}

              </select>

            </div>


            {/* FUEL */}

            {type === "Travel" &&
              mode === "Car" && (

                <div>

                  <label className="text-slate-300">
                    Fuel Type
                  </label>

                  <select
                    className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
                    onChange={(e) =>
                      setMode(
                        `Car-${e.target.value}`
                      )
                    }
                  >

                    <option value="Petrol">
                      Petrol
                    </option>

                    <option value="Diesel">
                      Diesel
                    </option>

                    <option value="CNG">
                      CNG
                    </option>

                    <option value="Electric">
                      Electric
                    </option>

                  </select>

                </div>
              )}


            <div>

              <label className="text-slate-300">
                Value / Units
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter value"
                value={value}
                onChange={(e) =>
                  setValue(e.target.value)
                }
                className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
              />

            </div>

          </div>
        )}
{/* =================================================
    ACTIVITY DATE
================================================= */}

<div className="mt-5">

  <label className="text-slate-300">
    📅 Activity Date
  </label>

  <input
    type="date"
    value={activityDate}
    max={new Date().toISOString().split("T")[0]}
    onChange={(e) => setActivityDate(e.target.value)}
    className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl border border-slate-700 focus:border-green-500 outline-none"
  />

  <p className="text-slate-500 text-sm mt-2">
    Select the date when this activity occurred.
  </p>

</div>

        {/* SAVE */}

        <button
          onClick={handleSubmit}
          className="w-full mt-6 bg-green-500 hover:bg-green-600 py-3 rounded-xl text-white font-semibold"
        >
          Calculate & Save Activity
        </button>

      </div>

    </div>
  );
}