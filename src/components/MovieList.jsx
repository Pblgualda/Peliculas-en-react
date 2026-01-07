import MovieCard from "./MovieCard";

export default function MovieList({ movies, fav, onFavClick, onDetail }) {
  return (
    <div className="movieList">
      {movies.map((m) => (
        <MovieCard
          key={m.imdbID}
          movie={m}
          fav={fav.includes(m.imdbID)}
          onFav={() => onFavClick(m.imdbID)}
          onOpen={() => onDetail(m.imdbID)}
        />
      ))}
    </div>
  );
}
