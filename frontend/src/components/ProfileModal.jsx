import {
  X,
  User,
  Activity,
  Leaf,
  Target,
  LogIn,
  UserPlus,
  LogOut,
  Mail,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useCarbon } from "../context/CarbonContext";
import { useAuth } from "../context/AuthContext";

export default function ProfileModal({ open, onClose }) {
  const { summary, activities } = useCarbon();
  const { user, logout } = useAuth();

  if (!open) return null;

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

      {/* Modal */}
      <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-white">
            Profile
          </h2>

          <button
            onClick={onClose}
            className="hover:bg-slate-800 p-2 rounded-xl transition"
          >
            <X className="text-white" />
          </button>

        </div>

        {/* ======================== */}
        {/* NOT LOGGED IN */}
        {/* ======================== */}

        {!user ? (
          <div className="text-center">

            {/* Avatar */}
            <div className="flex justify-center mb-6">

              <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center">
                <User
                  size={50}
                  className="text-white"
                />
              </div>

            </div>

            <h3 className="text-2xl text-white font-bold">
              Welcome to EcoAI 🌱
            </h3>

            <p className="text-slate-400 mt-3">
              Login or create an account to track your
              personal carbon footprint.
            </p>

            {/* Login */}
            <Link
              to="/login"
              onClick={onClose}
              className="mt-8 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <LogIn size={20} />
              Login
            </Link>

            {/* Register */}
            <Link
              to="/register"
              onClick={onClose}
              className="mt-3 w-full border border-green-500 text-green-400 hover:bg-green-500 hover:text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <UserPlus size={20} />
              Create Account
            </Link>

          </div>
        ) : (

          /* ======================== */
          /* LOGGED IN */
          /* ======================== */

          <div>

            {/* Avatar */}
            <div className="flex justify-center mb-6">

              <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
                <User
                  size={50}
                  className="text-white"
                />
              </div>

            </div>

            {/* User Name */}
            <h3 className="text-center text-2xl text-white font-bold">
              {user.name}
            </h3>

            {/* Email */}
            <div className="flex justify-center items-center gap-2 text-slate-400 mt-2 mb-8">
              <Mail size={16} />
              <span className="text-sm">
                {user.email}
              </span>
            </div>

            {/* Statistics */}
            <div className="space-y-5">

              {/* Activities */}
              <div className="flex justify-between items-center">

                <span className="text-slate-400 flex items-center gap-2">
                  <Activity size={18} />
                  Activities
                </span>

                <span className="text-white font-semibold">
                  {activities.length}
                </span>

              </div>

              {/* Eco Score */}
              <div className="flex justify-between items-start">

                <span className="text-slate-400 flex items-center gap-2">
                  <Leaf size={18} />
                  Eco Score
                </span>

                <div className="text-right">

                  <span className="text-green-400 font-semibold">
                    {summary.ecoScore}%
                  </span>

                  <p className="text-yellow-400 text-sm mt-1">
                    {summary.ecoScore >= 90
                      ? "🏆 Eco Champion"
                      : summary.ecoScore >= 75
                      ? "🌿 Eco Hero"
                      : summary.ecoScore >= 60
                      ? "🌱 Green Guardian"
                      : summary.ecoScore >= 40
                      ? "🌍 Eco Learner"
                      : "⚠️ Needs Improvement"}
                  </p>

                </div>

              </div>

              {/* Total Carbon */}
              <div className="flex justify-between">

                <span className="text-slate-400 flex items-center gap-2">
                  🌍 Total Carbon
                </span>

                <span className="text-white font-semibold">
                  {summary.carbon.toFixed(2)} kg
                </span>

              </div>

              {/* Daily Goal */}
              <div className="flex justify-between">

                <span className="text-slate-400 flex items-center gap-2">
                  <Target size={18} />
                  Daily Goal
                </span>

                <span className="text-white font-semibold">
                  {summary.goal} kg
                </span>

              </div>

              {/* AI Status */}
              <div className="flex justify-between">

                <span className="text-slate-400">
                  🤖 AI Status
                </span>

                <span className="text-green-400 font-semibold">
                  Active
                </span>

              </div>

            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="mt-8 w-full bg-red-500/10 border border-red-500 text-red-400 hover:bg-red-500 hover:text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <LogOut size={20} />
              Logout
            </button>

          </div>
        )}

      </div>

    </div>
  );
}