import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950 text-white">
        <nav className="bg-gray-900 border-b border-purple-800 px-6 py-4 flex gap-6 items-center">
          <span className="text-purple-400 font-bold text-xl mr-auto">⚡ QSkill App</span>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-semibold border-b-2 border-purple-400 pb-1"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/translator"
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-semibold border-b-2 border-purple-400 pb-1"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Translator
          </NavLink>
          <NavLink
            to="/random-string"
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-semibold border-b-2 border-purple-400 pb-1"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Random String
          </NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translator" element={<Translator />} />
          <Route path="/random-string" element={<RandomString />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
