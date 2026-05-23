import React, { useEffect, useState }  from 'react'
import {BrowserRouter, Routes, Route}  from "react-router-dom"
import data from "./recipe.json"
import  Home from "./Components/Home"
import  About from "./Components/About"
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

function App() {
const [recipes, setRecipes] = useState([])

   useEffect(() => {
   setRecipes(prev => [...prev , data])
  //  setRecipes(data)
   }, [])
   
  return (
  
    <BrowserRouter>
     <Navbar/>
     <Routes>

      <Route path='/' element={<Home recipes={recipes}/>}/>
      {/* <Route path='/recipes' element={<Recipes/>}/>
      <Route path='/categonies' element={<Categories/>}/> */}
      <Route path='/about' element={<About/>}/>

     </Routes>
     <Footer/>
     </BrowserRouter>
)}

export default App
