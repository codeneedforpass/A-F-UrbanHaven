import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Collection from "./components/Collection";
import Amenities from "./components/Amenities";
import Narrative from "./components/Narrative";
import Reviews from "./components/Reviews";
import Community from "./components/Community";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-luxury-cream">
      <Navigation />
      <main>
        <Hero />
        <Collection />
        <Amenities />
        <Narrative />
        <Reviews />
        <Community />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
