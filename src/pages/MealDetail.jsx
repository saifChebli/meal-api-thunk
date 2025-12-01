import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMealsDetails } from "../redux/meals/mealsActions";

const MealDetail = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { loading, details } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getMealsDetails(id));
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!details) {
    return <p>No meals found...</p>;
  }

  return (
    <div className="p-10 text-center">
      <img src={details.strMealThumb} alt="" className="w-96 rounded mx-auto" />
      <h1 className="text-3xl font-bold mt-4 text-center">{details.strMeal}</h1>
      <p className="text-gray-700 text-lg text-center">
        {details.strCategory} - {details.strArea}
      </p>
      <p className="mx-auto mt-4 text-gray-700 max-w-2xl">
        {details.strInstructions}
      </p>
      <a
        className="text-blue-500 font-semibold mt-2"
        href={details.strYoutube}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Tutorial
      </a>
    </div>
  );
};

export default MealDetail;
