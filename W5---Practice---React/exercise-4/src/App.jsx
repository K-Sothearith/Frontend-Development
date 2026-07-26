import Place from "./components/Place.jsx";
import { AVAILABLE_PLACES } from "./data.js";

function App() {
  return (
    <>
      <header>
        <h1>PlacePicker</h1>
        <p>Where would you like to go?</p>
      </header>
      <main>
        <section className="places-category">
          <ul className="places">
            {/* For each place from AVAILABLE_PLACES, create a Place component */}
            {AVAILABLE_PLACES.map((place) => (
              <Place id={place.id} image={place.image} title={place.title}/>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

export default App;
