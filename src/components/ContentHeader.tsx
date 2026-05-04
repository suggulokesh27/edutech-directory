import React from "react";
import Autocomplete from "./ui/Autocomplete";

interface Props {
  search: string;
  setSearch: (val: string) => void;

  category: string;
  setCategory: (val: string) => void;

  instructor: string;
  setInstructor: (val: string) => void;

  sort: string;
  setSort: (val: string) => void;

  categories: string[];
  instructors: string[];

  onClear: () => void;
}

const ContentHeader: React.FC<Props> = ({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  instructor,
  setInstructor,
  categories,
  instructors,
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md mb-6">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-5">Course Directory</h2>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* 🔍 Search */}
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-10 py-2 rounded-lg bg-gray-50 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Search Icon */}
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>

          {/* Clear Button */}
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category */}
        <Autocomplete
          label="Select category..."
          value={category}
          options={categories}
          onChange={setCategory}
        />

        {/* Instructor */}
        <Autocomplete
          label="Select instructor..."
          value={instructor}
          options={instructors}
          onChange={setInstructor}
        />

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-gray-50 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Sort By</option>
          <option value="name">Name (A-Z)</option>
          <option value="rating">Rating (High → Low)</option>
        </select>
      </div>
    </div>
  );
};

export default ContentHeader;