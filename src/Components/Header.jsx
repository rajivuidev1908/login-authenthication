import { NavLink, useNavigate  } from "react-router-dom";
import '../assets/css/Header.css';
import { useEffect, useState } from "react";

const Header = () => {
    const token = localStorage.getItem("token");
    console.log("Token in Header:", token);

   const navigate =  useNavigate();
   const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }
    return (
        <nav className="header bg-black text-white p-4 flex">
            <NavLink className="nav-link"  to="/">Home</NavLink >
            <NavLink className="nav-link"  to="/about">About</NavLink >  
            <NavLink className="nav-link" to="/contact">Contact</NavLink >
            
            {
                token ? <><NavLink className="nav-link" to="/profile">Profile</NavLink > <NavLink onClick={handleLogout} className="nav-link bg-red text-white" to="/">Logout</NavLink ></>
                : <NavLink className="nav-link"  to="/login">Login</NavLink >
            }            
            
            
            
        </nav>
    )
}
export default Header;