import { getMealsBySearch } from "../../api/mealApi";
import { getMealById } from "../../api/mealApi";

export const getMeals = (mealName = "") => {
  return async (dispatch) => {
    try {
      dispatch({ type: "FETCH_MEALS_REQUEST" });
      const meals = await getMealsBySearch(mealName);
      dispatch({ type: "FETCH_MEALS_SUCCESS", payload: meals });
    } catch (error) {
      dispatch({ type: "FETCH_MEALS_FAILURE", payload: error.message });
    }
  };
};

export const getMealsDetails = (id) => {
  return async (dispatch) => {
    try {
      dispatch({ type: "FETCH_MEALS_DETAILS_REQUEST" });
      const mealsRequest = await getMealById(id); //function to get API
      dispatch({ type: "FETCH_MEALS_DETAILS_SUCCESS", payload: mealsRequest });
    } catch (error) {
      dispatch({ type: "FETCH_MEALS_DETAILS_FAILURE", payload: error.message });
    }
  };
};
