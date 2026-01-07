export default function MovieModal({ movie, onClose }) {
  return (
    <>
      <section className="modalBackground" onClick={onClose} />

      <div className="modal">
        <img src={movie.Poster} />

        <div>
          <h2>{movie.Title}</h2>
          <p>Año: {movie.Year}</p>
          <p>Estreno: {movie.Released}</p>
          <p>Duración: {movie.Runtime}</p>
          <p>Género: {movie.Genre}</p>
          <p>Director: {movie.Director}</p>
        </div>
      </div>
    </>
  );
}
