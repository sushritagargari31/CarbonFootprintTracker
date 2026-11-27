import { useEffect, useState } from "react";
import {
  getHomeSummary,
} from "../services/api";

export default function HomeCarbonSummary() {

  const [data, setData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  const loadSummary = async () => {

    try {

      const result =
        await getHomeSummary();

      setData(result);

    } catch (error) {

      console.error(
        "Home summary error:",
        error
      );

    } finally {

      setLoading(false);
    }
  };


  useEffect(() => {

    loadSummary();

  }, []);


  if (loading) {

    return (
      <div className="text-slate-400">
        Loading Home Carbon Summary...
      </div>
    );
  }


  if (!data) {

    return null;
  }


  const total =
    data.gross_emissions || 0;


  return (

    <div className="space-y-6">

      {/* SUMMARY */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5">

          <p className="text-slate-400">
            Gross Home Emissions
          </p>

          <p className="text-3xl font-bold text-white mt-2">
            {data.gross_emissions.toFixed(2)}
            <span className="text-sm ml-1">
              kg CO₂e
            </span>
          </p>

        </div>


        <div className="bg-slate-900 border border-green-500/30 rounded-2xl p-5">

          <p className="text-slate-400">
            🌿 Estimated Plant Sequestration
          </p>

          <p className="text-3xl font-bold text-green-400 mt-2">
            {data.plant_sequestration.toFixed(2)}
            <span className="text-sm ml-1">
              kg CO₂e
            </span>
          </p>

          <p className="text-xs text-slate-500 mt-2">
            Based on {data.plant_count} plants.
          </p>

        </div>


        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5">

          <p className="text-slate-400">
            Net Estimated Footprint
          </p>

          <p className="text-3xl font-bold text-white mt-2">
            {data.net_estimated_footprint.toFixed(2)}
            <span className="text-sm ml-1">
              kg CO₂e
            </span>
          </p>

        </div>

      </div>


      {/* PIE CHART */}

      {data.breakdown?.length > 0 && (

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">

          <h2 className="text-xl font-bold text-white mb-6">
            🏠 Home Carbon Breakdown
          </h2>


          <div className="flex flex-col md:flex-row items-center gap-8">

            <div
              className="w-56 h-56 rounded-full"
              style={{
                background:
                  createPieGradient(
                    data.breakdown
                  ),
              }}
            />


            <div className="space-y-3">

              {data.breakdown.map(
                (item) => {

                  const percentage =
                    total > 0
                      ? (
                          item.value /
                          total
                        ) * 100
                      : 0;

                  return (

                    <div
                      key={item.name}
                      className="flex justify-between gap-10"
                    >

                      <span className="text-slate-300">
                        {item.name}
                      </span>

                      <span className="text-white font-semibold">
                        {item.value.toFixed(2)}
                        {" "}
                        kg
                        {" "}
                        ({percentage.toFixed(0)}%)
                      </span>

                    </div>
                  );
                }
              )}

            </div>

          </div>

        </div>
      )}


      {/* ECOAI MESSAGE */}

      <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6">

        <h2 className="text-xl font-bold text-green-400">
          🧠 EcoAI Home Insight
        </h2>

        <p className="text-slate-300 mt-3">

          {getHomeRecommendation(
            data
          )}

        </p>

      </div>

    </div>
  );
}


// ========================================================
// PIE GRADIENT
// ========================================================

function createPieGradient(data) {

  const total =
    data.reduce(
      (sum, item) =>
        sum + item.value,
      0
    );

  if (total === 0) {

    return "#334155";
  }


  const colors = [
    "#22c55e",
    "#3b82f6",
    "#f59e0b",
    "#ef4444",
    "#a855f7",
    "#06b6d4",
  ];


  let current = 0;

  const sections =
    data.map(
      (item, index) => {

        const start =
          current;

        const percentage =
          (
            item.value /
            total
          ) * 100;

        current += percentage;

        return `${colors[index % colors.length]} ${start}% ${current}%`;
      }
    );


  return `conic-gradient(${sections.join(", ")})`;
}


// ========================================================
// HOME RECOMMENDATION
// ========================================================

function getHomeRecommendation(data) {

  if (
    data.gross_emissions === 0
  ) {

    return (
      "Add some household appliance activity to receive personalized EcoAI recommendations."
    );
  }


  const largest =
    [...data.breakdown]
      .sort(
        (a, b) =>
          b.value - a.value
      )[0];


  const percentage =
    (
      largest.value /
      data.gross_emissions
    ) * 100;


  return (
    `Your largest estimated household source is ${largest.name}, contributing approximately ${percentage.toFixed(
      0
    )}% of your recorded home emissions. EcoAI recommends prioritizing this source first rather than making many small changes elsewhere.`
  );
}