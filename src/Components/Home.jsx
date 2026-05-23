import React from 'react'
import Hero from './Hero'
import "./css/Home.css"
import RecipesCategories from './SubComponents/RecipesCategories'

const Home = ( {recipes} ) => {
 const categories = [
  "All",
  ...new 
  Set(recipes
    .map(recipe => recipe.category))
];
  console.log(categories);
  
  
  
  return (
   <main>
      <Hero/>
      <RecipesCategories/>
   </main>    
    
  )
}

export default Home

