import React from "react";
import Logo from "/src/movie.png";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <div className="flex border space-x-10 item-center pl-3 py-4 pt-4 bg-blue-950">
      <img className="logo-size" src={Logo} alt="" />
     
      <Link to="/" className="text-blue-400 font-bold text-7l">
        Home
      </Link>
      <Link to="/watchlist" className="text-blue-400 font-bold text-7l">
        Watchlist
      </Link>
      
    </div>
  );
};
