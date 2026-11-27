import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";


export default function Register() {

  const navigate =
    useNavigate();

  const {
    register,
  } = useAuth();


  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleSubmit =
    async (event) => {

      event.preventDefault();

      setError("");


      if (
        !name ||
        !email ||
        !password ||
        !confirmPassword
      ) {

        setError(
          "Please fill in all fields."
        );

        return;
      }


      if (password !== confirmPassword) {

        setError(
          "Passwords do not match."
        );

        return;
      }


      if (password.length < 6) {

        setError(
          "Password must contain at least 6 characters."
        );

        return;
      }


      try {

        setLoading(true);

        await register(
          name,
          email,
          password
        );

        navigate(
          "/dashboard"
        );

      } catch (err) {

        setError(
          err.message ||
          "Registration failed."
        );

      } finally {

        setLoading(false);
      }
    };


  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-white text-center">
          Create EcoAI Account 🌱
        </h1>

        <p className="text-slate-400 text-center mt-2 mb-8">
          Start tracking your personal footprint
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

          <input
            type="text"
            value={name}
            onChange={(event) =>
              setName(
                event.target.value
              )
            }
            placeholder="Full name"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />


          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(
                event.target.value
              )
            }
            placeholder="Email"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />


          <input
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }
            placeholder="Password"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />


          <input
            type="password"
            value={confirmPassword}
            onChange={(event) =>
              setConfirmPassword(
                event.target.value
              )
            }
            placeholder="Confirm password"
            className="w-full bg-slate-800 text-white p-3 rounded-xl"
          />


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-800 text-white font-bold py-3 rounded-xl"
          >
            {loading
              ? "Creating account..."
              : "Create Account"}
          </button>

        </form>


        <p className="text-center text-slate-400 mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-green-400 font-semibold"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}