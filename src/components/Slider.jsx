import { useState, useEffect, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';
import LoadingScreen from './LoadingScreen';
import './Slider.css';

const Canvas = lazy(() => import('@react-three/fiber').then(mod => ({ default: mod.Canvas })));
const OrbitControls = lazy(() => import('@react-three/drei').then(mod => ({ default: mod.OrbitControls })));
const CarModel = lazy(() => import('./CarModel'));

const Slider = () => {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  
  const slides = [
    { title: t('slide1Title'), subtitle: t('slide1Subtitle') },
    { title: t('slide2Title'), subtitle: t('slide2Subtitle') },
    { title: t('slide3Title'), subtitle: t('slide3Subtitle') },
    { title: t('slide4Title'), subtitle: t('slide4Subtitle') },
    { title: t('slide5Title'), subtitle: t('slide5Subtitle') },
    { title: t('slide6Title'), subtitle: t('slide6Subtitle') }
  ];
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), isMobile ? 2000 : 1500);
    return () => clearTimeout(timer);
  }, [isMobile]);

  useEffect(() => {
    gsap.fromTo('.slide-content',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
  }, [current]);

  return (
    <div className="slider">
      {loading && <LoadingScreen />}
      <Canvas 
        camera={{ position: [5, 2, 5], fov: 50 }} 
        gl={{ 
          antialias: isMobile ? false : true,
          powerPreference: 'high-performance',
          alpha: false
        }}
        dpr={isMobile ? 0.8 : 1}
        frameloop="demand"
      >
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={3} />
        <directionalLight position={[-5, 3, 0]} intensity={2.5} />
        <pointLight position={[-5, 3, -5]} intensity={2} />
        <pointLight position={[5, 3, 5]} intensity={2} />
        <hemisphereLight intensity={1.5} />
        <Suspense fallback={null}>
          <CarModel />
        </Suspense>
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.3}
          enableDamping
          dampingFactor={0.1}
          makeDefault
        />
      </Canvas>

      <div className="slide-content">
        <h1>{slides[current].title}</h1>
        <p>{slides[current].subtitle}</p>
      </div>

      <div className="slide-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
