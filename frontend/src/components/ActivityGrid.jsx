import {
  Car,
  Utensils,
  Zap,
  Droplets,
  Trash2,
} from "lucide-react";

import { useCarbon } from "../context/CarbonContext";

export default function ActivityGrid() {
  const { activities } = useCarbon();

  const stats = {
    Travel: 0,
    Food: 0,
    Energy: 0,
    Water: 0,
    Waste: 0,
  };

  activities.forEach((activity) => {
    if (stats.hasOwnProperty(activity.type)) {
      stats[activity.type]++;
    }
  });

  const cards = [
    {
      title: "Travel",
      value: stats.Travel,
      icon: <Car size={30} />,
      color: "bg-blue-500",
    },
    {
      title: "Food",
      value: stats.Food,
      icon: <Utensils size={30} />,
      color: "bg-red-500",
    },
    {
      title: "Energy",
      value: stats.Energy,
      icon: <Zap size={30} />,
      color: "bg-yellow-500",
    },
    {
      title: "Water",
      value: stats.Water,
      icon: <Droplets size={30} />,
      color: "bg-cyan-500",
    },
    {
      title: "Waste",
      value: stats.Waste,
      icon: <Trash2 size={30} />,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-white mb-6">
        Activity Overview
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center"
          >
            <div
              className={`${card.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white`}
            >
              {card.icon}
            </div>

            <h3 className="text-white text-lg font-semibold">
              {card.title}
            </h3>

            <p className="text-3xl font-bold text-green-400 mt-2">
              {card.value}
            </p>

            <p className="text-slate-400 text-sm mt-1">
              Activities
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}