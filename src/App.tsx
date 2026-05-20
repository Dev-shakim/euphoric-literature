import { AboutAuthor } from "./components/AboutAuthor";
import { EmotionalRooms } from "./components/EmotionalRooms";
import { FilmGrain } from "./components/FilmGrain";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MagicalCursorLight } from "./components/MagicalCursorLight";
import { Navigation } from "./components/Navigation";
import { PoetryArchive } from "./components/PoetryArchive";
import { Shop } from "./components/Shop";
import { ThoughtOfTheNight } from "./components/ThoughtOfTheNight";

function App() {
  return (
    <>
      <FilmGrain />
      <MagicalCursorLight />
      <Navigation />
      <main className="fairy-text-zone">
        <Hero />
        <EmotionalRooms />
        <ThoughtOfTheNight />
        <PoetryArchive />
        <AboutAuthor />
        <Shop />
      </main>
      <Footer />
    </>
  );
}

export default App;
