import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const fetchMeals = (search = "") =>
  axios.get(`${BASE_URL}/search.php?s=${search}`);

export const fetchCategories = () =>
  axios.get(`${BASE_URL}/categories.php`);

export const fetchMealDetails = (id) =>
  axios.get(`${BASE_URL}/lookup.php?i=${id}`);
