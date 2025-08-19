import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ setUser }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // 👈 New state for role
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, role }), // 👈 send role to backend
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      // Save role along with user details
      localStorage.setItem("user", JSON.stringify({ username, email, role }));
      if (typeof setUser === "function") setUser({ username, email, role });

      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-3xl font-bold text-yellow-400 text-center mb-6">Signup</h2>
        {error && <p className="text-red-400 mb-3">{error}</p>}
        <form onSubmit={handleSignup} className="space-y-4">
          <input type="text" placeholder="Name" value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            required />
          <input type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            required />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            required />

          {/* 👇 New Role Selector */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit"
            className="w-full bg-yellow-400 text-black font-bold py-2 rounded-lg hover:bg-yellow-500">
            Signup
          </button>
        </form>
      </div>
    </div>
  );
}
