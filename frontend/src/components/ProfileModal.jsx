import { X, User, Activity, Leaf, Target } from "lucide-react";
import { useCarbon } from "../context/CarbonContext";

export default function ProfileModal({ open, onClose }) {
  const { summary, activities } = useCarbon();

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-slate-900 w-[420px] rounded-3xl border border-slate-700 p-8">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            Profile
          </h2>

          <button onClick={onClose}>
            <X className="text-white" />
          </button>
        </div>

        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center">
            <User size={50} className="text-white" />
          </div>
        </div>

        <h3 className="text-center text-2xl text-white font-bold mb-8">
          EcoAI User
        </h3>

        <div className="space-y-5">

          <div className="flex justify-between">
            <span className="text-slate-400 flex items-center gap-2">
              <Activity size={18}/> Activities
            </span>

            <span className="text-white font-semibold">
              {activities.length}
            </span>
          </div>

          <div className="flex justify-between">
  <span className="text-slate-400 flex items-center gap-2">
    <Leaf size={18} />
    Eco Score
  </span>

  <div className="text-right">
    <p className="text-green-400 font-semibold">
      {summary.ecoScore}%
    </p>

    <p className="text-yellow-400 text-sm">
      {summary.ecoScore >= 90
        ? "🏆 Eco Champion"
        : summary.ecoScore >= 75
        ? "🌿 Eco Hero"
        : summary.ecoScore >= 60
        ? "🌱 Green Guardian"
        : summary.ecoScore >= 40
        ? "🌍 Eco Learner"
        : "⚠️ Needs Improvement"}
    </p>
  </div>
</div>

          <div className="flex justify-between">
            <span className="text-slate-400 flex items-center gap-2">
              🌍 Total Carbon
            </span>

            <span className="text-white font-semibold">
              {summary.carbon.toFixed(2)} kg
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400 flex items-center gap-2">
              <Target size={18}/> Daily Goal
            </span>

            <span className="text-white font-semibold">
              {summary.goal} kg
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">
              🤖 AI Status
            </span>

            <span className="text-green-400 font-semibold">
              Active
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}