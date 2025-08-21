import React from "react";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="relative w-24 h-24">
        {/* Glowing blue spinning ring */}
        <div className="absolute inset-0 rounded-full border-[6px] border-pink-700 border-t-transparent animate-spin" />

        {/* Center pulsing dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-purple-500 animate-ping shadow-md shadow-blue-300/60" />
        </div>
      </div>
    </div>
  );
}
