import React, { useState } from "react";
import Modal from "../common/Modal";
import { companyAPI } from "../../api";

const inputCls =
  "w-full px-3 py-2 rounded border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400 bg-white";

const AddCompanyModal = ({ isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    location: "",
    foundedOn: "",
    city: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // validation errors
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // clear field error
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // validate form
  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Company name is required";
    } else if (form.name.trim().length < 3) {
      newErrors.name = "Minimum 3 characters required";
    }

    if (!form.location.trim()) {
      newErrors.location = "Location is required";
    } else if (form.location.trim().length < 3) {
      newErrors.location = "Minimum 3 characters required";
    }

    if (!form.foundedOn) {
      newErrors.foundedOn = "Founded date is required";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    } else if (form.city.trim().length < 2) {
      newErrors.city = "Minimum 2 characters required";
    }

    if (!form.image) {
      newErrors.image = "Company logo is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // validate
    if (!validateForm()) return;
    setLoading(true);

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      await companyAPI.createCompany(fd);
      onSuccess && onSuccess();
      onClose();
      setForm({
        name: "",
        location: "",
        foundedOn: "",
        city: "",
        image: null,
      });

    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to add company."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Company">

      <form onSubmit={handleSubmit} className="space-y-3">
        {error && (
          <p className="text-red-500 text-xs text-center">
            {error}
          </p>
        )}

        {/* Company Name */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Company name
          </label>

          <input
            name="name"
            placeholder="Title..."
            value={form.name}
            onChange={handleChange}
            className={inputCls}
          />

          {errors.name && (
            <p className="text-red-500 text-xs mt-1">
              {errors.name}
            </p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Location
          </label>

          <div className="relative">

            <input
              name="location"
              placeholder="Select Location"
              value={form.location}
              onChange={handleChange}
              className={`${inputCls} pr-8`}
            />

            <svg
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 drop-shadow-[0_2px_6px_rgba(168,85,247,0.5)]"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="purpleGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#d946ef" />
                  <stop offset="50%" stopColor="#a21caf" />
                  <stop offset="100%" stopColor="#4338ca" />
                </linearGradient>
              </defs>

              <path
                d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z"
                fill="url(#purpleGradient)"
              />
            </svg>
          </div>

          {errors.location && (
            <p className="text-red-500 text-xs mt-1">
              {errors.location}
            </p>
          )}
        </div>

        {/* Founded On */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Founded on
          </label>

          <div className="relative">

            <input
              type="date"
              name="foundedOn"
              placeholder="dd/mm/yyyy"
              value={form.foundedOn}
              onChange={handleChange}
              className={`${inputCls} pr-8`}
            />

            <svg
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>

          {errors.foundedOn && (
            <p className="text-red-500 text-xs mt-1">
              {errors.foundedOn}
            </p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            City
          </label>

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className={inputCls}
          />

          {errors.city && (
            <p className="text-red-500 text-xs mt-1">
              {errors.city}
            </p>
          )}
        </div>

        {/* Image */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Company Logo
          </label>

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className={inputCls}
          />

          {errors.image && (
            <p className="text-red-500 text-xs mt-1">
              {errors.image}
            </p>
          )}

          {form.image instanceof File && (
            <div className="mt-2">
              <img
                src={URL.createObjectURL(form.image)}
                alt="Preview"
                className="w-16 h-16 rounded-lg object-cover border"
              />
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2">

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-fuchsia-500 to-purple-700 hover:from-fuchsia-600 hover:to-purple-800 text-white text-sm font-semibold shadow-md transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
          >

            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </>
            ) : (
              "Save"
            )}

          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddCompanyModal;