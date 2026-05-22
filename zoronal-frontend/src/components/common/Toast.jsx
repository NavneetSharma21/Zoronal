import React, { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = {
    success: "bg-green-50 border-green-200 text-green-800",
    error: "bg-red-50 border-red-200 text-red-800",
  };

  return (
    <div className={`fixed top-4 right-4 z-[9999] px-4 py-3 rounded-lg border shadow text-sm font-medium max-w-xs ${colors[type]}`}>
      {message}
    </div>
  );
};

export default Toast;
