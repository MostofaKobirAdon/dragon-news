import React from "react";
import Nav from "../componentns/Nav";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="bg-gray-200 min-h-screen py-1">
      <Nav></Nav>
      <div className="">
        <Outlet></Outlet>
      </div>
    </div>
  );
};

export default AuthLayout;
