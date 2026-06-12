import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AskLegalAI() {
  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGreeting(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleCase = (path: string) => {
    navigate(path);
    setOpen(false);
    setShowGreeting(false);
  };

  return (
    <>
      {/* Greeting Bubble */}
      {showGreeting && !open && (
        <div className="fixed bottom-24 right-6 z-50 max-w-xs bg-white rounded-2xl shadow-xl border p-4 animate-bounce">
          <button
            onClick={() => setShowGreeting(false)}
            className="absolute top-2 right-3 text-gray-400 hover:text-black"
          >
            ✕
          </button>

          <p className="font-semibold">
            👋 Need legal help?
          </p>

          <p className="text-sm text-gray-600 mt-1">
            Free case evaluation available.
          </p>

          <button
            onClick={() => {
              setOpen(true);
              setShowGreeting(false);
            }}
            className="mt-3 text-sm text-blue-600 font-medium hover:underline"
          >
            Start Now →
          </button>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => {
          setOpen(!open);
          setShowGreeting(false);
        }}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 text-white shadow-2xl z-50 text-2xl hover:scale-110 transition duration-300"
      >
        🤖
      </button>

      {/* Popup */}
      {open && (
        <div className="fixed bottom-24 right-6 w-72 bg-white rounded-xl shadow-2xl p-4 z-50">
          <h3 className="font-bold text-lg mb-3">
            Ask Legal AI
          </h3>

          <p className="text-sm text-gray-600 mb-4">
            What type of case do you have?
          </p>

          <div className="space-y-2">
            <button
              onClick={() => handleCase("/cases")}
              className="w-full p-2 border rounded hover:bg-gray-100"
            >
              Personal Injury
            </button>

            <button
              onClick={() => handleCase("/cases")}
              className="w-full p-2 border rounded hover:bg-gray-100"
            >
              Medical Malpractice
            </button>

            <button
              onClick={() => handleCase("/cases")}
              className="w-full p-2 border rounded hover:bg-gray-100"
            >
              Product Liability
            </button>

            <button
              onClick={() => handleCase("/cases")}
              className="w-full p-2 border rounded hover:bg-gray-100"
            >
              Employment Law
            </button>

            <button
              onClick={() => handleCase("/contact")}
              className="w-full mt-3 bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
            >
              Talk to Our Team
            </button>
          </div>
        </div>
      )}
    </>
  );
}