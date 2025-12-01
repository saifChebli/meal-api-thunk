import React from 'react'
import logoMeal from '../assets/logo-meal.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='w-full bg-white shadow flex justify-between items-center p-4'>
        <img src={logoMeal} alt="Logo Meal app" className='w-40'/>
        <div className='space-x-4 text-lg pr-8'>
            <Link to="/" className='hover:text-orange-500'>Home</Link>
            <Link to="/meals" className='hover:text-orange-500'>Meals</Link>
        </div>
    </nav>
  )
}

export default Navbar