import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import './Interior.css';

gsap.registerPlugin(ScrollTrigger);

const Interior = () => {
  const { t } = useLanguage();
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: -50 },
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

      gsap.fromTo(textRef.current,
        { opacity: 0, x: 50 },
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
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="interior">
      <div className="interior-content">
        <div ref={imageRef} className="interior-image">
          <img src="/img/2.png" alt="Mercedes-Benz Interior" />
        </div>

        <div ref={textRef} className="interior-text">
          <h2>{t('interiorTitle')}</h2>
          <p>{t('interiorText1')}</p>
          <p>{t('interiorText2')}</p>
          <p>{t('interiorText3')}</p>
        </div>
      </div>
    </section>
  );
};

export default Interior;
