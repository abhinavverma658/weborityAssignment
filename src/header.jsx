import React from "react";

function Header() {
  return (
    <header className="fade-on-scroll">
      <div className="p-3 py-4 flex justify-center items-center gap-[1000px]">
        <div>
          <img src="/src/assets/logo.svg" alt="logo" className="inline" />
        </div>
        <div>
          <button className="bg-[#181C32] border-2 rounded-xl text-white px-4 py-2">
            Download App
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
