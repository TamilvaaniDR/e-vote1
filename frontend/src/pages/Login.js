import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const testAPI = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/test");
      const data = await res.json();
      console.log(data);
      alert(JSON.stringify(data));
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to reach backend ❌");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      // Save user + token + role
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (typeof setUser === "function") setUser(data.user);

      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-3xl font-bold text-yellow-400 text-center mb-6">
          Login
        </h2>

        {error && <p className="text-red-400 mb-3">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            required
          />
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-bold py-2 rounded-lg hover:bg-yellow-500 transition"
          >
            Login
          </button>
        </form>

        <button
          type="button"
          onClick={testAPI}
          className="w-full mt-2 bg-blue-500 text-white font-bold py-2 rounded-lg hover:bg-blue-600 transition"
        >
          🔍 Test API Connection
        </button>
      </div>
    </div>
  );
}
