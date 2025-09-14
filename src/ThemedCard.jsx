import React from "react";

export default function ThemedCard() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Themed Component</h1>
      <p className="text-lg">
        This component adapts to the selected theme using a Higher Order Component (HOC) and Tailwind CSS.
      </p>
    </div>
  );
}
