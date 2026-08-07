import { useEffect, useState } from "react";
import { Brain, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { getPrediction } from "../services/api";
import { useCarbon } from "../context/CarbonContext";

export default function AIPredictionCard() {
  const { activities } = useCarbon();

  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    async function loadPrediction() {
      try {
        const data = await getPrediction();
        setPrediction(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadPrediction();
  }, [activities]); // Refresh whenever activities change

  const getTrendIcon = () => {
    if (!prediction) return null;

    if (prediction.trend.includes("Increasing"))
      return <TrendingUp className="text-red-400" />;

    if (prediction.trend.includes("Decreasing"))
      return <TrendingDown className="text-green-400" />;

    return <Minus className="text-yellow-400" />;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mt-10">

      <div className="flex items-center gap-3 mb-6">

        <div className="bg-purple-500 p-3 rounded-xl">
          <Brain className="text-white"/>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Prediction
          </h2>

          <p className="text-slate-400 text-sm">
            Tomorrow's Estimated Carbon Footprint
          </p>

        </div>

      </div>

      {prediction ? (

        <>
          <h1 className="text-5xl font-bold text-green-400">
            {prediction.prediction ?? "--"} kg
          </h1>

          <div className="flex items-center gap-2 mt-5">

            {getTrendIcon()}

            <p className="text-slate-300">
              {prediction.trend}
            </p>

          </div>

          <p className="text-slate-500 text-sm mt-6">
            Prediction generated using historical activity data.
          </p>

        </>

      ) : (

        <p className="text-slate-400">
          Loading...
        </p>

      )}

    </div>
  );
}