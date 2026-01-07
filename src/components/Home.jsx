export default function Home({ onStart }) {
  return (
    <section className="home">
      <h1>Buscar Pelis</h1>
      <p>Puedes buscar películas y ver sus detalles</p>
      <button onClick={onStart}>Buscar</button>
    </section>
  );
}
