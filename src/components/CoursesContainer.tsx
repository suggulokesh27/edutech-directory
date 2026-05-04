/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useRef, useState } from "react";
import type { Course } from "../types/course";
import { courseService } from "../services/courseService";
import CourseCard from "./CourseCard";
import ContentHeader from "./ContentHeader";
import Pagination from "./Pagination";
import CourseCardSkeleton from "./CourseCardSkeleton";
import { filterService } from "../services/filterService";
import { useDebounce } from "../hooks/useDebounce";
import { useIsMobile } from "../hooks/useIsMobile";

const ITEMS_PER_PAGE = 6;

const CoursesContainer: React.FC = () => {
  const isMobile = useIsMobile();
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [instructors, setInstructors] = useState<string[]>([]);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [instructor, setInstructor] = useState("");
  const [sort, setSort] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    let ignore = false;

    const fetchCourses = async () => {
      if (isMobile && currentPage > 1) {
        setIsFetchingMore(true);
      } else {
        setLoading(true);
      }

      try {
        const res = await courseService.getCourses({
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          search: debouncedSearch,
          category,
          instructor,
          sort,
        });

        if (ignore) return;

        if (isMobile && currentPage > 1) {
          setCourses((prev) => [...prev, ...res.data]);
        } else {
          setCourses(res.data);
        }

        setTotalPages(res.totalPages);
      } catch {
        if (!ignore) setError("Failed to load courses");
      } finally {
        if (!ignore) {
          setLoading(false);
          setIsFetchingMore(false);
        }
      }
    };

    fetchCourses();

    return () => {
      ignore = true;
    };
  }, [currentPage, debouncedSearch, category, instructor, sort, isMobile]);

  useEffect(() => {
    const fetchFilters = async () => {
      const res = await filterService.getFilters();
      setCategories(res.categories);
      setInstructors(res.instructors);
    };

    fetchFilters();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
    setCourses([]);
  }, [debouncedSearch, category, instructor, sort]);

  useEffect(() => {
    if (!isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];

        if (
          first.isIntersecting &&
          !loading &&
          !isFetchingMore &&
          currentPage < totalPages
        ) {
          setCurrentPage((prev) => prev + 1);
        }
      },
      {
        rootMargin: "100px",
      }
    );

    const el = loadMoreRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [isMobile, loading, isFetchingMore, currentPage, totalPages]);

  const handleClear = () => {
    setSearch("");
    setCategory("");
    setInstructor("");
    setSort("");
  };

  return (
    <div>
      <ContentHeader
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        instructor={instructor}
        setInstructor={setInstructor}
        sort={sort}
        setSort={setSort}
        categories={categories}
        instructors={instructors}
        onClear={handleClear}
      />
      {isMobile && isFetchingMore && (
        <p className="text-center text-gray-500 py-4">Loading more...</p>
      )}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && courses.length === 0 && (
        <p className="text-gray-500">No courses found</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))
          : courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
      </div>
      {isMobile && <div ref={loadMoreRef} className="h-10" />}
      {!isMobile && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => {
            if (page !== currentPage) setCurrentPage(page);
          }}
        />
      )}
    </div>
  );
};

export default CoursesContainer;
