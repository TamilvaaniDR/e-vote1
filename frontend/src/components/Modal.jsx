export default function Modal({ title, message, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
      <div className="bg-gradient-to-r from-purple-700 to-blue-700 text-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-fadeIn">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-4 text-yellow-300 drop-shadow">
          {title}
        </h2>

        {/* Message */}
        <p className="text-gray-200 mb-6">{message}</p>

        {/* Close Button */}
        <div className="text-center">
          <button
            onClick={onClose}
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold shadow-lg transition transform hover:scale-105"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
