import React, { useState } from "react";
import ThemedCard from "./ThemedCard";
import { withTheme } from "./withTheme";

export default function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const ThemedComponent = withTheme(ThemedCard, theme);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${theme === "light" ? "bg-gray-100" : "bg-gray-900"}`}>
      <button
        onClick={toggleTheme}
        className={`mb-8 px-6 py-2 rounded font-semibold transition-colors duration-300 ${
          theme === "light" ? "bg-gray-800 text-white hover:bg-gray-700" : "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
        }`}
      >
        Toggle Theme
      </button>
      <ThemedComponent />
    </div>
  );
}


