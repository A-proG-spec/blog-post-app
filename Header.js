import React, { useContext } from 'react'
import './style.css'
import { Link } from "react-router-dom";
import { AuthContext } from "../context/authContext.js"
import logo from "./image/LOGO.png"


function Header() {
  const { currentUser,logout } = useContext(AuthContext)


  return (
    <>
  <header className="glass-header">
    <div className="left-section">
      <Link  to="/"><img src={logo} alt="logo" className="logo" /></Link>
      <span className="app-name"></span>
    </div>

    <div className="hamburger" id="hamburger">
      ☰
    </div>

    <nav className="nav-links" id="navLinks">
      <Link to="/?cat=art">Art</Link>
      <Link to="/?cat=science">Science</Link>
      <Link to="/?cat=technology">Technology</Link>
      <Link to="/?cat=cinema">Cinema</Link>
      <Link to="/?cat=design">Design</Link>
      <Link to="/?cat=food">Food</Link>
      <Link to="/?cat=culture">Culture</Link>
    </nav>

    <div className="right-section" id="rightSection">
      <span className="username">Hi, {currentUser?.username || "Guest"}</span>
      <Link to="/write" className="btn">Write</Link>
{currentUser ? (<span className="btn logout" onClick={() => {logout();window.location.href = '/'; }}>Logout</span>) : (<Link to="/register" className="btn">Login</Link>)}    
    </div>
  </header>

  <script src="header.js"></script>
    </>
  )
}

export default Header