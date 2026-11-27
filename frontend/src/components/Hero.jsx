import { ArrowRight, Leaf, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-green-500/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-emerald-500/10 blur-[130px] rounded-full"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-8 py-28 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          {/* AI Badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500 rounded-full px-5 py-2 text-green-400 mb-8">
            <Leaf size={18} />
            Sustainable Living Powered by AI
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight text-white">
            Track.
            <br />
            Analyze.
            <br />
            <span className="text-green-400">
              Reduce.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 text-slate-300 text-lg leading-8 max-w-xl">
            EcoAI helps you calculate your carbon footprint by
            tracking travel, food and electricity usage while
            providing smart AI-powered suggestions to build
            a sustainable lifestyle.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              to="/dashboard"
              className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-3 text-white"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>

            <a
              href="#features"
              className="border border-green-500 px-8 py-4 rounded-xl text-green-400 hover:bg-green-500 hover:text-white transition"
            >
              Learn More
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 w-full max-w-md shadow-2xl">

            {/* Today's Carbon */}
            <div className="flex justify-between items-center mb-8">

              <div>
                <p className="text-slate-400">
                  Today's Carbon
                </p>

                <h2 className="text-4xl font-bold text-white">
                  2.8 kg
                </h2>
              </div>

              <TrendingUp
                size={45}
                className="text-green-400"
              />

            </div>

            {/* Activity Breakdown */}
            <div className="space-y-5">

              <div className="bg-slate-800 rounded-xl p-4 flex justify-between text-white">
                <span>🚗 Travel</span>
                <span>1.2 kg</span>
              </div>

              <div className="bg-slate-800 rounded-xl p-4 flex justify-between text-white">
                <span>🍽 Food</span>
                <span>0.9 kg</span>
              </div>

              <div className="bg-slate-800 rounded-xl p-4 flex justify-between text-white">
                <span>⚡ Energy</span>
                <span>0.7 kg</span>
              </div>

            </div>

            {/* Eco Score */}
            <div className="mt-8 bg-green-500 rounded-xl text-center py-4 font-bold text-white">
              Eco Score : 92 / 100 🌱
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}