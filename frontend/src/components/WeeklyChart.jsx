import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";
import { useCarbon } from "../context/CarbonContext";
import { useEffect, useState } from "react";
import { getPrediction } from "../services/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export default function WeeklyChart() {
  const { activities } = useCarbon();

  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    async function loadPrediction() {
      try {
        const data = await getPrediction();

        if (data.prediction !== null) {
          setPrediction(Number(data.prediction));
        }
      } catch (err) {
        console.log(err);
      }
    }

    loadPrediction();
  }, [activities]); // Refresh whenever activities change

  const weekly = [0, 0, 0, 0, 0, 0, 0];

  activities.forEach((activity) => {
    const date = activity.date
      ? new Date(activity.date)
      : new Date();

    weekly[date.getDay()] += Number(activity.carbon);
  });

  const actualData = [...weekly];

  const predictionData = [
    ...weekly.map(() => null),
    prediction,
  ];

  const data = {
    labels: [
      "Sun",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
      "Tomorrow 🤖",
    ],

    datasets: [
      {
        label: "Actual Carbon",
        data: [...actualData, null],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.2)",
        fill: true,
        tension: 0.4,
      },

      {
        label: "AI Prediction",
        data: predictionData,
        borderColor: "#a855f7",
        backgroundColor: "#a855f7",
        borderDash: [8, 6],
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },

    scales: {
      x: {
        ticks: {
          color: "white",
        },
        grid: {
          color: "#334155",
        },
      },

      y: {
        beginAtZero: true,

        ticks: {
          color: "white",
        },

        grid: {
          color: "#334155",
        },
      },
    },
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mt-10">
      <h2 className="text-2xl font-bold text-white mb-6">
        Weekly Carbon Emissions
      </h2>

      <Line
        data={data}
        options={options}
      />
    </div>
  );
}