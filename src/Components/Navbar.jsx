import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import { Link } from "react-router-dom";

import "./css/Navbar.css"

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="header">

      {/* Logo */}
      <figure className="logo">
        <Link to="/">
          <img src="/logo-2.png" alt="Logo" />
        </Link>
      </figure>

      {/* Desktop Navbar */}
      <nav className="navbar">
        <Link to="/recipes" className="link">
          Recipes
        </Link>

        <Link to="/categories" className="link">
          Categories
        </Link>

        <Link to="/about" className="link">
          About
        </Link>
      </nav>

      {/* Search */}
      <form className="search-form">
        <div className="search-input">

          <FaSearch className="icon" />

          <input
            type="text"
            className="input"
            placeholder="Search..."
          />
        </div>

        <button type="submit">
          Search
        </button>
      </form>

      {/* Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setOpenMenu((prev) => !prev)}
      >
        {openMenu ? <RxCross1 /> : <CiMenuBurger />}
      </button>

      {/* Mobile Menu */}
      <nav className={`navbar-phone ${openMenu ? "active" : ""}`}>

        <Link to="/recipes" className="link">
          Recipes
        </Link>

        <Link to="/categories" className="link">
          Categories
        </Link>

        <Link to="/about" className="link">
          About
        </Link>

      </nav>

    </header>
  );
};

export default Navbar;