import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/?search=${search}`);
    }
  };

  return (
  <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center">
          <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
          </svg>
        </div>
        <span className="text-base font-semibold text-gray-800 tracking-tight">
          Review<span className="text-purple-600 font-bold">&amp;RATE</span>
        </span>
      </Link>

      {/* Search */}
      <div className="flex-1 max-w-xs relative hidden sm:block">
         <input
            type="text"
            placeholder="Search company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="w-full pl-3 pr-9 py-1.5 rounded border border-gray-300 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
          />
        <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>

      {/* Auth buttons */}
      <div className="flex items-center gap-2">
        <button className="text-sm text-gray-700 hover:text-purple-600 font-medium px-3 py-1.5 rounded hover:bg-purple-50 transition-colors">SignUp</button>
        <button className="text-sm text-gray-700 hover:text-purple-600 font-medium px-3 py-1.5 rounded hover:bg-purple-50 transition-colors">Login</button>
      </div>
    </div>
  </nav>
  )
};

export default Navbar;
