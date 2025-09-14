import React from "react";

export function withTheme(Component, theme) {
  return function Themed(props) {
    const themeClasses =
      theme === "light"
        ? "bg-white text-gray-900 shadow-lg"
        : "bg-gray-800 text-yellow-400 shadow-xl";

    return (
      <div className={`p-8 rounded-lg transition-colors duration-500 ${themeClasses}`}>
        <Component {...props} />
      </div>
    );
  };
}

