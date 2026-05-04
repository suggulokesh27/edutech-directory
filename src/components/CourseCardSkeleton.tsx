import React from "react";

const CourseCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm animate-pulse">
      
      {/* Title */}
      <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
      <div className="h-5 bg-gray-200 rounded w-1/2 mb-4"></div>

      {/* Instructor & Duration */}
      <div className="space-y-2 mb-3">
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>

      {/* Category */}
      <div className="h-6 bg-gray-200 rounded-full w-24 mb-4"></div>

      {/* Footer */}
      <div className="flex justify-between items-center">
        <div className="h-6 bg-gray-200 rounded w-12"></div>
      </div>
    </div>
  );
};

export default CourseCardSkeleton;