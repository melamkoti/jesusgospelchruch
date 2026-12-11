import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Branches from './components/Branches';
import Achievements from './components/Achievements';
import PhotoGallery from './components/PhotoGallery';
import Events from './components/Events';
import Construction from './components/Construction';
import Support from './components/Support';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Branches />
      <Achievements />
      <PhotoGallery />
      <Events />
      <Construction />
      <Support />
      <Footer />
    </div>
  );
}

export default App;
