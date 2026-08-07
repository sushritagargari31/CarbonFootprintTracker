const API_URL = import.meta.env.VITE_API_URL;

// ========================
// Calculate Carbon
// ========================
export async function calculateCarbon(activity) {
  const response = await fetch(`${API_URL}/calculate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(activity),
  });

  if (!response.ok) {
    throw new Error("Failed to connect to backend");
  }

  return await response.json();
}

// ========================
// Get All Activities
// ========================
export async function getActivities() {
  const response = await fetch(`${API_URL}/activities`);

  if (!response.ok) {
    throw new Error("Failed to fetch activities");
  }

  return await response.json();
}

// ========================
// Delete Activity
// ========================
export async function deleteActivityApi(id) {
  const response = await fetch(`${API_URL}/activities/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete activity");
  }

  return await response.json();
}

// ========================
// AI Prediction
// ========================
export async function getPrediction() {
  const response = await fetch(`${API_URL}/predict`);

  if (!response.ok) {
    throw new Error("Failed to fetch prediction");
  }

  return await response.json();
}