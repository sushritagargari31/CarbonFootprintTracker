import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  calculateCarbon,
  getActivities,
  deleteActivityApi,
  getPrediction,
} from "../services/api";

import { useAuth } from "./AuthContext";


// =====================================================
// CONTEXT
// =====================================================

const CarbonContext = createContext(null);


// =====================================================
// NUMBER HELPER
// =====================================================

function num(value, fallback = 0) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return fallback;
  }

  const n = Number(value);

  return Number.isFinite(n)
    ? n
    : fallback;
}


// =====================================================
// USER KEY
// =====================================================

function getUserKey(user) {
  return (
    user?.email ||
    user?.id ||
    user?.username ||
    "default"
  );
}


// =====================================================
// PLANT STORAGE KEY
// =====================================================

function getPlantStorageKey(user) {
  return `ecoai_plants_${getUserKey(user)}`;
}


// =====================================================
// GET SAVED PLANTS
// =====================================================

function getSavedPlants(user) {
  try {
    return num(
      localStorage.getItem(
        getPlantStorageKey(user)
      ),
      0
    );
  } catch {
    return 0;
  }
}


// =====================================================
// SAVE PLANTS
// =====================================================

function savePlants(user, plants) {
  try {
    localStorage.setItem(
      getPlantStorageKey(user),
      String(num(plants))
    );
  } catch {
    // Ignore localStorage problems
  }
}


// =====================================================
// CHECK HOME ACTIVITY
// =====================================================

function isHomeActivity(activity) {

  const type = String(
    activity?.type ??
    activity?.activity_type ??
    activity?.location ??
    ""
  )
    .trim()
    .toLowerCase();


  const mode = String(
    activity?.mode ??
    activity?.appliance ??
    activity?.category ??
    ""
  )
    .trim()
    .toLowerCase();


  return (
    type === "home" ||
    type === "house" ||
    type === "appliance" ||
    type === "home appliance" ||
    mode === "ac" ||
    mode === "refrigerator" ||
    mode === "oven" ||
    mode === "washing machine" ||
    mode === "washingmachine" ||
    mode === "fan" ||
    mode === "tv" ||
    mode === "geyser" ||
    mode === "air conditioner"
  );
}


// =====================================================
// NORMALIZE ACTIVITY
// =====================================================

