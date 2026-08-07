import { useState } from "react";
import toast from "react-hot-toast";

import DashboardHeader from "../components/DashboardHeader";
import SummaryCards from "../components/SummaryCards";
import ActivityGrid from "../components/ActivityGrid";
import WeeklyChart from "../components/WeeklyChart";
import AIPredictionCard from "../components/AIPredictionCard";
import RecommendationCard from "../components/RecommendationCard";
import RecentActivities from "../components/RecentActivities";
import AddActivityModal from "../components/AddActivityModal";

import { useCarbon } from "../context/CarbonContext";
import { calculateCarbon } from "../services/api";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  const { addActivity } = useCarbon();

  const handleSave = async (activity) => {
    try {
      // Send activity to Flask
      const result = await calculateCarbon(activity);

      // Save returned activity (includes SQLite id)
      addActivity({
        ...result,
        date: new Date().toISOString(),
      });

      setOpen(false);

      toast.success("🌱 Activity Added Successfully!");
    } catch (error) {
      console.error("Backend Error:", error);

      toast.error(
        error.message || "Unable to connect to backend."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">

      <DashboardHeader />

      <div className="max-w-7xl mx-auto px-8 py-8">

        <SummaryCards />

        <ActivityGrid />

        <WeeklyChart />

        <AIPredictionCard />

        <RecommendationCard />

        <RecentActivities />

      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 hover:scale-110 transition-all duration-300 text-white text-4xl shadow-xl shadow-green-500/30"
      >
        +
      </button>

      {/* Add Activity Modal */}
      <AddActivityModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
      />

    </div>
  );
}