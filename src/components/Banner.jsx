import React from "react";
import bannerimage from "/src/banner.jpg";

function Banner() {
  return (
    <div
      style={{
        backgroundImage: `url(${bannerimage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "500px",
        width: "100%",
      }}
    ></div>
    
  );
}

export default Banner;
