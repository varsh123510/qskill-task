import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "🌐 Text Translator",
      desc: "Translate English text into any language using RapidAPI.",
      route: "/translator",
      color: "from-purple-700 to-purple-900",
    },
    {
      title: "🎲 Random String Generator",
      desc: "Generate random strings with custom length and character sets.",
      route: "/random-string",
      color: "from-pink-700 to-pink-900",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 text-center">
      <h1 className="text-4xl font-bold text-white mb-2">QSkill Internship</h1>
      <p className="text-gray-400 mb-10 text-lg">Slab 1 — React + Tailwind Projects</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {cards.map((card) => (
          <div
            key={card.route}
            onClick={() => navigate(card.route)}
            className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 cursor-pointer hover:scale-105 transition-transform shadow-lg text-left`}
          >
            <h2 className="text-xl font-bold mb-2">{card.title}</h2>
            <p className="text-gray-200 text-sm">{card.desc}</p>
            <button className="mt-4 bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition">
              Open →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
