import React, { use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());
const LeftAside = () => {
  const categories = use(categoryPromise);

  return (
    <div>
      <h1 className="text-xl font-bold mb-2">All category</h1>
      <div className="flex flex-col gap-3">
        {categories.map((c) => (
          <NavLink key={c.id} to={`/category/${c.id}`} className="btn">
            {c.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default LeftAside;
