import { useState } from "react";
import {
  Leaf,
  Bell,
  UserCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import ProfileModal from "./ProfileModal";
import NotificationPanel from "./NotificationPanel";

export default function DashboardHeader() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <>
      <header className="bg-slate-900 border-b border-slate-800 px-8 py-5">

        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="bg-green-500 p-2 rounded-xl">
              <Leaf className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                EcoAI Dashboard
              </h1>

              <p className="text-green-400 text-sm">
                Monitor • Analyze • Improve
              </p>
            </div>

          </div>

          <div className="flex items-center gap-5">

  <Link
    to="/"
    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-green-500 transition text-white"
  >
    <Home size={18} />
    <span className="hidden md:block">Home</span>
  </Link>

            <button
              onClick={() =>
                setNotificationOpen(true)
              }
            >
              <Bell
                size={26}
                className="text-slate-300 hover:text-green-400 transition"
              />
            </button>

            <button
              onClick={() =>
                setProfileOpen(true)
              }
            >
              <UserCircle2
                size={38}
                className="text-green-400 hover:text-green-300 transition"
              />
            </button>

          </div>

        </div>

      </header>

      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
      />

      <NotificationPanel
        open={notificationOpen}
        onClose={() => setNotificationOpen(false)}
      />
    </>
  );
}