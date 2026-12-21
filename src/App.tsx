import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BishopIntro from './components/BishopIntro';
import Branches from './components/Branches';
import Achievements from './components/Achievements';
import PhotoGallery from './components/PhotoGallery';
import Events from './components/Events';
import Support from './components/Support';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <BishopIntro />
      <Branches />
      <Achievements />
      <PhotoGallery />
      <Events />
      <Support />
      <Footer />
    </div>
  );
}

export default App;