function normalizeActivity(
  rawActivity,
  fallbackPlants = 0
) {

  if (
    !rawActivity ||
    typeof rawActivity !== "object"
  ) {
    return {};
  }


  // ---------------------------------------------------
  // TYPE
  // ---------------------------------------------------

  const type =
    rawActivity.type ??
    rawActivity.activity_type ??
    rawActivity.location ??
    "";


  // ---------------------------------------------------
  // MODE
  // ---------------------------------------------------

  const mode =
    rawActivity.mode ??
    rawActivity.appliance ??
    rawActivity.category ??
    "";


  // ---------------------------------------------------
  // HOURS
  //
  // Important:
  // Older backend records may store hours in `value`.
  // ---------------------------------------------------

  const hours = num(
    rawActivity.hours ??
    rawActivity.usage_hours ??
    rawActivity.hours_per_day ??
    rawActivity.hoursPerDay ??
    rawActivity.usage ??
    rawActivity.duration ??
    rawActivity.value ??
    0
  );


  // ---------------------------------------------------
  // VALUE
  // ---------------------------------------------------

  const value = num(
    rawActivity.value ??
    rawActivity.hours ??
    rawActivity.usage_hours ??
    0
  );


  // ---------------------------------------------------
  // CARBON
  // ---------------------------------------------------

  const carbon = num(
    rawActivity.carbon ??
    rawActivity.carbon_emission ??
    rawActivity.carbonEmission ??
    rawActivity.emission ??
    rawActivity.co2 ??
    rawActivity.co2e ??
    rawActivity.carbon_kg ??
    0
  );


  // ---------------------------------------------------
  // PLANTS FROM BACKEND
  // ---------------------------------------------------

  const backendPlants = num(
    rawActivity.plants ??
    rawActivity.plant_count ??
    rawActivity.plantCount ??
    rawActivity.plants_count ??
    rawActivity.average_plants ??
    rawActivity.averagePlants ??
    rawActivity.number_of_plants ??
    rawActivity.numberOfPlants ??
    0
  );


  // ---------------------------------------------------
  // IMPORTANT FIX
  //
  // If backend doesn't send plants for a Home
  // activity, use the saved household plant count.
  // ---------------------------------------------------

  const plants =
    backendPlants > 0
      ? backendPlants
      : (
          isHomeActivity(rawActivity)
            ? num(fallbackPlants, 0)
            : 0
        );


  // ---------------------------------------------------
  // TEMPERATURE
  // ---------------------------------------------------

  const temperature =
    rawActivity.temperature ??
    rawActivity.ac_temperature ??
    rawActivity.acTemperature ??
    null;


  // ---------------------------------------------------
  // RECOMMENDATION
  // ---------------------------------------------------

  const recommendation =
    rawActivity.recommendation ??
    rawActivity.recommendations ??
    rawActivity.ai_recommendation ??
    "";


  // ---------------------------------------------------
  // RETURN NORMALIZED OBJECT
  // ---------------------------------------------------

  return {

    ...rawActivity,

    id:
      rawActivity.id ??
      rawActivity._id ??
      Date.now(),

    type,

    mode,

    value,

    hours,

    carbon,

    plants,

    temperature:
      temperature === null
        ? null
        : num(temperature),

    recommendation,

    date:
      rawActivity.date ??
      rawActivity.created_at ??
      null,
    created_at:
      rawActivity.created_at ??
      rawActivity.date ??
      null,

  };
}


// =====================================================
// CALCULATE SUMMARY
// =====================================================

function calculateSummary(
  activityList,
  user,
  explicitPlants = null
) {

  const activities =
    Array.isArray(activityList)
      ? activityList
      : [];


  let homeCarbon = 0;

  let cityCarbon = 0;


  let homeActivityCount = 0;

  let cityActivityCount = 0;


  // ---------------------------------------------------
  // PLANT COUNT
  // ---------------------------------------------------

  let plantCount =
    explicitPlants !== null
      ? num(explicitPlants)
      : getSavedPlants(user);


  // ---------------------------------------------------
  // READ ACTIVITIES
  // ---------------------------------------------------

  activities.forEach(
    (activity) => {

      const carbon =
        num(activity.carbon);


      const type =
        String(
          activity.type || ""
        )
          .trim()
          .toLowerCase();


      // ------------------------------------------------
      // PLANTS
      // ------------------------------------------------

      const activityPlants =
        num(activity.plants);


      if (
        activityPlants > plantCount
      ) {
        plantCount =
          activityPlants;
      }


      // ------------------------------------------------
      // HOME
      // ------------------------------------------------

      if (
        isHomeActivity(activity)
      ) {

        homeCarbon += carbon;

        homeActivityCount++;

      }


      // ------------------------------------------------
      // CITY
      // ------------------------------------------------

      else {

        cityCarbon += carbon;

        cityActivityCount++;

      }

    }
  );


  // ===================================================
  // PLANT ABSORPTION
  // ===================================================

  const PLANT_ABSORPTION_PER_DAY =
    0.01;


  const plantAbsorption =
    plantCount *
    PLANT_ABSORPTION_PER_DAY;


  // ===================================================
  // TOTAL
  // ===================================================

  const grossCarbon =
    homeCarbon +
    cityCarbon;


  const netCarbon =
    Math.max(
      0,
      grossCarbon -
      plantAbsorption
    );


  // ===================================================
  // ECO SCORE
  // ===================================================

  let ecoScore = 100;


  if (netCarbon <= 2) {

    ecoScore = 100;

  } else if (netCarbon <= 4) {

    ecoScore = 90;

  } else if (netCarbon <= 6) {

    ecoScore = 80;

  } else if (netCarbon <= 8) {

    ecoScore = 70;

  } else if (netCarbon <= 10) {

    ecoScore = 60;

  } else {

    ecoScore =
      Math.max(
        20,
        Math.round(
          60 -
          (netCarbon - 10) * 2
        )
      );

  }


  // ===================================================
  // RECOMMENDATION
  // ===================================================

  let recommendation;


  if (grossCarbon === 0) {

    recommendation =
      "Start logging your Home and City activities so EcoAI can analyze your carbon footprint.";

  } else if (netCarbon <= 3) {

    recommendation =
      "Excellent work! 🌱 Your estimated footprint is low. Continue using efficient appliances, sustainable transportation and maintaining your plants.";

  } else if (netCarbon <= 6) {

    recommendation =
      "Good progress! 🌿 Try reducing unnecessary appliance usage, choosing public transportation and reducing high-carbon food choices.";

  } else if (netCarbon <= 10) {

    recommendation =
      "Your footprint is moderate. ⚠️ Increase AC temperature when comfortable, reduce unnecessary appliance usage and choose lower-carbon transportation.";

  } else {

    recommendation =
      "Your footprint is high. 🚨 EcoAI strongly recommends reducing appliance usage, optimizing AC temperature, using public transportation and reducing high-emission food choices.";

  }


  // ===================================================
  // RETURN
  // ===================================================

  return {

    carbon:
      Number(netCarbon.toFixed(3)),

    totalCarbon:
      Number(grossCarbon.toFixed(3)),

    grossCarbon:
      Number(grossCarbon.toFixed(3)),

    homeCarbon:
      Number(homeCarbon.toFixed(3)),

    cityCarbon:
      Number(cityCarbon.toFixed(3)),

    plantCount,

    plantAbsorption:
      Number(
        plantAbsorption.toFixed(3)
      ),

    homeActivityCount,

    cityActivityCount,

    ecoScore,

    goal: 3,

    recommendation,

  };
}


