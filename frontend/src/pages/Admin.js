import { useState, useEffect } from "react";

export default function Admin() {
  const [candidates, setCandidates] = useState([]);
  const [name, setName] = useState("");
  const [party, setParty] = useState("");
  const [img, setImg] = useState("");

  // 📜 Load candidates (function so we can reuse)
  const fetchCandidates = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/candidates");
      const data = await res.json();
      setCandidates(data);
    } catch (err) {
      console.error("Error fetching candidates:", err);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // ➕ Add candidate
  const addCandidate = async () => {
    if (!name || !party || !img) return; // require img
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/candidates", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, party, imageUrl: img }),
      });

      if (!res.ok) throw new Error("Unauthorized or failed to add candidate");

      // ✅ refresh from DB instead of adding locally
      await fetchCandidates();

      // reset form
      setName("");
      setParty("");
      setImg("");
    } catch (err) {
      console.error("Error adding candidate:", err);
    }
  };

  // ❌ Remove candidate
  const removeCandidate = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/candidates/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Unauthorized or failed to delete candidate");

      // ✅ refresh from DB instead of filtering locally
      await fetchCandidates();
    } catch (err) {
      console.error("Error deleting candidate:", err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-5xl font-extrabold text-white text-center mb-12 drop-shadow-lg">
        ⚙️ Admin Panel
      </h2>

      {/* Add Candidate Form */}
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8 mb-14">
        <h3 className="text-2xl font-bold text-white mb-6">➕ Add Candidate</h3>
        <input
          type="text"
          placeholder="Candidate Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-4 mb-4 rounded-xl border bg-white text-black"
        />
        <input
          type="text"
          placeholder="Party"
          value={party}
          onChange={(e) => setParty(e.target.value)}
          className="w-full p-4 mb-6 rounded-xl border bg-white text-black"
        />
        <input
          type="text"
          placeholder="Enter Image URL"
          value={img}
          onChange={(e) => setImg(e.target.value)}
          className="w-full p-4 mb-6 rounded-xl border bg-white text-black"
        />

        <button
          onClick={addCandidate}
          className="w-full bg-green-500 text-white py-3 rounded-xl font-bold"
        >
          ✅ Add Candidate
        </button>
      </div>

      {/* Candidate List */}
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6">🧑‍🤝‍🧑 Current Candidates</h3>
        <ul className="space-y-6">
          {candidates.map((c) => (
            <li
              key={c._id}
              className="flex justify-between items-center bg-white/30 p-5 rounded-xl"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={c.imageUrl}
                  alt={c.name}
                  className="w-12 h-12 rounded-full border-2 border-white"
                />
                <div>
                  <p className="font-semibold text-lg text-white">{c.name}</p>
                  <p className="text-gray-200">{c.party}</p>
                </div>
              </div>
              <button
                onClick={() => removeCandidate(c._id)}
                className="bg-red-500 text-white px-5 py-2 rounded-xl font-semibold"
              >
                ❌ Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
