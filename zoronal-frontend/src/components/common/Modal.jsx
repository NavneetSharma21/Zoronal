import React, { useEffect } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white overflow-hidden rounded-2xl shadow-2xl w-full max-w-md relative animate-fadeIn" onClick={(e) => e.stopPropagation()}>

        {/* Purple blob decoration */}
        <div className="absolute -top-4 -left-2 w-20 h-20 rounded-full bg-purple-700 opacity-90 z-0 pointer-events-none" />
        <div className="absolute -top-2 left-8 w-16 h-16 rounded-full bg-purple-300 opacity-60 z-0 pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors z-50"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <div className="relative z-10 px-6 pt-6 pb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-5 text-center">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
