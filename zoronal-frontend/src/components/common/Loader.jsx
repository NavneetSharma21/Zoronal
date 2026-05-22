import React from "react";
const Loader = ({ text = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3">
    <div className="w-8 h-8 border-3 border-purple-100 border-t-purple-600 rounded-full animate-spin border-[3px]" />
    <p className="text-gray-400 text-sm">{text}</p>
  </div>
);
export default Loader;
