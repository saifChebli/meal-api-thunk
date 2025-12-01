import React, { useEffect } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { getMeals } from '../redux/meals/mealsActions'
import { Link } from 'react-router-dom'

const Meals = () => {

    const { meals , loading }  = useSelector(state => state)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getMeals())
    },[])

    console.log(meals)

  return (
    <div className='p-10'>
        {loading && <p>Loading Meals...</p>}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {
                meals.map(meal => (
                    <div className='bg-white shadow rounded p-4' >
                        <img src={meal.strMealThumb} alt="" className='rounded mb-4'/>
                        <h3 className='font-bold text-lg'>{meal.strMeal}</h3>
                        <Link to={`/meal/${meal.idMeal}`} className='mt-3 inline-block text-white bg-orange-500 px-4 py-2 rounded'>View Details</Link>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Meals