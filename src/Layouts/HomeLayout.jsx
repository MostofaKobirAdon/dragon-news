import React from "react";
import Header from "../componentns/Header";
import Latest from "../componentns/Latest";
import Nav from "../componentns/Nav";
import LeftAside from "../componentns/LeftAside";
import { Outlet } from "react-router";
import RightAside from "../componentns/RightAside";

const Home = () => {
  return (
    <div>
      <header>
        <Header></Header>
        <section>
          <Latest></Latest>
          <Nav></Nav>
        </section>
      </header>
      <main className="grid grid-cols-12 mt-9 w-11/12 mx-auto gap-5 ">
        <aside className=" col-span-3">
          <LeftAside></LeftAside>
        </aside>
        <section className=" col-span-6 max-h-[600px] scroll- overflow-scroll">
          <Outlet></Outlet>
        </section>
        <aside className=" col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default Home;
