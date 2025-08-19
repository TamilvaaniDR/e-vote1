import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Vote from "./pages/Vote";
import Results from "./pages/Results";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-black text-white">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-blue-800 to-purple-900 shadow-lg border-b border-gray-700">
          <h1 className="text-2xl font-extrabold text-yellow-400 drop-shadow">
            🗳️ E-Voting
          </h1>
          <div className="flex gap-6 font-semibold">
            <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
            <Link to="/vote" className="hover:text-yellow-400 transition">Vote</Link>
            <Link to="/results" className="hover:text-yellow-400 transition">Results</Link>
            <Link to="/admin" className="hover:text-yellow-400 transition">Admin</Link>

            {user ? (
              <button onClick={handleLogout} className="hover:text-red-400 transition">
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="hover:text-green-400 transition">Login</Link>
                <Link to="/signup" className="hover:text-green-400 transition">Signup</Link>
              </>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="p-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/vote"
              element={user ? <Vote /> : <Navigate to="/login" />}
            />
            <Route
              path="/results"
              element={user ? <Results /> : <Navigate to="/login" />}
            />
            <Route
              path="/admin"
              element={
                user && user.role === "admin" ? (
                  <Admin />
                ) : (
                  <div className="text-center mt-20 text-red-400 text-xl font-bold">
                    🚫 Access Denied: Admins Only
                  </div>
                )
              }
            />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/signup" element={<Signup setUser={setUser} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
