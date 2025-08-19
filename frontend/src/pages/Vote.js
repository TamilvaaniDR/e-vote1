import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";

export default function Vote() {
  const [candidates, setCandidates] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Protect page: redirect if not logged in
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      navigate("/login"); // 🔒 force login before voting
    } else {
      setUser(JSON.parse(savedUser));
    }
  }, [navigate]);

  // 📥 Fetch candidates from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/candidates")
      .then((res) => res.json())
      .then((data) => setCandidates(data))
      .catch((err) => console.error("Error fetching candidates:", err));
  }, []);

  // 🗳️ Handle Vote
  const handleVote = async () => {
    if (!selected) return;

    try {
      const token = localStorage.getItem("token"); // ⬅️ must be saved during login

      const res = await fetch(`http://localhost:5000/api/candidates/vote/${selected}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ⬅️ send token for auth
        },
      });

      const updatedCandidate = await res.json();

      if (res.status === 400) {
        alert(updatedCandidate.message); // user already voted
        return;
      }

      setCandidates((prev) =>
        prev.map((c) => (c._id === updatedCandidate._id ? updatedCandidate : c))
      );

      // ✅ Save vote to localStorage so Results page can show it
      let localVotes = JSON.parse(localStorage.getItem("votes")) || {};
      localVotes[selected] = (localVotes[selected] || 0) + 1;
      localStorage.setItem("votes", JSON.stringify(localVotes));

      setShowModal(true);
    } catch (err) {
      console.error("Error submitting vote:", err);
    }
  };

  return (
    <div className="space-y-12">
      {/* Greeting Section */}
      {user && (
        <div className="text-center">
          <h2 className="text-4xl font-bold text-yellow-400 drop-shadow-lg mb-2">
            Welcome, {user.username}! 👋
          </h2>
          <p className="text-gray-300">Cast your vote securely below.</p>
        </div>
      )}

      <h2 className="text-5xl font-extrabold text-center text-yellow-300 drop-shadow-lg">
        🗳️ Cast Your Vote
      </h2>

      {/* Candidate Cards */}
      <div className="grid md:grid-cols-3 gap-10">
        {candidates.map((c) => (
          <div
            key={c._id}
            onClick={() => setSelected(c._id)}
            className={`cursor-pointer bg-gradient-to-r from-purple-600/40 to-blue-600/40 
                        backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-2xl transition 
                        transform hover:scale-105 border-4 ${
                          selected === c._id
                            ? "border-yellow-400"
                            : "border-transparent"
                        }`}
          >
            <img
              src={c.imageUrl || `https://i.pravatar.cc/150?u=${c._id}`}
              alt={c.name}
              className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-yellow-300 shadow-md"
            />
            <h3 className="text-2xl font-bold text-center text-yellow-300">
              {c.name}
            </h3>
            <p className="text-gray-200 text-center">{c.party}</p>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="text-center">
        <button
          onClick={handleVote}
          disabled={!selected}
          className={`px-12 py-4 rounded-2xl font-bold shadow-xl transition transform hover:scale-105 ${
            selected
              ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:brightness-110"
              : "bg-gray-700 text-gray-500 cursor-not-allowed"
          }`}
        >
          Submit Vote
        </button>
      </div>

      {/* Confirmation Modal */}
      {showModal && selected && (
        <Modal
          title="✅ Vote Submitted!"
          message={`Your vote for ${
            candidates.find((c) => c._id === selected)?.name
          } has been securely recorded. Thank you for participating, ${
            user?.username
          }!`}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
