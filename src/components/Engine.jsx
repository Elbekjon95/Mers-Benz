import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import './Engine.css';

gsap.registerPlugin(ScrollTrigger);

const Engine = () => {
  const { t } = useLanguage();
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            once: true
          }
        }
      );

      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            once: true
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="engine">
      <div className="engine-content">
        <div ref={textRef} className="engine-text">
          <h2>{t('engineTitle')}</h2>
          <p>{t('engineText1')}</p>
          <p>{t('engineText2')}</p>
          <p>{t('engineText3')}</p>
        </div>

        <div ref={imageRef} className="engine-image">
          <img src="/img/3.png" alt="Mercedes-Benz Engine" />
        </div>
      </div>
    </section>
  );
};

export default Engine;
