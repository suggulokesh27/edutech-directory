import React from "react";
import type { Course } from "../types/course";

interface Props {
  course: Course;
}

const CourseCard: React.FC<Props> = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      
      <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2">
        {course.name}
      </h3>

      <div className="space-y-1 text-sm text-gray-600">
        <p className="flex items-center gap-2">
          <span>👨‍🏫</span> {course.instructor}
        </p>
        <p className="flex items-center gap-2">
          <span>⏳</span> {course.duration}
        </p>
      </div>

      <div className="mt-3">
        <span className="inline-block bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
          {course.category}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        
        <div className="flex items-center gap-1 bg-yellow-50 text-yellow-600 px-2 py-1 rounded-md text-sm font-medium">
          ⭐ {course.rating}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;