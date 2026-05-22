import React from "react";
import { Link } from "react-router-dom";
const NotFoundPage = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="text-7xl font-black text-purple-100 mb-2">404</div>
      <h1 className="text-xl font-bold text-gray-800 mb-1">Page Not Found</h1>
      <Link to="/" className="text-purple-600 text-sm underline">← Back to Companies</Link>
    </div>
  </div>
);
export default NotFoundPage;
