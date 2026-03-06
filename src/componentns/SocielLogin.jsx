import React from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const SocielLogin = () => {
  return (
    <div>
      <h1 className="font-bold text-xl">Login With</h1>
      <div className="text-xl font-semibold space-y-2 mt-2">
        <button className="btn border-2 border-blue-600 w-full hover:bg-blue-600 hover:text-white">
          <FaGoogle size={24} /> Login with Github
        </button>
        <button className="btn border-2 border-gray-900 w-full hover:bg-gray-800 hover:text-white">
          <FaGithub size={24} /> Login with Google
        </button>
      </div>
    </div>
  );
};

export default SocielLogin;
