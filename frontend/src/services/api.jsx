const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";


// ======================================================
// GET TOKEN
// ======================================================

function getToken() {
  return (
    localStorage.getItem("access_token") ||
    localStorage.getItem("token") ||
    localStorage.getItem("jwt") ||
    ""
  );
}


// ======================================================
// COMMON REQUEST FUNCTION
// ======================================================

async function request(endpoint, options = {}) {

  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };


  // Add JWT automatically if available

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }


  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );


  // Try to read JSON

  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }


  if (!response.ok) {

    const message =
      data?.message ||
      data?.error ||
      `Request failed (${response.status})`;

    throw new Error(message);
  }


  return data;
}


// ======================================================
// REGISTER
// ======================================================

export async function registerUser(userData) {

  return request("/register", {
    method: "POST",

    body: JSON.stringify({
      name: userData.name,
      email: userData.email,
      password: userData.password,
    }),
  });
}


// ======================================================
// LOGIN
// ======================================================

export async function loginUser(email, password) {

  const data = await request("/login", {
    method: "POST",

    body: JSON.stringify({
      email,
      password,
    }),
  });


  // Accept common JWT response names

  const token =
    data?.access_token ||
    data?.token ||
    data?.jwt;


  if (token) {

    localStorage.setItem(
      "access_token",
      token
    );

  }


  // Store user if backend sends it

  if (data?.user) {

    localStorage.setItem(
      "ecoai_user",
      JSON.stringify(data.user)
    );

  }


  return data;
}


// ======================================================
// CURRENT USER
// ======================================================

export async function getCurrentUser() {

  return request("/me", {
    method: "GET",
  });
}


// ======================================================
// LOGOUT
// ======================================================

export function logoutUser() {

  localStorage.removeItem(
    "access_token"
  );

  localStorage.removeItem(
    "token"
  );

  localStorage.removeItem(
    "jwt"
  );

  localStorage.removeItem(
    "ecoai_user"
  );
}


// ======================================================
// CALCULATE CARBON
// ======================================================

export async function calculateCarbon(activity) {

  return request("/calculate", {

    method: "POST",

    body: JSON.stringify(activity),

  });
}


// ======================================================
// GET ACTIVITIES
// ======================================================

export async function getActivities() {

  return request("/activities", {
    method: "GET",
  });
}


// ======================================================
// DELETE ACTIVITY
// ======================================================

export async function deleteActivityApi(id) {

  return request(
    `/activities/${id}`,
    {
      method: "DELETE",
    }
  );
}


// ======================================================
// AI PREDICTION
// ======================================================

export async function getPrediction() {

  return request("/predict", {
    method: "GET",
  });
}


// ======================================================
// AUTH CHECK
// ======================================================

export function isLoggedIn() {

  return Boolean(getToken());
}