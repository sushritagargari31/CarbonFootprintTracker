import { createContext, useContext, useEffect, useState } from "react";
import {
  getActivities,
  deleteActivityApi,
} from "../services/api";

const CarbonContext = createContext();

export function CarbonProvider({ children }) {
  const [activities, setActivities] = useState([]);

  const [summary, setSummary] = useState({
    carbon: 0,
    ecoScore: 100,
    streak: 0,
    goal: 3,
  });

  // Load activities from SQLite when app starts
  useEffect(() => {
    async function loadActivities() {
      try {
        const data = await getActivities();
        setActivities(data);
      } catch (error) {
        console.error("Failed to load activities:", error);
      }
    }

    loadActivities();
  }, []);

  // Update summary whenever activities change
  useEffect(() => {
    const totalCarbon = activities.reduce(
      (sum, activity) => sum + Number(activity.carbon),
      0
    );

    const ecoScore = Math.max(
      0,
      100 - Math.round(totalCarbon * 5)
    );

    setSummary({
      carbon: totalCarbon,
      ecoScore,
      streak: activities.length,
      goal: 3,
    });
  }, [activities]);

  // Add new activity to state
  const addActivity = (activity) => {
    setActivities((prev) => [activity, ...prev]);
  };

  // Delete activity from SQLite + React
  const deleteActivity = async (id) => {
    try {
      await deleteActivityApi(id);

      setActivities((prev) =>
        prev.filter((activity) => activity.id !== id)
      );
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <CarbonContext.Provider
      value={{
        activities,
        summary,
        addActivity,
        deleteActivity,
      }}
    >
      {children}
    </CarbonContext.Provider>
  );
}

export function useCarbon() {
  return useContext(CarbonContext);
}