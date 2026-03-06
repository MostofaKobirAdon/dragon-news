import React, { use } from "react";
import { Link, NavLink } from "react-router";
import AuthContext from "../context/AuthContext";
import { signOut } from "firebase/auth";
import auth from "../firebase/firebase.config";

const Nav = () => {
  const { user } = use(AuthContext);
  const handleLogout = () => {
    signOut(auth)
      .then(() => alert("logged out"))
      .catch((err) => alert("it seems like an error hit you !", err));
  };
  return (
    <div className="bg-base-200 p-2  items-center mt-4 flex justify-between w-11/12 mx-auto mt-5npm ">
      <div className=""></div>
      <div className="space-x-4 text-lg font-semibold">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/">About</NavLink>
        <NavLink to="/">Career</NavLink>
      </div>
      <div className="">
        {user ? (
          <button
            onClick={handleLogout}
            className="bg-gray-700 btn px-5 text-white"
          >
            Log out
          </button>
        ) : (
          <Link to="/auth/login" className="bg-gray-700 btn px-5 text-white">
            Log In
          </Link>
        )}
      </div>
    </div>
  );
};

export default Nav;
