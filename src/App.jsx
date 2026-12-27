import Navbar from './components/Navbar';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Treatments from './components/Treatments';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Treatments />
      <Contact />
      <Footer />
    </>
  );
}

export default App;