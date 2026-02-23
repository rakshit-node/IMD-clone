import React from "react";
import right from "/src/right-arrow.png";
import left from "/src/left-arrow.png";

function Pagination({ handdleNext, handdlePrev, count }) {
  return (
    <div className="bg-pink-500 p-5 mt-5 text-center">
      <button
        className="mr-5 cursor-pointer"
        style={{
          backgroundImage: `url(${left})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          width: "12px",
          height: "12px",
        }}
        onClick={handdlePrev}
      ></button>
      {count}
      <button
        className="ml-5 cursor-pointer"
        style={{
          backgroundImage: `url(${right})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          width: "12px",
          height: "12px",
        }}
        onClick={handdleNext}
      ></button>
    </div>
  );
}

export default Pagination;
