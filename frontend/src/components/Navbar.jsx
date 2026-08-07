import { Leaf, ArrowRight, Menu } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="bg-green-500 p-3 rounded-xl shadow-lg shadow-green-500/30">
            <Leaf className="text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              EcoAI
            </h1>

            <p className="text-xs text-green-400">
              AI Powered Carbon Tracker
            </p>
          </div>
        </Link>

        {/* Navigation */}

        <div className="hidden md:flex items-center gap-8">

          <a
            href="#features"
            className="text-slate-300 hover:text-green-400 transition"
          >
            Features
          </a>

          <a
            href="#stats"
            className="text-slate-300 hover:text-green-400 transition"
          >
            Impact
          </a>

          <Link
            to="/dashboard"
            className="bg-green-500 hover:bg-green-600 transition px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
          >
            Dashboard

            <ArrowRight size={18} />
          </Link>

        </div>

        {/* Mobile Menu Icon */}

        <button className="md:hidden text-white">
          <Menu />
        </button>

      </div>

    </header>
  );
}