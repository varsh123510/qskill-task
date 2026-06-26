import { useState, useCallback, useEffect } from "react";

export default function RandomString() {
  const [length, setLength] = useState(12);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  const generateString = useCallback(() => {
    let charset = "";
    if (includeUpper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) charset += "0123456789";
    if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!charset) {
      setResult("⚠️ Select at least one character type!");
      return;
    }

    let str = "";
    for (let i = 0; i < length; i++) {
      str += charset[Math.floor(Math.random() * charset.length)];
    }
    setResult(str);
    setHistory((prev) => [str, ...prev.slice(0, 4)]);
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const CheckBox = ({ label, checked, onChange }) => (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="accent-pink-500 w-4 h-4"
      />
      <span className="text-gray-300 text-sm">{label}</span>
    </label>
  );

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-pink-400 mb-2">🎲 Random String Generator</h1>
      <p className="text-gray-400 mb-8">Generate secure random strings instantly</p>

      {/* Result */}
      <div className="bg-gray-800 border border-pink-700 rounded-xl p-4 flex items-center justify-between gap-4 mb-6 min-h-[64px]">
        <span className="text-white font-mono text-lg break-all">{result}</span>
        <button
          onClick={handleCopy}
          className="shrink-0 text-xs border border-gray-600 hover:border-pink-500 text-gray-400 hover:text-white px-3 py-1 rounded-lg transition"
        >
          {copied ? "✅ Copied!" : "Copy"}
        </button>
      </div>

      {/* Length Slider */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Length</span>
          <span className="text-pink-400 font-bold text-lg">{length}</span>
        </div>
        <input
          type="range"
          min={4}
          max={64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-pink-500"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>4</span>
          <span>64</span>
        </div>
      </div>

      {/* Checkboxes */}
      <div className="grid grid-cols-2 gap-4 mb-8 bg-gray-900 border border-gray-700 rounded-xl p-4">
        <CheckBox label="Uppercase (A-Z)" checked={includeUpper} onChange={setIncludeUpper} />
        <CheckBox label="Lowercase (a-z)" checked={includeLower} onChange={setIncludeLower} />
        <CheckBox label="Numbers (0-9)" checked={includeNumbers} onChange={setIncludeNumbers} />
        <CheckBox label="Symbols (!@#...)" checked={includeSymbols} onChange={setIncludeSymbols} />
      </div>

      {/* Generate Button */}
      <button
        onClick={generateString}
        className="w-full bg-pink-600 hover:bg-pink-700 active:scale-95 text-white font-bold py-3 rounded-xl transition text-lg"
      >
        🎲 Generate New String
      </button>

      {/* History */}
      {history.length > 1 && (
        <div className="mt-8">
          <p className="text-gray-500 text-sm mb-3">Recent generations:</p>
          <div className="flex flex-col gap-2">
            {history.slice(1).map((h, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 font-mono text-gray-400 text-sm break-all"
              >
                {h}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
