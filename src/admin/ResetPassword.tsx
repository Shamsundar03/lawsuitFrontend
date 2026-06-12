import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");

  const email = localStorage.getItem("resetEmail");

  const resetPassword = async () => {
    const response = await fetch(
      "http://localhost:8081/api/auth/reset-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.text();

    if (response.ok) {
      alert("Password Updated Successfully");

      localStorage.removeItem("resetEmail");

      navigate("/login");
    } else {
      alert(data);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-96">

        <h1 className="text-3xl font-bold text-center mb-2">
          Reset Password
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Enter your new password
        </p>

        <input
          type="password"
          placeholder="New Password"
          className="w-full border p-3 rounded mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={resetPassword}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Update Password
        </button>

      </div>

    </div>
  );
}