"use client";

import { ArrowLeft } from "lucide-react";

const LeftArrowButton = () => {
  const handleClick = () => {
    window.history.back();
  };

  return (
    <button onClick={handleClick} className="p-2 rounded hover:bg-gray-100">
      <ArrowLeft className="w-5 h-5 text-gray-800" />
    </button>
  );
};

const Header = () => {
  return (
    <header className="bg-white border-b border-[color:var(--border)]">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          <LeftArrowButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
