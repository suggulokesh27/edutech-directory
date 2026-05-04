import type { Course } from "../types/course";
import courseData from "../data/course.json";
import { delay } from "../utils";


interface Params {
  page: number;
  limit: number;
  search?: string;
  category?: string;
  instructor?: string;
  sort?: string;
}

export const courseService = {
  async getCourses({
    page,
    limit,
    search,
    category,
    instructor,
    sort,
  }: Params): Promise<{
    data: Course[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    await delay(800);

    let data = [...courseData];

    data = data.filter((c) => {
      return (
        (!search ||
          c.name.toLowerCase().includes(search.toLowerCase())) &&
        (!category || c.category === category) &&
        (!instructor || c.instructor === instructor)
      );
    });

    if (sort === "name") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "rating") {
      data.sort((a, b) => b.rating - a.rating);
    }

    const total = data.length;
    const totalPages = Math.ceil(total / limit) || 1;

    const safePage = Math.max(1, Math.min(page, totalPages));

    const start = (safePage - 1) * limit;
    const end = start + limit;

    return {
      data: data.slice(start, end),
      total,
      totalPages,
      currentPage: safePage,
    };
  },
};