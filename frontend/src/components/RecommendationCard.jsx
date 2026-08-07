import { Lightbulb } from "lucide-react";
import { useCarbon } from "../context/CarbonContext";

export default function RecommendationCard() {
  const { activities } = useCarbon();

  const latestRecommendation =
    activities.length > 0
      ? activities[activities.length - 1].recommendation
      : "Add an activity to receive personalized eco-friendly recommendations.";

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mt-10">
      <div className="flex items-center gap-3 mb-5">
        <div className="bg-green-500 p-3 rounded-xl">
          <Lightbulb className="text-white" size={24} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Recommendation
          </h2>

          <p className="text-slate-400 text-sm">
            Personalized suggestion to reduce your carbon footprint
          </p>
        </div>
      </div>

      <div className="bg-slate-800 rounded-2xl p-5">
        <p className="text-slate-200 leading-7">
          {latestRecommendation}
        </p>
      </div>
    </div>
  );
}