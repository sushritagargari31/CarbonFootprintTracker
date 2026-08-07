import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function AddActivityModal({
  open,
  onClose,
  onSave,
}) {
  const [type, setType] = useState("Travel");
  const [mode, setMode] = useState("Car");
  const [value, setValue] = useState("");

  const options = {
    Travel: ["Car", "Bus", "Train", "Bike", "Walk", "Flight"],
    Food: ["Beef", "Chicken", "Vegetarian", "Vegan"],
    Energy: ["Electricity"],
    Water: ["Water Usage"],
    Waste: ["Household Waste"],
  };

  useEffect(() => {
    setMode(options[type][0]);
  }, [type]);

  if (!open) return null;

  const handleSubmit = async () => {
    if (value === "" || Number(value) <= 0) {
      alert("Please enter a valid value.");
      return;
    }

    await onSave({
      type,
      mode,
      value: Number(value),
    });

    setValue("");
    setType("Travel");
    setMode("Car");
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-[420px] p-8">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            Add Activity
          </h2>

          <button onClick={onClose}>
            <X className="text-white" />
          </button>
        </div>

        <div className="space-y-5">

          <div>
            <label className="text-slate-300">
              Activity
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
            >
              <option>Travel</option>
              <option>Food</option>
              <option>Energy</option>
              <option>Water</option>
              <option>Waste</option>
            </select>
          </div>

          <div>
            <label className="text-slate-300">
              Category
            </label>

            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
            >
              {options[type].map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-300">
              Value
            </label>

            <input
              type="number"
              placeholder="Enter value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-green-500 hover:bg-green-600 transition py-3 rounded-xl text-white font-semibold"
          >
            Save Activity
          </button>

        </div>
      </div>
    </div>
  );
}