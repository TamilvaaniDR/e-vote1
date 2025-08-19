import { useState, useEffect } from "react";

export default function Results() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch candidates with votes from backend
  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/candidates");
        let data = await res.json();

        // ✅ Merge backend votes with localStorage votes
        const localVotes = JSON.parse(localStorage.getItem("votes")) || {};
        data = data.map((c) => ({
          ...c,
          votes: (c.votes || 0) + (localVotes[c._id] || 0),
        }));

        setCandidates(data);
      } catch (err) {
        console.error("Error fetching candidates:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
    const interval = setInterval(fetchResults, 5000);
    return () => clearInterval(interval);
  }, []);

  const totalVotes = candidates.reduce((sum, c) => sum + (c.votes || 0), 0);

  // Optional: gradient colors for bars
  const colors = [
    "from-blue-400 to-blue-600",
    "from-red-400 to-red-600",
    "from-green-400 to-green-600",
    "from-yellow-400 to-yellow-600",
    "from-purple-400 to-purple-600",
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl font-bold text-white">Loading results...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-5xl font-extrabold text-white mb-12 text-center drop-shadow-lg">
        📊 Election Results
      </h2>

      <div className="space-y-8">
        {candidates.map((c, index) => {
          const votes = c.votes || 0; // ⬅️ fallback to 0 if missing
          const percentage = totalVotes ? ((votes / totalVotes) * 100).toFixed(1) : 0;
          return (
            <div
              key={c._id}
              className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-xl hover:scale-[1.02] transition transform"
            >
              <div className="flex justify-between mb-3 items-center">
                <div className="flex items-center space-x-4">
                  <img
                    src={c.imageUrl || `https://i.pravatar.cc/50?u=${c._id}`}
                    alt={c.name}
                    className="w-12 h-12 rounded-full border-2 border-white"
                  />
                  <h3 className="font-bold text-2xl text-white drop-shadow">{c.name}</h3>
                </div>
                <span className="font-semibold text-white drop-shadow">
                  {votes} votes ({percentage}%)
                </span>
              </div>
              <div className="w-full bg-gray-300/40 rounded-full h-8 overflow-hidden">
                <div
                  className={`bg-gradient-to-r ${colors[index % colors.length]} h-8 flex items-center justify-end pr-3 text-sm font-bold text-white shadow-inner`}
                  style={{ width: `${percentage}%` }}
                >
                  {percentage}%
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Votes */}
      <div className="mt-14 text-center">
        <p className="text-xl font-bold text-white drop-shadow">
          🗳️ Total Votes Cast:{" "}
          <span className="text-yellow-300">{totalVotes}</span>
        </p>
      </div>
    </div>
  );
}
