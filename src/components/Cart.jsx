import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import './Cart.css';

// Telegram Bot sozlamalari - .env faylida sozlang
const BOT_TOKEN = import.meta.env.VITE_BOT_TOKEN;
const CHAT_ID = import.meta.env.VITE_CHAT_ID || '-1002669864097';

const Cart = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price?.replace(/[$,]/g, '') || 0);
    return sum + (price * item.quantity);
  }, 0);

  const sendToTelegram = async () => {
    setIsSubmitting(true);
    
    const orderDetails = cart.map(item => 
      `${item.name} x${item.quantity} - ${item.price}`
    ).join('\n');
    
    const message = `🚗 Yangi buyurtma!\n\n${orderDetails}\n\n💰 Jami: $${total.toFixed(2)}`;
    
    // Telegram yuborish
    if (BOT_TOKEN && BOT_TOKEN !== 'YOUR_BOT_TOKEN_HERE') {
      try {
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: 'HTML'
          })
        });
        if (!response.ok) console.error('Telegram yuborishda xatolik');
      } catch (error) {
        console.error('Telegram error:', error);
      }
    } else {
      console.warn('Bot token sozlanmagan. .env faylida VITE_BOT_TOKEN ni qo\'ying');
    }
    
    // Buyurtma qabul qilindi
    setOrderSuccess(true);
    setTimeout(() => {
      cart.forEach(item => removeFromCart(item.name));
      setOrderSuccess(false);
      onClose();
    }, 2000);
    
    setIsSubmitting(false);
  };

  if (!isOpen) return null;

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="cart-close" onClick={onClose}>×</button>
        <h2>🛒 {t('cart')}</h2>
        
        {orderSuccess ? (
          <div className="order-success">
            <h3>✅ {t('orderSuccess')}</h3>
            <p>{t('contactSoon')}</p>
          </div>
        ) : cart.length === 0 ? (
          <p className="empty-cart">{t('emptyCart')}</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, index) => (
                <div key={index} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{item.price}</p>
                  </div>
                  <div className="cart-item-controls">
                    <button onClick={() => updateQuantity(item.name, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.name, item.quantity + 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.name)}>🗑️</button>
                </div>
              ))}
            </div>
            
            <div className="cart-total">
              <h3>{t('total')}: ${total.toFixed(2)}</h3>
              <button 
                className="checkout-btn" 
                onClick={sendToTelegram}
                disabled={isSubmitting}
              >
                {isSubmitting ? t('sending') : t('checkout')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
