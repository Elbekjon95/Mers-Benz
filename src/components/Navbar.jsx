import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import Cart from './Cart';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { cartCount } = useCart();
  const navRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.to(menuRef.current, {
        height: 'auto',
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      });
    }
  }, [isOpen]);

  return (
    <nav ref={navRef} className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Mercedes-Benz_Logo_2010.svg/960px-Mercedes-Benz_Logo_2010.svg.png" 
            alt="Mercedes-Benz" 
            className="logo-img"
          />
        </div>

        <ul className="navbar-menu">
          <li><a href="#models">{t('models')}</a></li>
          <li><a href="#about">{t('about')}</a></li>
          <li><a href="#interior">{t('interior')}</a></li>
          <li><a href="#compare">{t('compare')}</a></li>
        </ul>

        <div className="navbar-actions">
          <div className="cart-icon" onClick={() => setIsCartOpen(true)}>
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
          
          <div className="language-dropdown">
            <button className="lang-btn" onClick={() => setIsLangOpen(!isLangOpen)}>
              🌐 {language.toUpperCase()}
            </button>
            {isLangOpen && (
              <div className="lang-menu">
                <button onClick={() => { setLanguage('uz'); setIsLangOpen(false); }}>🇺🇿 UZ</button>
                <button onClick={() => { setLanguage('ru'); setIsLangOpen(false); }}>🇷🇺 RU</button>
                <button onClick={() => { setLanguage('en'); setIsLangOpen(false); }}>🇬🇧 EN</button>
              </div>
            )}
          </div>
        </div>

        <button 
          className={`hamburger ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div ref={menuRef} className="mobile-menu">
        <a href="#models" onClick={() => setIsOpen(false)}>{t('models')}</a>
        <a href="#about" onClick={() => setIsOpen(false)}>{t('about')}</a>
        <a href="#interior" onClick={() => setIsOpen(false)}>{t('interior')}</a>
        <a href="#compare" onClick={() => setIsOpen(false)}>{t('compare')}</a>
      </div>
      
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </nav>
  );
};

export default Navbar;
