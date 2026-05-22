// This page is kept for direct route access, but Add Company is modal-based as per Figma
import React from "react";
import { Link } from "react-router-dom";

const AddCompanyPage = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <p className="text-gray-500 text-sm mb-4">Add Company is available as a modal from the company listing.</p>
      <Link to="/" className="px-4 py-2 rounded bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 transition-colors">
        ← Go to Companies
      </Link>
    </div>
  </div>
);

export default AddCompanyPage;
