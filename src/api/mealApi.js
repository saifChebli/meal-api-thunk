// API Layer
import axios from "axios";

export const getMealsBySearch = async (keyword) => {
  try {
    const API_URL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`;

    const response = await axios.get(API_URL);

    return response.data.meals;
  } catch (error) {
    console.log(error);
  }
};

export const getMealById = async (mealId) => {
  try {
    const API_URL = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`;

    const response = await axios.get(API_URL);

    return response.data.meals[0];
  } catch (error) {
    console.log(error);
  }
};