// =====================================================
// PROVIDER
// =====================================================

export function CarbonProvider({
  children,
}) {

  // ---------------------------------------------------
  // AUTH
  // ---------------------------------------------------

  const auth = useAuth();

  const user =
    auth?.user ??
    auth?.currentUser ??
    null;


  const isLoggedIn =
    Boolean(user);


  // ---------------------------------------------------
  // STATE
  // ---------------------------------------------------

  const [
    activities,
    setActivities,
  ] = useState([]);


  const [
    plantCount,
    setPlantCount,
  ] = useState(
    () => getSavedPlants(user)
  );


  const [
    summary,
    setSummary,
  ] = useState(
    () =>
      calculateSummary(
        [],
        user,
        getSavedPlants(user)
      )
  );


  const [
    prediction,
    setPrediction,
  ] = useState(null);


  const [
    loading,
    setLoading,
  ] = useState(false);


  const [
    error,
    setError,
  ] = useState(null);


  // ===================================================
  // LOAD ACTIVITIES
  // ===================================================

  async function loadActivities() {

    if (!isLoggedIn) {

      setActivities([]);

      setSummary(
        calculateSummary(
          [],
          user,
          0
        )
      );

      return;

    }


    try {

      setLoading(true);

      setError(null);


      // ------------------------------------------------
      // GET SAVED PLANTS FIRST
      // ------------------------------------------------

      const savedPlants =
        getSavedPlants(user);


      setPlantCount(
        savedPlants
      );


      // ------------------------------------------------
      // GET ACTIVITIES
      // ------------------------------------------------

      const response =
        await getActivities();


      let activityList = [];


      if (
        Array.isArray(response)
      ) {

        activityList =
          response;

      } else if (
        response &&
        Array.isArray(
          response.activities
        )
      ) {

        activityList =
          response.activities;

      }


      // ------------------------------------------------
      // NORMALIZE
      // ------------------------------------------------

      const normalized =
        activityList.map(
          (activity) =>
            normalizeActivity(
              activity,
              savedPlants
            )
        );


      // ------------------------------------------------
      // SAVE
      // ------------------------------------------------

      setActivities(
        normalized
      );


      // ------------------------------------------------
      // SUMMARY
      // ------------------------------------------------

      setSummary(
        calculateSummary(
          normalized,
          user,
          savedPlants
        )
      );


    } catch (err) {

      console.error(
        "Failed to load activities:",
        err
      );


      setError(
        err?.message ||
        "Failed to load activities"
      );

    } finally {

      setLoading(false);

    }

  }


  // ===================================================
  // PREDICTION
  // ===================================================

  async function loadPrediction() {

    if (!isLoggedIn) {

      setPrediction(null);

      return;

    }


    try {

      const result =
        await getPrediction();


      setPrediction(
        result ?? null
      );

    } catch (err) {

      console.error(
        "Prediction error:",
        err
      );

      setPrediction(null);

    }

  }


  // ===================================================
  // INITIAL LOAD
  // ===================================================

  useEffect(() => {

    if (!isLoggedIn) {

      setActivities([]);

      setPlantCount(0);

      setSummary(
        calculateSummary(
          [],
          user,
          0
        )
      );

      setPrediction(null);

      return;

    }


    const savedPlants =
      getSavedPlants(user);


    setPlantCount(
      savedPlants
    );


    loadActivities();

    loadPrediction();

  }, [
    isLoggedIn,
    user?.id,
    user?.email,
  ]);


  // ===================================================
  // ADD ACTIVITY
  // ===================================================

  async function addActivity(
    activity
  ) {

    if (!isLoggedIn) {

      throw new Error(
        "Please login before adding an activity."
      );

    }


    if (
      !activity ||
      typeof activity !== "object"
    ) {

      throw new Error(
        "Invalid activity data."
      );

    }


    try {

      setError(null);


      // ------------------------------------------------
      // GET PLANTS FROM NEW ACTIVITY
      // ------------------------------------------------

      const incomingPlants =
        num(
          activity.plants ??
          activity.plant_count ??
          activity.plantCount ??
          activity.plants_count ??
          activity.average_plants ??
          activity.averagePlants ??
          activity.number_of_plants ??
          activity.numberOfPlants ??
          0
        );


      // ------------------------------------------------
      // UPDATE PLANT COUNT
      // ------------------------------------------------

      let newPlantCount =
        plantCount;


      if (
        incomingPlants > 0
      ) {

        newPlantCount =
          incomingPlants;


        setPlantCount(
          newPlantCount
        );


        savePlants(
          user,
          newPlantCount
        );

      }


      // ------------------------------------------------
      // SEND ACTIVITY TO BACKEND
      // ------------------------------------------------

      const result =
        await calculateCarbon(
          activity
        );


      // ------------------------------------------------
      // GET BACKEND ACTIVITY
      // ------------------------------------------------

      const backendActivity =
        result?.activity &&
        typeof result.activity === "object"
          ? result.activity
          : {};


      // ------------------------------------------------
      // BUILD FINAL ACTIVITY
      // ------------------------------------------------

      const finalActivity = {

        ...activity,

        ...backendActivity,


        // ----------------------------------------------
        // KEEP HOURS
        // ----------------------------------------------

        hours:
          backendActivity.hours ??
          backendActivity.usage_hours ??
          backendActivity.hours_per_day ??
          activity.hours ??
          activity.usage_hours ??
          activity.hours_per_day ??
          activity.value ??
          0,


        // ----------------------------------------------
        // KEEP VALUE
        // ----------------------------------------------

        value:
          backendActivity.value ??
          activity.value ??
          activity.hours ??
          0,


        // ----------------------------------------------
        // KEEP PLANTS
        //
        // THIS IS THE IMPORTANT PART.
        //
        // If the user entered 15 plants, the activity
        // itself will now contain:
        //
        // plants: 15
        // ----------------------------------------------

        plants:
          backendActivity.plants ??
          backendActivity.plant_count ??
          backendActivity.plantCount ??
          backendActivity.plants_count ??
          backendActivity.average_plants ??
          backendActivity.averagePlants ??
          activity.plants ??
          activity.plant_count ??
          activity.plantCount ??
          activity.plants_count ??
          activity.average_plants ??
          activity.averagePlants ??
          activity.number_of_plants ??
          activity.numberOfPlants ??
          (
            isHomeActivity(activity)
              ? newPlantCount
              : 0
          ),


        // ----------------------------------------------
        // CARBON
        // ----------------------------------------------

        carbon:
          result?.carbon ??
          backendActivity.carbon ??
          backendActivity.carbon_emission ??
          backendActivity.carbonEmission ??
          activity.carbon ??
          0,

          date:
            backendActivity.date ??
            backendActivity.created_at ??
            activity.date ??
            null,
        // ----------------------------------------------
        // RECOMMENDATION
        // ----------------------------------------------

        recommendation:
          result?.recommendation ??
          backendActivity.recommendation ??
          activity.recommendation ??
          "",

      };


      // ------------------------------------------------
      // NORMALIZE AGAIN
      // ------------------------------------------------

      const normalized =
        normalizeActivity(
          finalActivity,
          newPlantCount
        );


      // ------------------------------------------------
      // ADD TO FRONT OF LIST
      // ------------------------------------------------

      const updatedActivities = [
        normalized,
        ...activities,
      ];


      setActivities(
        updatedActivities
      );


      // ------------------------------------------------
      // RECALCULATE SUMMARY
      // ------------------------------------------------

      setSummary(
        calculateSummary(
          updatedActivities,
          user,
          newPlantCount
        )
      );


      return result;


    } catch (err) {

      console.error(
        "Activity save error:",
        err
      );


      setError(
        err?.message ||
        "Failed to save activity"
      );


      throw err;

    }

  }


  // ===================================================
  // DELETE
  // ===================================================

  async function deleteActivity(id) {

    if (!isLoggedIn) {

      throw new Error(
        "Please login before deleting an activity."
      );

    }


    try {

      setError(null);


      await deleteActivityApi(id);


      const updated =
        activities.filter(
          (activity) =>
            String(activity.id) !==
            String(id)
        );


      // ------------------------------------------------
      // IMPORTANT:
      // Keep plant count even after deleting an
      // appliance activity.
      // ------------------------------------------------

      setActivities(
        updated
      );


      setSummary(
        calculateSummary(
          updated,
          user,
          plantCount
        )
      );


    } catch (err) {

      console.error(
        "Delete activity error:",
        err
      );


      setError(
        err?.message ||
        "Failed to delete activity"
      );


      throw err;

    }

  }


  // ===================================================
  // REFRESH
  // ===================================================

  async function refreshData() {

    if (!isLoggedIn) {
      return;
    }


    await loadActivities();

    await loadPrediction();

  }


  // ===================================================
  // CONTEXT VALUE
  // ===================================================

  const value = useMemo(
    () => ({

      user,

      isLoggedIn,

      activities,

      summary,

      plantCount,

      prediction,

      loading,

      error,

      addActivity,

      deleteActivity,

      loadActivities,

      loadPrediction,

      refreshData,

    }),
    [
      user,
      isLoggedIn,
      activities,
      summary,
      plantCount,
      prediction,
      loading,
      error,
    ]
  );


  // ===================================================
  // PROVIDER
  // ===================================================

  return (
    <CarbonContext.Provider
      value={value}
    >
      {children}
    </CarbonContext.Provider>
  );

}


// =====================================================
// HOOK
// =====================================================

export function useCarbon() {

  const context =
    useContext(CarbonContext);


  if (!context) {

    throw new Error(
      "useCarbon must be used inside CarbonProvider."
    );

  }


  return context;

}


export default CarbonContext;