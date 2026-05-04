import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold text-blue-600">
          Frontline Media
        </h1>
      </div>
    </header>
  );
};

export default Header;