import { useEffect, useState } from "react";
import "./App.css";
import { Navbar } from "./components/Navbar";
import Movie from "./components/Movie";
import Watchlist from "./components/Watchlist";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Banner from "./components/Banner";
import Topbanner from "./components/Topbanner";

function App() {
  const [wisthitem, setwishitemlist] = useState([]);
  let addwatchlist = (movieObj) => {
    let newwatchlist = [...wisthitem, movieObj];
    localStorage.setItem("movieApp", JSON.stringify(newwatchlist));
    setwishitemlist(newwatchlist);
    console.log(newwatchlist);
  };

  // useEffect(()=>{
  //   console.log("wisthitem")
  //   let moviestorage = localStorage.getItem((movieApp) => {
  //   if (!moviestorage){
  //       return
  //   }
  //   setwishitemlist(JSON.parse(moviestorage))

  // })
  // })
  useEffect(() => {
    const storedMovies = localStorage.getItem("movieApp")

    if (!storedMovies) {
      return
    }
          setwishitemlist(JSON.parse(storedMovies));

  },[] );

  let removeWatchlist = (movieObj) => {
    let filterWatchlist = wisthitem.filter((movie) => {
      return movie.id != movieObj.id;
    });
    setwishitemlist(filterWatchlist);
    console.log(filterWatchlist);
  };

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* <Banner /> */}
                <Topbanner/>
                <Movie
                  wisthitem={wisthitem}
                  addwatchlist={addwatchlist}
                  removeWatchlist={removeWatchlist}
                />
              </>
            }
          />
          <Route
            path="/watchlist"
            element={<Watchlist wisthitem={wisthitem} setwishitemlist={setwishitemlist} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
