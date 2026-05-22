import React from "react";

const StarRating = ({ value = 0, onChange, size = "md", readOnly = false }) => {
  const sizeMap = { sm: "w-3.5 h-3.5", md: "w-5 h-5", lg: "w-6 h-6" };
  const s = sizeMap[size] || sizeMap.md;
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange && onChange(star)}
          className={`${s} ${!readOnly ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"}`}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill={star <= value ? "#F59E0B" : "none"}
              stroke={star <= value ? "#F59E0B" : "#D1D5DB"}
              strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </button>
      ))}
    </div>
  );
};

export default StarRating;
