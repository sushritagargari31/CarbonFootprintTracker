import {
  Leaf,
  Award,
  Flame,
  Target,
} from "lucide-react";

import { useCarbon } from "../context/CarbonContext";

export default function SummaryCards() {
  const { summary } = useCarbon();

  const cards = [
    {
      title: "Today's Carbon",
      value: `${summary.carbon.toFixed(2)} kg`,
      icon: <Leaf size={28} />,
      color: "bg-green-500",
    },
    {
  title: "Eco Score",
  value: `${summary.ecoScore}%`,
  badge:
    summary.ecoScore >= 90
      ? "🏆 Champion"
      : summary.ecoScore >= 75
      ? "🌿 Hero"
      : summary.ecoScore >= 60
      ? "🌱 Guardian"
      : summary.ecoScore >= 40
      ? "🌍 Learner"
      : "⚠️ Improve",
    },
    {
      title: "Activities",
      value: summary.streak,
      icon: <Flame size={28} />,
      color: "bg-orange-500",
    },
    {
      title: "Daily Goal",
      value: `${summary.goal} kg`,
      icon: <Target size={28} />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-sm">
                {card.title}
              </p>

              <div>
  <h2 className="text-3xl font-bold text-white mt-2">
    {card.value}
  </h2>

  {card.badge && (
    <p className="text-yellow-400 text-sm mt-1">
      {card.badge}
    </p>
  )}
</div>
            </div>

            <div
              className={`${card.color} p-4 rounded-2xl text-white`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}