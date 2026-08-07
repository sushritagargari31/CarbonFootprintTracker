import { Activity, Leaf, Users, Brain } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: <Activity size={42} />,
      value: "12K+",
      title: "Activities Logged",
      color: "text-green-400",
    },
    {
      icon: <Leaf size={42} />,
      value: "3.2 Tons",
      title: "CO₂ Reduced",
      color: "text-emerald-400",
    },
    {
      icon: <Brain size={42} />,
      value: "100%",
      title: "AI Prediction",
      color: "text-purple-400",
    },
    {
      icon: <Users size={42} />,
      value: "92%",
      title: "Average Eco Score",
      color: "text-cyan-400",
    },
  ];

  return (
    <section
      id="stats"
      className="bg-slate-950 py-28"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500 rounded-full px-5 py-2 text-purple-400">
            📊 Live Dashboard Insights
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-5xl font-bold text-center text-white">
          Project Impact
        </h2>

        <p className="text-center text-slate-400 mt-5 max-w-2xl mx-auto text-lg">
          Track your sustainability journey with AI-powered analytics,
          carbon tracking, and intelligent predictions.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center hover:border-green-500 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(34,197,94,0.25)] transition-all duration-300"
            >
              <div className={`${item.color} flex justify-center mb-5`}>
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-white">
                {item.value}
              </h3>

              <p className="text-slate-400 mt-3">
                {item.title}
              </p>

              <p className="text-green-400 text-sm mt-2">
                Updated in Real-Time
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}