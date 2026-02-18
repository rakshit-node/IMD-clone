import React, { useEffect, useState } from "react";

function Watchlist({ wisthitem, setwishitemlist }) {
  const [search, setsearch] = useState("");
  const searchHandle = (e) => {
    setsearch(e.target.value);
  };
  let moviresortdecrease = () => {
    console.log([wisthitem]);
    let sortincrease = wisthitem.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
    });
    setwishitemlist([...sortincrease]);
  };
  let moviresortincrease = () => {
    let sortdecrease = wisthitem.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });
    setwishitemlist([...sortdecrease]);
  };
  useEffect(() => {}, [wisthitem]);
  const handleDelete = (movieId) => {
    const filtered = wisthitem.filter((movie) => movie.id !== movieId);
    setwishitemlist(filtered);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Top controls */}
      <div className="flex flex-col items-center gap-4 mb-6">
        <div className="flex gap-4">
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition">
            Action
          </button>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition">
            Action
          </button>
        </div>

        <input
          type="text"
          value={search}
          onChange={searchHandle}
          placeholder="Search Movies"
          className="w-80 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow border">
        {/* Header */}
        <div className="grid grid-cols-5 font-semibold text-gray-600 border-b p-4">
          <div>Poster</div>
          <div>Title</div>
          <div className="flex">
            <div onClick={moviresortincrease} className="p-2">
              <i className="fa-solid fa-arrow-up"></i>
            </div>
            <div className="p-2">Ratings</div>
            <div onClick={moviresortdecrease} className="p-2">
              <i className="fa-solid fa-arrow-down"></i>
            </div>
          </div>
          <div>Popularity</div>
          <div>Genre</div>
        </div>

        {wisthitem
          .filter((movieObj) => {
            return movieObj.title
              .toLowerCase()
              .includes(search.toLocaleLowerCase());
          })
          .map((movieObj) => {
            return (
              <div
                key={movieObj.id}
                className="grid grid-cols-5 items-center p-4 gap-2 hover:bg-gray-50 transition"
              >
                <img
                  src={`https://image.tmdb.org/t/p/original${movieObj.poster_path}`}
                  alt="The Matrix"
                  className="w-24 rounded"
                />

                <div className="font-medium">{movieObj.title}</div>

                <div>{movieObj.vote_average}</div>

                <div>{movieObj.popularity}</div>

                <div className="flex justify-between items-center">
                  <span>Action</span>
                  <button
                    onClick={() => handleDelete(movieObj.id)}
                    className="text-red-500 hover:underline ml-4"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        {/* Row */}
      </div>
    </div>
  );
}

export default Watchlist;
