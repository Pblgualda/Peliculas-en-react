export default function MovieCard({ movie, fav, onFav, onOpen }) {
  return (
    <div className="card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/img/error.jpg"}
        onClick={onOpen}
      />

      <h2>{movie.Title}</h2>

      <img
        className="star"
        src={fav ? "/img/favorito.png" : "/img/normal.png"}
        onClick={onFav}
      />
    </div>
  );
}
