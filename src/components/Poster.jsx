import React from "react";

function Poster({ movieurl, title,addwatchlist,movieObj,removeWatchlist,wisthitem }) {

    function doescontain(movieObj){
        for(let i=0;i<wisthitem.length;i++){
            if(wisthitem[i].id == movieObj.id){
                return true;
            }
        }
         return false
    }

  return (
    <div
      className="rounded-lg shadow-lg overflow-hidden"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movieurl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "350px",
        width: "200px",
        padding: "10px",
        margin: "10px",
      }}
    >
        {doescontain(movieObj)?<div className="wishlist" onClick={()=>(removeWatchlist(movieObj))}>❌</div>:<div className="wishlist" onClick={()=>(addwatchlist(movieObj))}>❤️</div>}
      <div
        className="text-white text-xl w-full p-2 text-center"
        style={{ backgroundcolor: "black", opacity: "1.0" }}
      >
        {title}
      </div>
    </div>
  );
}

export default Poster;
