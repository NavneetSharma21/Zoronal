import React from "react";
const EmptyState = ({ title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <p className="text-gray-800 font-medium mb-1">{title}</p>
    {description && <p className="text-gray-400 text-sm mb-4">{description}</p>}
    {action}
  </div>
);
export default EmptyState;
