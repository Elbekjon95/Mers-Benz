import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Slider from './components/Slider';
import Models from './components/Models';
import About from './components/About';
import Interior from './components/Interior';
import Engine from './components/Engine';
import Banner from './components/Banner';
import Compare from './components/Compare';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <div className="app">
        <Navbar />
        <Slider />
        <Models />
        <About />
        <Interior />
        <Engine />
        <Banner />
        <Compare />
        <Footer />
        </div>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
