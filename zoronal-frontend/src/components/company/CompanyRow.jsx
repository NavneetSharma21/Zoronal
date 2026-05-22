import React from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "../common/StarRating";
import { getInitials, getAvatarColor, formatDate } from "../../utils/helpers";

// Logo color palettes matching the Figma (dark bg logos)
const LOGO_COLORS = ["#1a1a2e", "#16213e", "#0f3460", "#2d6a4f", "#e76f51", "#264653", "#7209b7"];

const CompanyRow = ({ company }) => {
  const navigate = useNavigate();
  const { _id, companyName, image, location, city, foundedOn, createdAt, averageRating = 4.5, reviewCount } = company;
  
  const initials = getInitials(companyName);
  const colorIdx = companyName.charCodeAt(0) % LOGO_COLORS.length;
  const bgColor = LOGO_COLORS[colorIdx];

  const dateLabel = foundedOn
      ? `Founded on ${formatDate(foundedOn)}`
      : `Reg. Date  ${formatDate(createdAt) || "01-01-2016"}`;

  return (
    <div className="flex items-center gap-3 py-4 px-4 sm:px-5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
      {/* Logo */}
      <div
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 overflow-hidden"
        style={{ backgroundColor: image ? "transparent" : bgColor }}
      >
        {image
          ? <img src={image} alt={companyName} className="w-full h-full object-cover rounded-xl" />
          : <span className="text-sm font-bold tracking-wide">{initials}</span>
        }
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm sm:text-base font-semibold text-gray-800 truncate">{companyName}</h3>
        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 truncate">
          <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
          <span className="truncate">{location || city || "N/A"}</span>
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <StarRating value={Math.round(averageRating)} readOnly size="sm" />
          <span className="text-xs font-medium text-gray-600">{Number(averageRating).toFixed(1)}</span>
          {reviewCount != null && (
            <span className="text-xs text-gray-400">{reviewCount} Reviews</span>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span className="text-xs text-gray-400 whitespace-nowrap hidden sm:block">{dateLabel}</span>
        <button
          onClick={() => navigate(`/companies/${_id}`)}
          className="px-3 py-1.5 rounded bg-gray-800 hover:bg-gray-900 text-white text-xs font-medium transition-colors whitespace-nowrap"
        >
          Detail Review
        </button>
      </div>
    </div>
  );
};

export default CompanyRow;
