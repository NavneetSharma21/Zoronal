import React, { useState } from "react";
import Modal from "../common/Modal";
import StarRating from "../common/StarRating";
import { reviewAPI } from "../../api";

const RATING_LABELS = { 1: "Poor", 2: "Fair", 3: "Good", 4: "Satisfied", 5: "Excellent" };

const inputCls = "w-full px-3 py-2 rounded border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-purple-400 focus:border-purple-400 bg-white";

const AddReviewModal = ({ isOpen, onClose, companyId, onSuccess }) => {
  const [form, setForm] = useState({ fullName: "", subject: "", reviewText: "", rating: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) { setError("Please select a rating."); return; }
    setError(null);
    setLoading(true);
    try {
      await reviewAPI.createReview(companyId, form);
      onSuccess && onSuccess();
      onClose();
      setForm({ fullName: "", subject: "", reviewText: "", rating: 0 });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Review">
      <form onSubmit={handleSubmit} className="space-y-3">
        {error && <p className="text-red-500 text-xs text-center">{error}</p>}

        <div>
          <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
          <input name="fullName" required placeholder="Enter" value={form.fullName} onChange={handleChange} className={inputCls} />
        </div>

        <div>
          <label className="text-xs text-gray-500 mb-1 block">Subject</label>
          <input name="subject" required placeholder="Enter" value={form.subject} onChange={handleChange} className={inputCls} />
        </div>

        <div>
          <label className="text-xs text-gray-500 mb-1 block">Enter your Review</label>
          <textarea
            name="reviewText" required rows={3}
            placeholder="Description"
            value={form.reviewText} onChange={handleChange}
            className={`${inputCls} resize-none`}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-800 mb-2 block">Rating</label>
          <div className="flex items-center gap-3">
            <StarRating value={form.rating} onChange={(v) => setForm(p => ({ ...p, rating: v }))} size="lg" />
            {form.rating > 0 && (
              <span className="text-sm text-gray-500">{RATING_LABELS[form.rating]}</span>
            )}
          </div>
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : "Save"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddReviewModal;
