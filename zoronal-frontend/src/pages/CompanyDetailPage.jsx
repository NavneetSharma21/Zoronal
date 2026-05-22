import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCompany } from "../hooks/useCompanies";
import { useReviews } from "../hooks/useReviews";
import ReviewRow from "../components/review/ReviewRow";
import AddReviewModal from "../components/review/AddReviewModal";
import StarRating from "../components/common/StarRating";
import Loader from "../components/common/Loader";
import Toast from "../components/common/Toast";
import { getInitials, getAvatarColor, formatDate } from "../utils/helpers";

const LOGO_COLORS = ["#1a1a2e","#16213e","#0f3460","#2d6a4f","#e76f51","#264653","#7209b7"];

const CompanyDetailPage = () => {
  const { id } = useParams();
  const { company, loading: cLoading, error: cError } = useCompany(id);
  const { reviews, loading: rLoading, averageRating, refetch, setParams, handleLike } = useReviews(id);
  const [showModal, setShowModal] = useState(false);
  const [sortBy, setSortBy] = useState("-createdAt");
  const [toast, setToast] = useState(null);

  const handleSort = (v) => { setSortBy(v); setParams({ sortBy: v }); };

  if (cLoading) return <Loader text="Loading..." />;
  if (cError || !company) return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <p className="text-red-500 text-sm">{cError || "Company not found."}</p>
      <Link to="/" className="text-purple-600 text-sm underline mt-2 block">← Back</Link>
    </div>
  );

  const { companyName, image, location, city, foundedOn, createdAt, description } = company;
  const colorIdx = companyName.charCodeAt(0) % LOGO_COLORS.length;
  const bgColor = LOGO_COLORS[colorIdx];
  const dateStr = foundedOn
    ? `Founded on ${formatDate(foundedOn)}`
    : `Reg. Date  ${formatDate(createdAt) || "01-01-2016"}`;
    
  return (
    <div className="min-h-screen bg-gray-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <AddReviewModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        companyId={id}
        onSuccess={() => {
          refetch();
          setToast({ message: "Review added!", type: "success" });
        }}
      />

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-4">
          <Link to="/" className="hover:text-purple-600 transition-colors">Companies</Link>
          <span>/</span>
          <span className="text-gray-600 font-medium truncate max-w-[200px]">{name}</span>
        </nav>

        {/* Company Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Company Header */}
          <div className="px-4 sm:px-5 pt-5 pb-4 flex items-start gap-4 border-b border-gray-100">
            {/* Logo */}
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 overflow-hidden"
              style={{ backgroundColor: image ? "transparent" : bgColor }}
            >
              {image
                ? <img src={image} alt={companyName} className="w-full h-full object-cover rounded-xl"/>
                : <span className="text-sm font-bold">{getInitials(companyName)}</span>
              }
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-gray-800 leading-tight">{companyName}</h1>
              <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 truncate">
                <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                </svg>
                <span className="truncate">{location || city || "N/A"}</span>
              </p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <StarRating value={Math.round(averageRating)} readOnly size="sm"/>
                <span className="text-xs font-semibold text-gray-600">{Number(averageRating).toFixed(1)}</span>
                <span className="text-xs text-gray-400">{reviews.length} Reviews</span>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <span className="text-xs text-gray-400 hidden sm:block whitespace-nowrap">{dateStr}</span>
              <button
                onClick={() => setShowModal(true)}
                className="px-3 py-1.5 rounded bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                + Add Review
              </button>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="px-4 sm:px-5">
            {/* Sort bar */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <p className="text-xs text-gray-400">
                Result Found: <span className="font-semibold text-gray-600">{reviews.length}</span>
              </p>
            </div>

            {rLoading ? (
              <Loader text="Loading reviews..." />
            ) : reviews.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-gray-400 text-sm mb-3">No reviews yet.</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="px-4 py-2 rounded bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 transition-colors"
                >
                  + Add Review
                </button>
              </div>
            ) : (
              <div>
                {reviews.map((review) => (
                  <ReviewRow key={review._id} review={review} onLike={handleLike} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetailPage;
