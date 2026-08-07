import { X, Bell } from "lucide-react";

export default function NotificationPanel({ open, onClose }) {
  if (!open) return null;

  const notifications = [
    "✅ Activity added successfully",
    "🤖 AI prediction updated",
    "🌱 New eco recommendation available",
    "🏆 Eco Score updated",
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-96 h-full bg-slate-900 border-l border-slate-700 p-6">

        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Bell className="text-green-400" />
            <h2 className="text-2xl font-bold text-white">
              Notifications
            </h2>
          </div>

          <button onClick={onClose}>
            <X className="text-white" />
          </button>
        </div>

        <div className="space-y-4">
          {notifications.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-4 text-slate-300"
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}