import { Clock3, Trash2 } from "lucide-react";
import { useCarbon } from "../context/CarbonContext";

export default function RecentActivities() {
  const { activities, deleteActivity } = useCarbon();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mt-10">
      <h2 className="text-2xl font-bold text-white mb-6">Recent Activities</h2>

      {activities.length === 0 ? (
        <div className="text-center py-10">
          <Clock3 size={50} className="mx-auto text-slate-500 mb-4" />

          <p className="text-slate-400">No activities added yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {[...activities].reverse().map((activity, index) => {
            const originalIndex = activities.length - 1 - index;

            return (
              <div
                key={originalIndex}
                className="flex justify-between items-center bg-slate-800 rounded-2xl p-4"
              >
                <div>
                  <h3 className="text-white font-semibold">{activity.type}</h3>

                  <p className="text-slate-400 text-sm">{activity.mode}</p>

                  <p className="text-slate-500 text-xs mt-1">
                    {activity.value}
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <p className="text-green-400 font-bold">
                      {Number(activity.carbon).toFixed(2)} kg
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const confirmDelete = window.confirm(
                        "Are you sure you want to delete this activity?",
                      );

                      if (confirmDelete) {
                        deleteActivity(activity.id);
                      }
                    }}
                    className="bg-red-500 hover:bg-red-600 p-2 rounded-xl transition"
                  >
                    <Trash2 size={18} className="text-white" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
