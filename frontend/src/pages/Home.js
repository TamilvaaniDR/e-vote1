import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-700" />
        <div className="relative px-6 py-16 md:px-12 text-center text-white">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            🗳️ Online E-Voting
          </h2>
          <p className="text-lg md:text-xl opacity-95 mb-10 max-w-2xl mx-auto">
            A secure, transparent, and easy way to cast your vote online.
            Experience modern digital democracy at your fingertips.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link
              to="/vote"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 md:px-10 py-3 md:py-4 rounded-2xl shadow-xl transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300"
            >
              Vote Now
            </Link>
            <Link
              to="/results"
              className="bg-white hover:bg-gray-100 text-blue-800 font-bold px-8 md:px-10 py-3 md:py-4 rounded-2xl shadow-xl transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/60"
            >
              View Results
            </Link>
            <Link
              to="/login"
              className="bg-green-400 hover:bg-green-500 text-black font-bold px-10 py-4 rounded-2xl shadow-xl transform hover:scale-105 transition duration-300"
            >
              Login
            </Link>
          </div>

          {/* Small trust badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <span className="bg-white/15 px-3 py-1.5 rounded-full">🔒 Encrypted</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">🧾 Verifiable</span>
            <span className="bg-white/15 px-3 py-1.5 rounded-full">⚡ Fast & Simple</span>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl transition-transform duration-200 hover:scale-105 border border-white/25">
          <h3 className="text-2xl md:text-3xl font-bold text-yellow-300 mb-3">🔒 Secure</h3>
          <p className="text-gray-100">
            Votes are <span className="font-semibold">encrypted</span> and protected.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl transition-transform duration-200 hover:scale-105 border border-white/25">
          <h3 className="text-2xl md:text-3xl font-bold text-yellow-300 mb-3">🌍 Transparent</h3>
          <p className="text-gray-100">
            Real-time results ensure <span className="font-semibold">fairness</span> for all.
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl transition-transform duration-200 hover:scale-105 border border-white/25">
          <h3 className="text-2xl md:text-3xl font-bold text-yellow-300 mb-3">⚡ Easy</h3>
          <p className="text-gray-100">
            Cast your vote in a few clicks — fast, intuitive, modern.
          </p>
        </div>
      </section>

      {/* Extra Section */}
      <section className="text-center space-y-6">
        <h3 className="text-3xl md:text-4xl font-extrabold text-white">
          Why Choose E-Voting?
        </h3>
        <p className="text-gray-200 max-w-3xl mx-auto">
          Our system is designed to ensure fairness, transparency, and accessibility.
          Whether you're an individual, an organization, or a community, E-Voting
          gives everyone an equal voice.
        </p>
      </section>
    </div>
  );
}
