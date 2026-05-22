import React, { useState } from "react";
import { reviewAPI } from "../../api";
import StarRating from "../common/StarRating";

const ReviewForm = ({ companyId, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    subject: "",
    reviewText: "",
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.rating === 0) {
      setError("Please select a rating.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await reviewAPI.createReview(companyId, form);
      onSuccess && onSuccess();
      setForm({ fullName: "", subject: "", reviewText: "", rating: 0 });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white";
  const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800 mb-5">Write a Review</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        {/* Rating */}
        <div>
          <label className={labelClass}>
            Your Rating <span className="text-red-500">*</span>
          </label>
          <StarRating
            value={form.rating}
            onChange={(val) => setForm((p) => ({ ...p, rating: val }))}
            size="lg"
          />
        </div>

        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" className={labelClass}>
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            placeholder="Brief summary of your review"
            value={form.subject}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Review Text */}
        <div>
          <label htmlFor="reviewText" className={labelClass}>
            Review <span className="text-red-500">*</span>
          </label>
          <textarea
            id="reviewText"
            name="reviewText"
            required
            rows={4}
            placeholder="Share your experience with this company..."
            value={form.reviewText}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-5 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-5 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Review"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
