import { useState } from "react";

const API_KEY = "YOUR_RAPIDAPI_KEY_HERE"; // 🔴 Replace with your RapidAPI key

const LANGUAGES = [
  { code: "ta", name: "Tamil" },
  { code: "hi", name: "Hindi" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "es", name: "Spanish" },
  { code: "ja", name: "Japanese" },
  { code: "ar", name: "Arabic" },
  { code: "zh-Hans", name: "Chinese" },
  { code: "ko", name: "Korean" },
  { code: "ru", name: "Russian" },
  { code: "pt", name: "Portuguese" },
  { code: "it", name: "Italian" },
];

export default function Translator() {
  const [inputText, setInputText] = useState("");
  const [targetLang, setTargetLang] = useState("ta");
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError("");
    setTranslated("");

    try {
      const response = await fetch(
        `https://microsoft-translator-text.p.rapidapi.com/translate?api-version=3.0&from=en&to%5B0%5D=${targetLang}`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "X-RapidAPI-Key": API_KEY,
            "X-RapidAPI-Host": "microsoft-translator-text.p.rapidapi.com",
          },
          body: JSON.stringify([{ Text: inputText }]),
        }
      );
      const data = await response.json();
      setTranslated(data[0]?.translations[0]?.text || "No result returned.");
    } catch (err) {
      setError("Translation failed. Check your API key or internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(translated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-purple-400 mb-2">🌐 Text Translator</h1>
      <p className="text-gray-400 mb-8">Translate English text to your favourite language</p>

      <textarea
        className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:border-purple-500 transition"
        rows={4}
        placeholder="Type English text here..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <div className="flex flex-wrap items-center gap-4 mt-4">
        <label className="text-gray-400 text-sm">Translate to:</label>
        <select
          className="bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleTranslate}
          disabled={loading || !inputText.trim()}
          className="ml-auto bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-2 rounded-lg transition"
        >
          {loading ? "Translating..." : "Translate →"}
        </button>
      </div>

      {error && (
        <div className="mt-6 bg-red-900/40 border border-red-600 rounded-xl p-4 text-red-300">
          {error}
        </div>
      )}

      {translated && (
        <div className="mt-6 bg-gray-800 border border-purple-700 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="text-purple-400 text-sm font-semibold">Translation</span>
            <button
              onClick={handleCopy}
              className="text-xs text-gray-400 hover:text-white border border-gray-600 px-3 py-1 rounded-lg transition"
            >
              {copied ? "✅ Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-white text-lg leading-relaxed">{translated}</p>
        </div>
      )}
    </div>
  );
}
