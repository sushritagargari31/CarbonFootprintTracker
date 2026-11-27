import { useEffect, useState } from "react";

import {
  Activity,
  Brain,
  Building2,
  Home as HomeIcon,
  Leaf,
  LogOut,
  Sparkles,
  Target,
  User,
  Zap,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

import { useAuth } from "../context/AuthContext";
import { useCarbon } from "../context/CarbonContext";

import AddActivityModal from "../components/AddActivityModal";
import RecentActivities from "../components/RecentActivities";
import ProfileModal from "../components/ProfileModal";


// ======================================================
// SAFE NUMBER
// ======================================================

function safeNumber(value, fallback = 0) {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}


// ======================================================
// SAFE CARBON FORMAT
// ======================================================

function formatCarbon(value) {
  return safeNumber(value).toFixed(3);
}


// ======================================================
// SAFE INTEGER
// ======================================================

function formatInteger(value) {
  return Math.round(
    safeNumber(value)
  );
}


// ======================================================
// DASHBOARD
// ======================================================

export default function Dashboard() {

  // ====================================================
  // AUTH
  // ====================================================

  const {
    user,
    logout,
    loading: authLoading,
  } = useAuth();


  // ====================================================
  // CARBON
  // ====================================================

  const {
    activities = [],
    summary: rawSummary = {},
    prediction,
    loading: carbonLoading,
    error: carbonError,
    addActivity,
    deleteActivity,
    loadActivities,
    loadPrediction,
  } = useCarbon();


  // ====================================================
  // MODALS
  // ====================================================

  const [
    showActivityModal,
    setShowActivityModal,
  ] = useState(false);


  const [
    showProfileModal,
    setShowProfileModal,
  ] = useState(false);

  // ====================================================
// CALENDAR DATE
// ====================================================

const [selectedDate, setSelectedDate] = useState(
  new Date().toISOString().split("T")[0]
);

  // ====================================================
  // SUMMARY
  // ====================================================

  const summary = {
    carbon: safeNumber(
      rawSummary?.carbon
    ),

    totalCarbon: safeNumber(
      rawSummary?.totalCarbon
    ),

    homeCarbon: safeNumber(
      rawSummary?.homeCarbon
    ),

    cityCarbon: safeNumber(
      rawSummary?.cityCarbon
    ),

    plantAbsorption: safeNumber(
      rawSummary?.plantAbsorption
    ),

    plantCount: safeNumber(
      rawSummary?.plantCount
    ),

    ecoScore: Math.max(
      0,
      Math.min(
        100,
        safeNumber(
          rawSummary?.ecoScore,
          100
        )
      )
    ),

    goal: safeNumber(
      rawSummary?.goal,
      3
    ),
  };
// ======================================================
// SELECTED DATE ACTIVITIES
// ======================================================

const selectedActivities = activities.filter((activity) => {
  const activityDate =
    activity?.date ||
    activity?.created_at ||
    "";

  return String(activityDate).slice(0, 10) === selectedDate;
});

// ====================================================
// SELECTED DAY SUMMARY
// ====================================================

const selectedHomeCarbon = selectedActivities
  .filter((activity) => {
    const type = String(
      activity?.type ||
      activity?.location ||
      ""
    ).toLowerCase();

    return (
      type === "home" ||
      type === "house" ||
      activity?.location === "Home"
    );
  })
  .reduce(
    (sum, activity) =>
      sum + safeNumber(activity?.carbon),
    0
  );

const selectedCityCarbon = selectedActivities
  .filter((activity) => {
    const type = String(
      activity?.type ||
      activity?.location ||
      ""
    ).toLowerCase();

    return !(
      type === "home" ||
      type === "house" ||
      activity?.location === "Home"
    );
  })
  .reduce(
    (sum, activity) =>
      sum + safeNumber(activity?.carbon),
    0
  );

const selectedPlantCount = selectedActivities.reduce(
  (max, activity) =>
    Math.max(
      max,
      safeNumber(activity?.plants)
    ),
  0
);

const selectedPlantAbsorption =
  selectedPlantCount * 0.01;

const selectedGrossCarbon =
  selectedHomeCarbon +
  selectedCityCarbon;

const selectedNetCarbon = Math.max(
  0,
  selectedGrossCarbon -
    selectedPlantAbsorption
);


// ======================================================
// CHART DATA
// ======================================================

const chartActivities = Array.isArray(selectedActivities)
  ? selectedActivities
  : [];

// HOME vs CITY
const footprintData = [
  {
    name: "Home",
    value: safeNumber(summary.homeCarbon),
  },
  {
    name: "City",
    value: safeNumber(summary.cityCarbon),
  },
].filter((item) => item.value > 0);


// CARBON BY ACTIVITY
const activityCarbonData = chartActivities.map(
  (activity, index) => ({
    name:
      activity?.activity ||
      activity?.activity_type ||
      activity?.name ||
      activity?.appliance ||
      `Activity ${index + 1}`,

    carbon: safeNumber(
      activity?.carbon ??
      activity?.emission ??
      activity?.carbon_emission ??
      activity?.co2 ??
      0
    ),
  })
);


// ACTIVITY TREND
const carbonTrendData = chartActivities.map(
  (activity, index) => ({
    name: `#${index + 1}`,

    carbon: safeNumber(
      activity?.carbon ??
      activity?.emission ??
      activity?.carbon_emission ??
      activity?.co2 ??
      0
    ),
  })
);

  // ====================================================
  // LOAD DATA
  // ====================================================

  useEffect(() => {

    if (!user) {
      return;
    }


    if (
      typeof loadActivities ===
      "function"
    ) {

      loadActivities();

    }


    if (
      typeof loadPrediction ===
      "function"
    ) {

      loadPrediction();

    }

  }, [
    user,
  ]);


  // ====================================================
  // SAVE ACTIVITY
  // ====================================================

  const handleSaveActivity =
    async (activity) => {

      if (!user) {

        alert(
          "Please login before adding an activity."
        );

        return;

      }


      try {

        if (
          typeof addActivity !==
          "function"
        ) {

          throw new Error(
            "Carbon activity service is unavailable."
          );

        }


        await addActivity(activity);


        // Refresh from backend

        if (
          typeof loadActivities ===
          "function"
        ) {

          await loadActivities();

        }


        setShowActivityModal(
          false
        );

      } catch (error) {

        console.error(
          "Activity save failed:",
          error
        );


        alert(
          error?.message ||
          "Unable to save activity."
        );

      }

    };


  // ====================================================
  // DELETE
  // ====================================================

  const handleDeleteActivity =
    async (id) => {

      if (
        typeof deleteActivity !==
        "function"
      ) {

        return;

      }


      try {

        await deleteActivity(id);

      } catch (error) {

        console.error(
          "Delete failed:",
          error
        );

        alert(
          error?.message ||
          "Unable to delete activity."
        );

      }

    };


  // ====================================================
  // LOGOUT
  // ====================================================

  const handleLogout = () => {

    if (
      window.confirm(
        "Are you sure you want to logout?"
      )
    ) {

      logout();

    }

  };


  // ====================================================
  // LOADING
  // ====================================================

  if (authLoading) {

    return (

      <div className="min-h-screen bg-[#020617] flex items-center justify-center">

        <div className="text-center">

          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />

          <p className="text-slate-400">
            Loading EcoAI...
          </p>

        </div>

      </div>

    );

  }


  // ====================================================
  // NOT LOGGED IN
  // ====================================================

  if (!user) {

    return (

      <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6">

        <div className="text-center">

          <div className="w-16 h-16 rounded-2xl bg-green-500 flex items-center justify-center mx-auto mb-5">

            <Leaf
              size={34}
              className="text-white"
            />

          </div>


          <h1 className="text-3xl font-bold text-white mb-3">
            Please Login
          </h1>


          <p className="text-slate-400 mb-6">
            Login to access your personal EcoAI dashboard.
          </p>


          <button
            onClick={() =>
              window.location.href =
                "/login"
            }
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl"
          >
            Go to Login
          </button>

        </div>

      </div>

    );

  }


  // ====================================================
  // PREDICTION TEXT
  // ====================================================

  const predictionValue =
    safeNumber(
      prediction?.prediction ??
      prediction?.predicted_carbon ??
      prediction?.tomorrow_carbon ??
      prediction?.estimated_carbon ??
      0
    );


  const predictionMessage =
    prediction?.recommendation ??
    prediction?.message ??
    prediction?.advice ??
    (
      activities.length === 0
        ? "Start logging your Home and City activities to generate a personalized prediction."
        : "EcoAI is analyzing your activity history."
    );


  // ====================================================
  // ECO SCORE MESSAGE
  // ====================================================

  let ecoMessage =
    "Keep improving your daily habits.";

  if (summary.ecoScore >= 90) {

    ecoMessage =
      "Excellent! You are an Eco Champion.";

  } else if (
    summary.ecoScore >= 75
  ) {

    ecoMessage =
      "Great work! You are building strong green habits.";

  } else if (
    summary.ecoScore >= 60
  ) {

    ecoMessage =
      "Good progress. A few daily changes can make a big difference.";

  } else {

    ecoMessage =
      "Your footprint can be reduced. EcoAI has recommendations for you.";

  }


  // ====================================================
  // RENDER
  // ====================================================

  return (

    <div className="min-h-screen bg-[#020617] text-white">


      {/* ==================================================
          HEADER
      ================================================== */}

      <header className="sticky top-0 z-40 bg-[#0f172a]/95 backdrop-blur border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between gap-4">


            {/* LOGO */}

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">

                <Leaf
                  size={28}
                  className="text-white"
                />

              </div>


              <div>

                <h1 className="text-xl font-bold text-white">
                  EcoAI
                </h1>

                <p className="text-xs text-green-400">
                  AI Powered Carbon Tracker
                </p>

              </div>

            </div>


            {/* NAVIGATION */}

            <nav className="hidden md:flex items-center gap-2">

              <a
                href="/"
                className="px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Home
              </a>


              <a
                href="/dashboard"
                className="px-4 py-2 rounded-xl bg-green-500/10 text-green-400 font-semibold"
              >
                Dashboard
              </a>


              <button
                onClick={() =>
                  setShowProfileModal(true)
                }
                className="px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Profile
              </button>

            </nav>


            {/* USER */}

            <div className="flex items-center gap-3">

              <div className="hidden sm:flex items-center gap-2 text-slate-300">

                <User
                  size={18}
                  className="text-green-400"
                />

                <span>
                  Hi,{" "}
                  <strong className="text-white">
                    {user?.name ||
                      user?.username ||
                      user?.email ||
                      "User"}
                  </strong>
                </span>

              </div>


              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
              >

                <LogOut size={18} />

                <span className="hidden sm:inline">
                  Logout
                </span>

              </button>

            </div>

          </div>

        </div>

      </header>


      {/* ==================================================
          MAIN
      ================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* =================================================
            WELCOME
        ================================================= */}

        <section className="mb-8">

          <h2 className="text-4xl md:text-5xl font-bold text-white">

            Welcome back,{" "}

            <span className="text-green-400">

              {user?.name ||
                user?.username ||
                "Eco User"}

            </span>{" "}

            🌱

          </h2>


          <p className="text-slate-400 mt-3 text-lg">

            Track your Home and City carbon footprint
            and build better daily habits.

          </p>

        </section>
      {/* =================================================
    CARBON CALENDAR
================================================= */}

<section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

    <div>
      <h3 className="text-xl font-bold text-white">
        📅 Carbon Calendar
      </h3>

      <p className="text-slate-400 mt-1">
        Select a date to view your carbon footprint.
      </p>
    </div>

    <input
      type="date"
      value={selectedDate}
      max={new Date().toISOString().split("T")[0]}
      onChange={(e) =>
        setSelectedDate(e.target.value)
      }
      className="bg-slate-800 text-white px-4 py-3 rounded-xl border border-slate-700 focus:border-green-500 focus:outline-none"
    />

  </div>

  <div className="mt-5 flex flex-wrap gap-3">

    <div className="px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20">
      <span className="text-slate-400 text-sm">
        Selected Date
      </span>

      <p className="text-green-400 font-semibold">
        {new Date(
          `${selectedDate}T00:00:00`
        ).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
    </div>

    <div className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
      <span className="text-slate-400 text-sm">
        Activities
      </span>

      <p className="text-blue-400 font-semibold">
        {selectedActivities.length}
      </p>
    </div>

  </div>

</section>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">


          {/* OVERALL */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center">

                <Leaf
                  size={22}
                  className="text-green-400"
                />

              </div>


              <span className="text-slate-400">
                Overall Carbon
              </span>

            </div>


            <div className="text-2xl font-bold text-white">

              {formatCarbon(
                selectedNetCarbon
              )}

              <span className="text-sm text-slate-400 ml-2">
                kg CO₂e
              </span>

            </div>

          </div>


          {/* HOME */}

          <div className="bg-slate-900 border border-green-500/30 rounded-2xl p-5">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center">

                <HomeIcon
                  size={22}
                  className="text-green-400"
                />

              </div>


              <span className="text-slate-400">
                Home Footprint
              </span>

            </div>


            <div className="text-2xl font-bold text-white">

              {formatCarbon(
                selectedHomeCarbon
              )}

              <span className="text-sm text-slate-400 ml-2">
                kg
              </span>

            </div>

          </div>


          {/* CITY */}

          <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-5">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center">

                <Building2
                  size={22}
                  className="text-blue-400"
                />

              </div>


              <span className="text-slate-400">
                City Footprint
              </span>

            </div>


            <div className="text-2xl font-bold text-white">

              {formatCarbon(
                selectedCityCarbon
              )}

              <span className="text-sm text-slate-400 ml-2">
                kg
              </span>

            </div>

          </div>


          {/* ECO SCORE */}

          <div className="bg-slate-900 border border-yellow-500/30 rounded-2xl p-5">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 rounded-xl bg-yellow-500/10 flex items-center justify-center">

                <Sparkles
                  size={22}
                  className="text-yellow-400"
                />

              </div>


              <span className="text-slate-400">
                Eco Score
              </span>

            </div>


            <div className="text-2xl font-bold text-green-400">

              {formatInteger(
                summary.ecoScore
              )}

              <span className="text-sm text-slate-400">
                /100
              </span>

            </div>

          </div>

        </section>


        {/* =================================================
            HOME / CITY
        ================================================= */}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">


          {/* HOME */}

          <div className="bg-slate-900 border border-green-500/30 rounded-2xl p-6">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">

                <HomeIcon
                  size={25}
                  className="text-green-400"
                />

              </div>


              <div className="flex-1">

                <h3 className="text-xl font-bold">
                  Home Footprint
                </h3>

                <p className="text-green-400 text-sm mt-1">
                  Appliances + plants
                </p>

              </div>

            </div>


            <p className="text-slate-400 mt-5 leading-7">

              Track AC temperature, refrigerator,
              oven, washing machine, fan, TV,
              geyser and other household appliances.

            </p>


            <button
              onClick={() =>
                setShowActivityModal(true)
              }
              className="mt-5 text-green-400 font-semibold hover:text-green-300 transition"
            >
              + Add Home Activity →
            </button>

          </div>


          {/* CITY */}

          <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-6">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">

                <Building2
                  size={25}
                  className="text-blue-400"
                />

              </div>


              <div className="flex-1">

                <h3 className="text-xl font-bold">
                  City Footprint
                </h3>

                <p className="text-blue-400 text-sm mt-1">
                  Travel + food + lifestyle
                </p>

              </div>

            </div>


            <p className="text-slate-400 mt-5 leading-7">

              Track transportation, fuel type,
              food consumption, electricity,
              water, waste and other city activities.

            </p>


            <button
              onClick={() =>
                setShowActivityModal(true)
              }
              className="mt-5 text-blue-400 font-semibold hover:text-blue-300 transition"
            >
              + Add City Activity →
            </button>

          </div>

        </section>


        {/* =================================================
            PLANT ABSORPTION
        ================================================= */}

        <section className="bg-slate-900 border border-green-500/30 rounded-2xl p-6 mb-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <div className="flex items-center gap-3">

                <span className="text-2xl">
                  🌱
                </span>

                <h3 className="text-xl font-bold">
                  Plant Carbon Absorption
                </h3>

              </div>


              <p className="text-slate-400 mt-2">

                Estimated CO₂ absorption from
                the plants recorded in your Home activities.

              </p>

            </div>


            <div className="text-left md:text-right">

              <div className="text-2xl font-bold text-green-400">

                {formatCarbon(
                  selectedPlantAbsorption
                )}

                <span className="text-sm text-slate-400 ml-2">
                  kg CO₂e
                </span>

              </div>


              <p className="text-sm text-slate-500">

                {formatInteger(
                  selectedPlantCount
                )}{" "}
                plants recorded

              </p>

            </div>

          </div>

        </section>

{/* =================================================
    CARBON ANALYTICS
================================================= */}

<section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

  {/* HOME VS CITY PIE CHART */}
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

    <h3 className="text-xl font-bold text-white">
      Carbon Distribution
    </h3>

    <p className="text-slate-400 mt-1">
      Home vs City carbon footprint
    </p>

    <div className="w-full h-[320px] mt-4">

      {footprintData.length > 0 ? (

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={footprintData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              label={({ name, value }) =>
                `${name}: ${value.toFixed(3)} kg`
              }
            >

              {footprintData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    index === 0
                      ? "#00e676"
                      : "#2196f3"
                  }
                />
              ))}

            </Pie>

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(3)} kg CO₂e`,
                "Carbon",
              ]}
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "10px",
                color: "#ffffff",
              }}
            />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      ) : (

        <div className="h-full flex items-center justify-center text-slate-500">
          Add Home or City activities to see the chart.
        </div>

      )}

    </div>

  </div>


  {/* CARBON BY ACTIVITY BAR CHART */}
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

    <h3 className="text-xl font-bold text-white">
      Carbon by Activity
    </h3>

    <p className="text-slate-400 mt-1">
      Compare your carbon emissions
    </p>

    <div className="w-full h-[320px] mt-4">

      {activityCarbonData.length > 0 ? (

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={activityCarbonData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
            />

            <XAxis
              dataKey="name"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(3)} kg CO₂e`,
                "Carbon",
              ]}
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "10px",
                color: "#ffffff",
              }}
            />

            <Bar
              dataKey="carbon"
              fill="#00e676"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      ) : (

        <div className="h-full flex items-center justify-center text-slate-500">
          Add activities to see the chart.
        </div>

      )}

    </div>

  </div>

