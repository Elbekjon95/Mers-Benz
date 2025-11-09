import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import './Compare.css';

const models = [
  {
    name: "S-Class",
    image: "/img/1.png",
    specs: {
      speed: "250 km/h",
      range: "700 km",
      battery: "90 kWh",
      weight: "2100 kg",
      payload: "500 kg",
      charge: "8 soat",
      batteries: "1 ta",
      motor: "435 hp",
      output: "320 kW",
      incline: "15%",
      shock: "Havo",
      safety: "LED fonar",
      atmosphere: "Ambient"
    },
    price: "$110,000"
  },
  {
    name: "E-Class",
    image: "/img/1.png",
    specs: {
      speed: "240 km/h",
      range: "650 km",
      battery: "80 kWh",
      weight: "1850 kg",
      payload: "450 kg",
      charge: "7 soat",
      batteries: "1 ta",
      motor: "299 hp",
      output: "220 kW",
      incline: "12%",
      shock: "Adaptiv",
      safety: "LED fonar",
      atmosphere: "Ambient"
    },
    price: "$65,000"
  },
  {
    name: "C-Class",
    image: "/img/1.png",
    specs: {
      speed: "230 km/h",
      range: "600 km",
      battery: "70 kWh",
      weight: "1700 kg",
      payload: "400 kg",
      charge: "6 soat",
      batteries: "1 ta",
      motor: "255 hp",
      output: "190 kW",
      incline: "10%",
      shock: "----",
      safety: "LED fonar",
      atmosphere: "----"
    },
    price: "$45,000"
  },
  {
    name: "GLE",
    image: "/img/1.png",
    specs: {
      speed: "210 km/h",
      range: "550 km",
      battery: "100 kWh",
      weight: "2200 kg",
      payload: "600 kg",
      charge: "9 soat",
      batteries: "1 ta",
      motor: "362 hp",
      output: "270 kW",
      incline: "15%",
      shock: "Havo",
      safety: "LED fonar",
      atmosphere: "Ambient"
    },
    price: "$75,000"
  }
];

const Compare = () => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;
  
  const specs = [
    { icon: "⚡", label: t('maxSpeed'), key: "speed" },
    { icon: "🛣️", label: t('range'), key: "range" },
    { icon: "🔋", label: t('batteryCapacity'), key: "battery" },
    { icon: "⚖️", label: t('weight'), key: "weight" },
    { icon: "📦", label: t('payload'), key: "payload" },
    { icon: "⏱️", label: t('chargeTime'), key: "charge" },
    { icon: "🔌", label: t('batteriesCount'), key: "batteries" },
    { icon: "💪", label: t('motorPower'), key: "motor" },
    { icon: "⚙️", label: t('powerOutput'), key: "output" },
    { icon: "📐", label: t('maxIncline'), key: "incline" },
    { icon: "🔧", label: t('shock'), key: "shock" },
    { icon: "🛡️", label: t('safety'), key: "safety" },
    { icon: "💡", label: t('atmosphereLight'), key: "atmosphere" }
  ];

  const handleNext = () => {
    if (startIndex + visibleCount < models.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  const visibleModels = models.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="compare">
      <h2>{t('compareTitle')}</h2>
      <p className="compare-subtitle">{t('compareSubtitle')}</p>

      <div className="compare-container">
        <div className="models-header">
          {visibleModels.map((model, index) => (
            <div key={index} className="model-header">
              <img src={model.image} alt={model.name} />
              <h3>MERCEDES-BENZ<br/>{model.name.toUpperCase()}</h3>
            </div>
          ))}
        </div>

        <div className="specs-table">
          {specs.map((spec, index) => (
            <div key={index} className="spec-row">
              <div className="spec-name">
                <span className="spec-icon">{spec.icon}</span>
                <span>{spec.label}</span>
              </div>
              {visibleModels.map((model, idx) => (
                <div key={idx} className="spec-cell">
                  {model.specs[spec.key]}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="price-section">
          {visibleModels.map((model, index) => (
            <div key={index} className="price-item">
              <h3>{model.price}</h3>
              <button className="buy-button" onClick={() => addToCart({...model, quantity: 1})}>{t('buyNow')}</button>
            </div>
          ))}
        </div>


      </div>

      {startIndex > 0 && (
        <button className="scroll-btn prev" onClick={handlePrev}>‹</button>
      )}
      {startIndex + visibleCount < models.length && (
        <button className="scroll-btn next" onClick={handleNext}>›</button>
      )}
    </section>
  );
};

export default Compare;
