import React from 'react';

const StatsCard = ({ label, value, variant = 'default' }) => {
  const variantStyles = {
    default: 'text-gray-700',
    completed: 'text-gray-700',
    overdue: 'text-red-600',
    progress: 'text-yellow-600',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </div>
      <div className={`text-3xl font-semibold ${variantStyles[variant]}`}>
        {value}
      </div>
    </div>
  );
};

export default StatsCard;
