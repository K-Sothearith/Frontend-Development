import Card from "./components/Card.jsx";
import { PLAYERS } from "./data.js";

function App() {
  return (
    <div className="container">
      <header className="headline">
        <h1>Top Chess Players ♟️</h1>
      </header>

      <main className="main">
        {PLAYERS.map((player) => (
          <Card
            key={player.name}
            image={player.image}
            name={player.name}
            rating={player.rating}
            description={player.description}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
