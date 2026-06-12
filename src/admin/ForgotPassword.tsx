import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const sendOtp = async () => {
    const response = await fetch(
      "http://localhost:8081/api/auth/forgot-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      }
    );

    const data = await response.text();

    if (response.ok) {
      localStorage.setItem("resetEmail", email);

      alert("OTP Sent");

      navigate("/verify-otp");
    } else {
      alert(data);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="bg-white p-8 shadow rounded w-96">

        <h1 className="text-2xl font-bold mb-6">
          Forgot Password
        </h1>

        <input
          type="email"
          placeholder="Admin Email"
          className="w-full border p-3 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={sendOtp}
          className="w-full bg-blue-600 text-white p-3 rounded"
        >
          Send OTP
        </button>

      </div>

    </div>
  );
}