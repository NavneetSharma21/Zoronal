import React, { useEffect, useState } from "react";
import CompanyRow from "../components/company/CompanyRow";
import AddCompanyModal from "../components/company/AddCompanyModal";
import Loader from "../components/common/Loader";
import Toast from "../components/common/Toast";
import { useCompanies } from "../hooks/useCompanies";
import { useDebounce } from "../hooks/useDebounce";
import { useSearchParams } from "react-router-dom";

const CompanyListPage = () => {
  // get search from url
  const [searchParams, setSearchParams] = useSearchParams();
  // navbar search
  const globalSearch = searchParams.get("search") || "";
  // location search
  const locationSearch = searchParams.get("location") || "";
  const [cityInput, setCityInput] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const debouncedCity = useDebounce(cityInput, 400);
  const { companies, loading, error, refetch, setParams } = useCompanies();

  useEffect(() => {
    setParams({
      search: globalSearch,      // navbar search
      location: debouncedCity,   // location search
      sortBy
    });
    // update URL params
    const updatedParams = {};

    if (globalSearch) {
      updatedParams.search = globalSearch;
    }

    if (debouncedCity) {
      updatedParams.location = debouncedCity;
    }

    setSearchParams(updatedParams);

  }, [globalSearch,
  debouncedCity,
  sortBy,
  setParams,
  setSearchParams]);


  const handleFind = () => {

    setParams({
      search: globalSearch, // navbar search
      location: cityInput,  // location search
      sortBy
    });

    const updatedParams = {};

    if (globalSearch) {
      updatedParams.search = globalSearch;
    }

    if (cityInput) {
      updatedParams.location = cityInput;
    }

    setSearchParams(updatedParams);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <AddCompanyModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={() => {
          refetch();
          setToast({ message: "Company added successfully!", type: "success" });
        }}
      />

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-end gap-3 mb-5">
          {/* City selector */}
          <div className="flex-1 min-w-[180px]">
            <label className="text-xs text-gray-500 mb-1 block">Select City</label>
            <div className="relative">
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full pl-3 pr-8 py-2 rounded border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-purple-400"
              />
              <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              </svg>
            </div>
          </div>

          {/* Find Company */}
          <button
            onClick={handleFind}
            className="px-5 py-2 rounded-md bg-gradient-to-r from-fuchsia-500 to-purple-700 hover:from-fuchsia-600 hover:to-purple-800 text-white text-sm font-semibold shadow-md transition-all duration-300 mr-10 sm:mr-2"
          >
            Find Company
          </button>

          {/* Add Company */}
          <button
            onClick={() => setShowModal(true)}
className="mr-10 sm:mr-2 px-5 py-2 rounded-md bg-gradient-to-r from-fuchsia-500 to-purple-700 hover:from-fuchsia-600 hover:to-purple-800 text-white text-sm font-semibold shadow-md transition-all duration-300"
          >
            + Add Company
          </button>

          {/* Sort */}
          <div className="flex items-end gap-2 ml-auto">
            <label className="text-xs text-gray-500 mb-1 block self-end">Sort:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-purple-400"
            >
              <option value="">none</option>
              <option value="avg">Rating</option>
              <option value="-1">Newest</option>
              <option value="1">Oldest</option>
            </select>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {loading ? (
            <Loader text="Fetching companies..." />
          ) : error ? (
            <div className="py-10 text-center text-sm text-red-500">{error}</div>
          ) : (
            <>
              {/* Result count */}
              <div className="px-4 sm:px-5 pt-3 pb-1">
                <p className="text-xs text-gray-400">
                  Result Found: <span className="font-semibold text-gray-600">{companies.length}</span>
                </p>
              </div>

              {companies.length === 0 ? (
                <div className="py-16 text-center text-gray-400 text-sm">No companies found.</div>
              ) : (
                  companies.map((company) => (
                    <CompanyRow key={company._id} company={company} />
                  ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyListPage;
