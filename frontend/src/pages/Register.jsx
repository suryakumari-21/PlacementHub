import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const registerUser = () => {

    if (
      !name ||
      !email ||
      !password
    ) {
      alert(
        "Please fill all fields"
      );
      return;
    }

    axios
      .post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password
        }
      )
      .then(() => {

        alert(
          "Registration Successful"
        );

        navigate("/");

      })
      .catch((err) => {

        console.log(err);

        alert(
          "Registration Failed"
        );

      });
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center"
      style={{
        background:
          "linear-gradient(to right, #2563eb, #7c3aed)"
      }}
    >
      <div
        className="bg-white p-8 rounded-2xl shadow-xl w-96"
      >
        <h1
          className="text-3xl font-bold text-center mb-2"
        >
          🚀 PlacementHub
        </h1>

        <p
          className="text-center text-gray-500 mb-6"
        >
          Create your account
        </p>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 rounded mb-4"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={registerUser}
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Register
        </button>

        <div
          className="text-center mt-5"
        >
          <p>
            Already have an account?
          </p>

          <Link
            to="/"
            className="text-blue-600 font-semibold"
          >
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;