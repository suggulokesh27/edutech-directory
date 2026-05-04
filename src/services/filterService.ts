import filtersData from "../data/filters.json";
import { delay } from "../utils";



export const filterService = {
  async getFilters(): Promise<{
    categories: string[];
    instructors: string[];
  }> {
    await delay(500);

    return {
      categories: filtersData.categories,
      instructors: filtersData.instructors,
    };
  },
};