import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import { BrowserRouter as Router , Routes , Route } from "react-router-dom"
import Meals from './pages/Meals'
import MealDetail from './pages/MealDetail'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/meals' element={<Meals />} />
        {/* Dynamic Route Based on the Meal ID */}
        <Route path='/meal/:id' element={<MealDetail />} /> 
      </Routes>

      <Footer />
    </Router>
  )
}

export default App