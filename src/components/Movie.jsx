import React from "react";
import Poster from "./Poster";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Pagination from "./Pagination";

function Movie({addwatchlist,removeWatchlist,wisthitem}) {
   
  const [movies, setmovie] = useState([]);
  const [count, setcount] = useState(1);
   const handdlePrev = () => {
     if (count == 1) {
      setcount(1);
    }else{
    setcount(count - 1);
    }
  };
  const handdleNext = () => {
   
    setcount(count + 1);
  };
 
  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=2cae652bb68197c3a2cb97e27d5c7c10&language=en-US&page=${count}`,
      )
      .then(function (res) {
        setmovie(res.data.results);
        console.log(res.data.results);
      });
  }, [count]);
  return (
    <>
      <div className="p-5">
        <h1 className="font-bold text-2xl text-center">Trending Movies</h1>
      </div>
      <div className="flex flex-row flex-wrap justify-around">
        {movies.map((movieObj) => {
          return (
            <Poster wisthitem ={wisthitem} movieurl={movieObj.poster_path} title={movieObj.title} addwatchlist ={addwatchlist} removeWatchlist ={removeWatchlist} movieObj={movieObj} />
          );
        })}
      </div>
      <Pagination
        handdleNext={handdleNext}
        handdlePrev={handdlePrev}
        count={count}
      />
    </>
  );
}

export default Movie;
