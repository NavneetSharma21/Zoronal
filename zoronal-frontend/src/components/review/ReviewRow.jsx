import React from "react";
import StarRating from "../common/StarRating";
import { getInitials, getAvatarColor, formatDate } from "../../utils/helpers";

const ReviewRow = ({ review, onLike }) => {
  const { _id, fullName, subject, reviewText, rating, likes = 0, createdAt } = review;
  return (
    <div className="py-4 border-b border-gray-100 last:border-b-0">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 overflow-hidden"
          style={{ backgroundColor: getAvatarColor(fullName) }}
        >
          {getInitials(fullName)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-gray-800">{fullName}</p>
              <p className="text-xs text-gray-400">{formatDate(createdAt)}</p>
            </div>
            <StarRating value={Math.round(rating)} readOnly size="sm" />
          </div>
          {subject && <p className="text-sm font-medium text-gray-700 mt-1">{subject}</p>}
          {reviewText && <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">{reviewText}</p>}

          {/* Like / Share */}
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={() => onLike && onLike(_id)}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-purple-600 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>
              </svg>
              {likes > 0 ? `${likes} Helpful` : "Helpful"}
            </button>
            <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-purple-600 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
              </svg>
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewRow;
