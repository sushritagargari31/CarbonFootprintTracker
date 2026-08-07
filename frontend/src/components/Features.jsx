import {
  Car,
  Utensils,
  Zap,
  BrainCircuit,
  BarChart3,
  Award,
} from "lucide-react";

export default function Features() {
 const features = [
  {
    icon: <Car size={36} />,
    title: "Travel Tracker",
    description:
      "Log your daily travel using car, bus, train, metro, bike or walking and calculate CO₂ emissions instantly.",
  },

  {
    icon: <Utensils size={36} />,
    title: "Food Analyzer",
    description:
      "Record meals and estimate their environmental impact based on food categories and eating habits.",
  },

  {
    icon: <Zap size={36} />,
    title: "Energy Monitor",
    description:
      "Track household electricity usage and discover practical ways to reduce energy consumption.",
  },

  {
    icon: <BarChart3 size={36} />,
    title: "Carbon Analytics",
    description:
      "Visualize daily, weekly and monthly emissions with interactive charts and AI-powered insights.",
  },

  {
    icon: <BrainCircuit size={36} />,
    title: "AI Prediction",
    description:
      "Predict tomorrow's carbon footprint using Machine Learning trained on historical activity data.",
  },

  {
    icon: <Award size={36} />,
    title: "Eco Rewards",
    description:
      "Earn sustainability badges, improve your Eco Score and maintain green streaks every day.",
  },
];

  return (
    <section
  id="features"
  className="bg-slate-950 py-28"
>
  <div className="max-w-7xl mx-auto px-8">

    {/* AI Powered Badge */}
    <div className="flex justify-center">
      <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500 rounded-full px-5 py-2 text-green-400 mb-6">
        🚀 AI Powered Features
      </div>
    </div>

    <h2 className="text-5xl font-bold text-center text-white">
      Powerful Features
    </h2>

    <p className="text-slate-400 text-center mt-5 max-w-3xl mx-auto text-lg">
      Track your carbon footprint, receive AI-powered recommendations,
      visualize trends, and predict future emissions—all in one intelligent
      platform.
    </p>

    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

      {/* Feature Cards */}

    </div>

  </div>
</section>
  );
}