// components/pages/WelcomeHero.jsx
export const WelcomeHero = ({ userName }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-5xl font-bold text-white mb-4">Welcome Back, {userName}!</h1>
      <p className="text-xl text-gray-300 mb-2">
        Building great habits starts young! Keep up the amazing work!
      </p>
      <div className="flex gap-4 mt-6">
        <button className="bg-white text-blue-600 py-2 px-6 rounded-full font-semibold hover:bg-blue-100 transition">
          Start Learning
        </button>
        <button className="border border-white text-white py-2 px-6 rounded-full font-semibold hover:bg-gray-800 transition">
          Go Premium
        </button>
      </div>
    </div>
  );
};
