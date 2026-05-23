import React from "react";
import { FaSearch } from "react-icons/fa";

import "./css/Hero.css";

const Hero = () => {
  return (

    <section className="hero">

      {/* Background Image */}
      {/* <img
        src="./hero-1.webp"
        alt="Cooking Hero"
        className="hero-img"
      /> */}

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="hero-content">

        <h1>
          Cook With Passion,
          Eat With Joy
        </h1>

        <p>
          Discover curated recipes that transform
          your kitchen into a creative retreat.
        </p>

        {/* Search */}
        <form className="hero-search">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="What would you like to cook today?"
          />
         <button className="search-btn">Search</button>
        </form>

      </div>

    </section>
  );
};

export default Hero;