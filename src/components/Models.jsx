import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import './Models.css';

const getModelsData = (t) => ({
  "Barchasi": [
    { name: "S 500", descKey: "luxuryPower", price: "$110,000", specs: { engine: "3.0L V6", power: "435 hp", speed: "250 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" },
    { name: "E 300", descKey: "businessClass", price: "$65,000", specs: { engine: "2.0L I4", power: "299 hp", speed: "240 km/h" }, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80" },
    { name: "C 200", descKey: "modernDesign", price: "$45,000", specs: { engine: "1.5L I4", power: "204 hp", speed: "230 km/h" }, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80" },
    { name: "G 63 AMG", descKey: "legendarySUV", price: "$180,000", specs: { engine: "4.0L V8", power: "577 hp", speed: "220 km/h" }, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80" },
    { name: "AMG GT", descKey: "sportsCar", price: "$120,000", specs: { engine: "4.0L V8", power: "523 hp", speed: "310 km/h" }, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" },
    { name: "EQS 450", descKey: "electricSedan", price: "$105,000", specs: { engine: "Electric", power: "329 hp", speed: "210 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" }
  ],
  "S-Class": [
    { name: "S 500", descKey: "luxuryPower", price: "$110,000", specs: { engine: "3.0L V6", power: "435 hp", speed: "250 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" },
    { name: "S 580", descKey: "premiumSedan", price: "$125,000", specs: { engine: "4.0L V8", power: "496 hp", speed: "250 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" },
    { name: "S 63 AMG", descKey: "sportSedan", price: "$180,000", specs: { engine: "4.0L V8", power: "603 hp", speed: "290 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" }
  ],
  "E-Class": [
    { name: "E 200", descKey: "businessClass", price: "$58,000", specs: { engine: "2.0L I4", power: "197 hp", speed: "235 km/h" }, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80" },
    { name: "E 300", descKey: "comfortableSedan", price: "$65,000", specs: { engine: "2.0L I4", power: "255 hp", speed: "250 km/h" }, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80" },
    { name: "E 53 AMG", descKey: "sportVersion", price: "$85,000", specs: { engine: "3.0L I6", power: "429 hp", speed: "270 km/h" }, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80" },
    { name: "E 400 Coupe", descKey: "elegantCoupe", price: "$75,000", specs: { engine: "3.0L I6", power: "329 hp", speed: "250 km/h" }, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80" }
  ],
  "C-Class": [
    { name: "C 180", descKey: "compactSedan", price: "$42,000", specs: { engine: "1.5L I4", power: "170 hp", speed: "225 km/h" }, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80" },
    { name: "C 200", descKey: "modernDesign", price: "$45,000", specs: { engine: "1.5L I4", power: "204 hp", speed: "240 km/h" }, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80" },
    { name: "C 300", descKey: "powerfulEngine", price: "$52,000", specs: { engine: "2.0L I4", power: "255 hp", speed: "250 km/h" }, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80" }
  ],
  "G-Class": [
    { name: "G 400", descKey: "offroadCapability", price: "$140,000", specs: { engine: "3.0L I6", power: "330 hp", speed: "210 km/h" }, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80" },
    { name: "G 500", descKey: "legendarySUV", price: "$150,000", specs: { engine: "4.0L V8", power: "416 hp", speed: "220 km/h" }, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80" },
    { name: "G 63 AMG", descKey: "sportSUV", price: "$180,000", specs: { engine: "4.0L V8", power: "577 hp", speed: "220 km/h" }, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80" }
  ],
  "AMG": [
    { name: "AMG GT", descKey: "sportsCar", price: "$120,000", specs: { engine: "4.0L V8", power: "523 hp", speed: "310 km/h" }, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" },
    { name: "AMG GT 63 S", descKey: "fourDoorCoupe", price: "$160,000", specs: { engine: "4.0L V8", power: "630 hp", speed: "315 km/h" }, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" },
    { name: "AMG One", descKey: "hypercar", price: "$2,700,000", specs: { engine: "1.6L V6 Hybrid", power: "1063 hp", speed: "352 km/h" }, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" },
    { name: "C 63 AMG", descKey: "compactSport", price: "$75,000", specs: { engine: "4.0L V8", power: "503 hp", speed: "290 km/h" }, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" }
  ],
  "EQ": [
    { name: "EQS 450", descKey: "electricSedan", price: "$105,000", specs: { engine: "Electric", power: "329 hp", speed: "210 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" },
    { name: "EQE 350", descKey: "electricBusiness", price: "$75,000", specs: { engine: "Electric", power: "288 hp", speed: "210 km/h" }, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" },
    { name: "EQC 400", descKey: "electricSUV", price: "$68,000", specs: { engine: "Electric", power: "402 hp", speed: "180 km/h" }, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80" }
  ]
});

const Models = () => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [activeClass, setActiveClass] = useState("Barchasi");
  const [selectedModel, setSelectedModel] = useState(null);
  const [quantity, setQuantity] = useState(1);
  
  const modelsData = getModelsData(t);

  return (
    <section className="models" id="models">
      <h2>{t('modelsTitle')}</h2>
      
      <div className="models-menu">
        {Object.keys(modelsData).map((className) => (
          <button
            key={className}
            className={`menu-btn ${activeClass === className ? 'active' : ''}`}
            onClick={() => setActiveClass(className)}
          >
            {className}
          </button>
        ))}
      </div>

      <div className="models-grid">
        {modelsData[activeClass].map((model, index) => (
          <div key={index} className="model-card">
            <div className="card-image">
              <img src={model.image} alt={model.name} />
            </div>
            <div className="card-content">
              <h3>{model.name}</h3>
              <p>{t(model.descKey)}</p>
              <button className="card-btn" onClick={() => { setSelectedModel(model); setQuantity(1); }}>{t('seeMore')}</button>
            </div>
          </div>
        ))}
      </div>

      {selectedModel && (
        <div className="modal-overlay" onClick={() => setSelectedModel(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedModel(null)}>×</button>
            <img src={selectedModel.image} alt={selectedModel.name} />
            <h2>{selectedModel.name}</h2>
            <p className="modal-desc">{t(selectedModel.descKey)}</p>
            <p className="modal-price">{t('price')}: {selectedModel.price}</p>
            <div className="modal-specs">
              <div><strong>{t('engine')}:</strong> {selectedModel.specs.engine}</div>
              <div><strong>{t('power')}:</strong> {selectedModel.specs.power}</div>
              <div><strong>{t('maxSpeed')}:</strong> {selectedModel.specs.speed}</div>
            </div>
            <div className="quantity-control">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="add-cart-btn" onClick={() => { addToCart({...selectedModel, quantity}); setSelectedModel(null); }}>{t('addToCart')}</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Models;