</section>


{/* =================================================
    CARBON TREND
================================================= */}

<section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

  <h3 className="text-xl font-bold text-white">
    Carbon Activity Trend
  </h3>

  <p className="text-slate-400 mt-1">
    Carbon emissions across your logged activities
  </p>

  <div className="w-full h-[350px] mt-5">

    {carbonTrendData.length > 0 ? (

      <ResponsiveContainer width="100%" height="100%">

        <LineChart data={carbonTrendData}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="name"
            stroke="#94a3b8"
          />

          <YAxis
            stroke="#94a3b8"
          />

          <Tooltip
            formatter={(value) => [
              `${Number(value).toFixed(3)} kg CO₂e`,
              "Carbon",
            ]}
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "10px",
              color: "#ffffff",
            }}
          />

          <Line
            type="monotone"
            dataKey="carbon"
            stroke="#00e676"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />

        </LineChart>

      </ResponsiveContainer>

    ) : (

      <div className="h-full flex items-center justify-center text-slate-500">
        Add activities to generate your carbon trend.
      </div>

    )}

  </div>

</section>
        {/* =================================================
            AI PREDICTION
        ================================================= */}

        <section className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 mb-8">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">

              <Brain
                size={26}
                className="text-purple-400"
              />

            </div>


            <div className="flex-1">

              <h3 className="text-xl font-bold">
                AI Prediction
              </h3>


              <p className="text-slate-400 mt-1">
                Tomorrow's Estimated Carbon Footprint
              </p>


              {carbonLoading ? (

                <p className="text-slate-500 mt-5">
                  Loading...
                </p>

              ) : activities.length === 0 ? (

                <p className="text-slate-400 mt-5">
                  Start logging activities to
                  generate your AI prediction.
                </p>

              ) : (

                <div className="mt-5">

                  <div className="text-3xl font-bold text-purple-400">

                    {formatCarbon(
                      predictionValue
                    )}

                    <span className="text-sm text-slate-400 ml-2">
                      kg CO₂e
                    </span>

                  </div>


                  <p className="text-slate-400 mt-3">
                    {predictionMessage}
                  </p>

                </div>

              )}

            </div>

          </div>

        </section>


        {/* =================================================
            ECOAI DAILY INSIGHT
        ================================================= */}

        <section className="bg-slate-900 border border-green-500/30 rounded-2xl p-6 mb-8">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">

              <Zap
                size={25}
                className="text-green-400"
              />

            </div>


            <div>

              <h3 className="text-xl font-bold">
                EcoAI Daily Insight
              </h3>


              <p className="text-slate-400 mt-2">
                {ecoMessage}
              </p>

            </div>

          </div>

        </section>


        {/* =================================================
            QUICK STATS
        ================================================= */}

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">


          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

            <div className="flex items-center gap-3">

              <Activity
                className="text-green-400"
                size={22}
              />

              <span className="text-slate-400">
                Total Activities
              </span>

            </div>


            <p className="text-3xl font-bold mt-3">
              {activities.length}
            </p>

          </div>


          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

            <div className="flex items-center gap-3">

              <Target
                className="text-blue-400"
                size={22}
              />

              <span className="text-slate-400">
                Daily Goal
              </span>

            </div>


            <p className="text-3xl font-bold mt-3">

              {formatCarbon(
                summary.goal
              )}

              <span className="text-sm text-slate-400 ml-2">
                kg
              </span>

            </p>

          </div>


          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

            <div className="flex items-center gap-3">

              <Leaf
                className="text-green-400"
                size={22}
              />

              <span className="text-slate-400">
                Net Footprint
              </span>

            </div>


            <p className="text-3xl font-bold mt-3">

              {formatCarbon(
                summary.carbon
              )}

              <span className="text-sm text-slate-400 ml-2">
                kg
              </span>

            </p>

          </div>

        </section>


        {/* =================================================
            RECENT ACTIVITIES
        ================================================= */}

        <section className="mb-8">

          <RecentActivities
            activities={
              Array.isArray(activities)
                ? activities
                : []
            }
            onDelete={
              handleDeleteActivity
            }
          />

        </section>


        {/* =================================================
            BACKEND ERROR
        ================================================= */}

        {carbonError && (

          <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4">

            <p className="text-red-400">

              {String(carbonError)}

            </p>

          </div>

        )}

      </main>


      {/* ==================================================
          ADD ACTIVITY MODAL
      ================================================== */}

      <AddActivityModal
        open={showActivityModal}
        onClose={() =>
          setShowActivityModal(false)
        }
        onSave={handleSaveActivity}
        user={user}
      />


      {/* ==================================================
          PROFILE MODAL
      ================================================== */}

      <ProfileModal
        open={showProfileModal}
        onClose={() =>
          setShowProfileModal(false)
        }
      />

    </div>

  );

}