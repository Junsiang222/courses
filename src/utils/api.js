import axios from "axios";
import { API_URL } from "./constants";
/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/
// get genre
export const fetchCourses = async () => {
  const response = await axios.get(API_URL + "courses");
  return response.data;
};

export async function getSearch(search) {
  let url = API_URL + "courses";
  if (search) {
    url += `?search=${search}`;
  }
  const response = await axios.get(url);
  return response.data;
}

// sort games (by "title" or "rating")
export async function getSorted(sort) {
  let url = API_URL + "games";
  if (sort) {
    url += `?sort=${sort}`;
  }
  const response = await axios.get(url);
  return response.data;}

  export async function  fetchCategories(category) {
  let url = API_URL + "games";
  if (category && category !== "all") {
    url += `?category=${category}`;
  }
  const response = await axios.get(url);
  return response.data;
}
