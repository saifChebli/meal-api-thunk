import React from 'react'

const Footer = () => {
  return (
    <footer className='p-4 text-center bg-gray-300'>
        <p>© {new Date().getFullYear()} Meal App - Built with React & Redux</p>
    </footer>
  )
}

export default Footer