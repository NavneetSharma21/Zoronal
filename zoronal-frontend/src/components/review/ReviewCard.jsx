import React from "react";
import StarRating from "../common/StarRating";
import { getInitials, getAvatarColor, formatDate } from "../../utils/helpers";

const ReviewCard = ({ review, onLike }) => {
  const { _id, fullName, subject, reviewText, rating, likes = 0, createdAt } = review;
  const initials = getInitials(fullName);
  const avatarColor = getAvatarColor(fullName);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
            style={{ backgroundColor: avatarColor }}
          >
            {initials}
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">{fullName}</p>
            <p className="text-xs text-slate-400">{formatDate(createdAt)}</p>
          </div>
        </div>
        <StarRating value={rating} readOnly size="sm" />
      </div>

      {/* Subject */}
      {subject && (
        <h4 className="mt-3 font-semibold text-slate-800 text-sm">{subject}</h4>
      )}

      {/* Text */}
      {reviewText && (
        <p className="mt-2 text-slate-600 text-sm leading-relaxed">{reviewText}</p>
      )}

      {/* Footer actions */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-4">
        <button
          onClick={() => onLike && onLike(_id)}
          className="flex items-center gap-1.5 text-slate-400 hover:text-indigo-600 transition-colors text-xs font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
            />
          </svg>
          {likes > 0 && <span>{likes}</span>} Helpful
        </button>
        <button className="flex items-center gap-1.5 text-slate-400 hover:text-indigo-600 transition-colors text-xs font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          Share
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
