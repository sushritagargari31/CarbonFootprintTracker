import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";


export default function Login() {

  const navigate =
    useNavigate();

  const {
    login,
  } = useAuth();


  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleSubmit =
    async (event) => {

      event.preventDefault();

      setError("");

      if (!email || !password) {

        setError(
          "Please enter your email and password."
        );

        return;
      }


      try {

        setLoading(true);

        await login(
          email,
          password
        );

        navigate(
          "/dashboard"
        );

      } catch (err) {

        setError(
          err.message ||
          "Login failed."
        );

      } finally {

        setLoading(false);
      }
    };


  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-white text-center">
          Welcome to EcoAI 🌱
        </h1>

        <p className="text-slate-400 text-center mt-2 mb-8">
          Login to track your carbon footprint
        </p>


        {error && (

          <div className="bg-red-500/10 border border-red-500 text-red-400 p-3 rounded-xl mb-5">
            {error}
          </div>

        )}


        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="text-slate-300">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(
                  event.target.value
                )
              }
              placeholder="you@example.com"
              className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
            />

          </div>


          <div>

            <label className="text-slate-300">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(
                  event.target.value
                )
              }
              placeholder="Enter password"
              className="w-full mt-2 bg-slate-800 text-white p-3 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
            />

          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-800 text-white font-bold py-3 rounded-xl"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

        </form>


        <p className="text-center text-slate-400 mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-green-400 hover:text-green-300 font-semibold"
          >
            Create Account
          </Link>

        </p>

      </div>

    </div>
  );
}