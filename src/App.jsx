import { useState, useEffect } from "react";
import Home from "./components/Home";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";

export default function App() {
  const [start, setStart] = useState(false);

  const [text, setText] = useState("");
  const [cat, setCat] = useState("cualquiera");

  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showFavs, setShowFavs] = useState(false);

  const [modalMovie, setModalMovie] = useState(null);

  // cargar favoritos guardados
  useEffect(function () {
    const saved = localStorage.getItem("fav");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  function searchMovies() {
    if (!text) {
      return;
    }

    var url = "https://www.omdbapi.com/?apikey=8cadea28&s=" + text;

    if (cat === "pelicula") {
      url = url + "&type=movie";
    }

    if (cat === "serie") {
      url = url + "&type=series";
    }

    fetch(url)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        if (data.Search) {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      });
  }

  function toggleFavorite(id) {
    var newFavs;

    if (favorites.includes(id)) {
      newFavs = favorites.filter(function (f) {
        return f !== id;
      });
    } else {
      newFavs = favorites.concat(id);
    }

    setFavorites(newFavs);
    localStorage.setItem("fav", JSON.stringify(newFavs));
  }

  function openDetails(id) {
    fetch("https://www.omdbapi.com/?apikey=8cadea28&i=" + id)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        setModalMovie(data);
      });
  }

  return (
    <>
      {!start ? (
        <Home onStart={function () { setStart(true); }} />
      ) : (
        <>
          <SearchBar
            text={text}
            setText={setText}
            cat={cat}
            setCat={setCat}
            onSearch={searchMovies}
            onFav={function () { setShowFavs(!showFavs); }}
          />

          <MovieList
            movies={showFavs ? movies.filter(m => favorites.includes(m.imdbID)) : movies}
            fav={favorites}
            onFavClick={toggleFavorite}
            onDetail={openDetails}
          />

          {modalMovie && (
            <MovieModal
              movie={modalMovie}
              onClose={function () { setModalMovie(null); }}
            />
          )}
        </>
      )}
    </>
  );
}
