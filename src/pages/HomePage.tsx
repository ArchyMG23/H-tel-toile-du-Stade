import Hero from '../components/Hero';
import About from '../components/About';
import Rooms from '../components/Rooms';
import Restaurant from '../components/Restaurant';
import Seminars from '../components/Seminars';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Rooms />
      <Restaurant />
      <Seminars />
      <Gallery />
      <Contact />
    </>
  );
}
