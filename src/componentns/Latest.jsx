import React from "react";
import Marquee from "react-fast-marquee";

const Latest = () => {
  return (
    <div className="flex gap-3 bg-gray-300 p-3 w-11/12 mx-auto">
      <button className="btn bg-pink-600 px-10 py-1 font-medium text-white">
        latest
      </button>
      <Marquee pauseOnHover={true} className="space-x-5">
        <p className="font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat,
          voluptates.
        </p>
        <p className="font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat,
          voluptates.
        </p>
        <p className="font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat,
          voluptates.
        </p>
        <p className="font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat,
          voluptates.
        </p>
      </Marquee>
    </div>
  );
};

export default Latest;
