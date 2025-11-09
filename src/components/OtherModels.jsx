import './OtherModels.css';

const models = [
  { name: "A-Class", price: "$35,000", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&q=80" },
  { name: "CLA", price: "$38,000", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&q=80" },
  { name: "GLA", price: "$42,000", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&q=80" },
  { name: "GLB", price: "$45,000", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&q=80" },
  { name: "GLC", price: "$48,000", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&q=80" },
  { name: "GLE", price: "$58,000", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&q=80" },
  { name: "GLS", price: "$78,000", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&q=80" }
];

const OtherModels = () => {
  return (
    <section className="other-models">
      <h2>BOSHQA MODELLAR</h2>
      <p className="subtitle">Mercedes-Benz modellarining to'liq qatorini ko'ring</p>
      
      <div className="models-grid-container">
        {models.map((model, index) => (
          <div key={index} className="model-card-item">
            <div className="model-circle">
              <img src={model.image} alt={model.name} />
            </div>
            <h3>{model.name}</h3>
            <p className="price">{model.price}</p>
            <button className="see-btn">BATAFSIL</button>
          </div>
        ))}
        
        <div className="contact-card">
          <h3>MODEL TOPA OLMADINGIZMI?</h3>
          <p>Kontakt ma'lumotlaringizni qoldiring va biz sizga yordam beramiz</p>
          <input type="text" placeholder="+998 (__) ___-__-__" />
          <button className="send-btn">YUBORISH</button>
        </div>
      </div>
    </section>
  );
};

export default OtherModels;
