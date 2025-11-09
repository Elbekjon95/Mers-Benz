import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  uz: {
    // Compare Specs
    maxSpeed: "Maksimal tezlik",
    range: "Masofa",
    batteryCapacity: "Batareya quvvati",
    weight: "Og'irlik",
    payload: "Yuk ko'tarish",
    chargeTime: "Quvvatlash vaqti",
    batteriesCount: "Batareyalar soni",
    motorPower: "Motor quvvati",
    powerOutput: "Quvvat chiqishi",
    maxIncline: "Maksimal nishablik",
    shock: "Amortizator",
    safety: "Xavfsizlik",
    atmosphereLight: "Atmosfera yorug'ligi",
    
    // Navbar
    models: "Modellar",
    about: "Biz haqimizda",
    interior: "Interer",
    compare: "Solishtirish",
    
    // Slider
    slide1Title: "Eng Yaxshisi yoki Hech Narsa",
    slide1Subtitle: "Hashamat va mukammallik uyg'unligi",
    slide2Title: "Innovatsiya va Nafislik",
    slide2Subtitle: "Har bir detaldagi muhandislik mukammalligi",
    slide3Title: "Kuch va Qudrat",
    slide3Subtitle: "Sizni oldinga olib boruvchi quvvat",
    slide4Title: "Tengsiz Hashamat",
    slide4Subtitle: "Qulaylik va nafislik uchrashuvi",
    slide5Title: "Ilhom Beruvchi Dizayn",
    slide5Subtitle: "Ehtiros va aniqlik bilan yaratilgan",
    slide6Title: "Kelajak Texnologiyasi",
    slide6Subtitle: "Ertangi texnologiya bugundan boshlanadi",
    
    // Models
    modelsTitle: "Modellar",
    modelsSubtitle: "Mercedes-Benz modellarining to'liq qatorini ko'ring",
    seeMore: "BATAFSIL",
    luxuryPower: "Hashamat va quvvat",
    businessClass: "Biznes klassi",
    modernDesign: "Zamonaviy dizayn",
    legendarySUV: "Legendar SUV",
    sportsCar: "Sport avtomobil",
    electricSedan: "Elektr sedan",
    premiumSedan: "Premium sedan",
    sportSedan: "Sport sedan",
    comfortableSedan: "Qulay sedan",
    sportVersion: "Sport versiya",
    elegantCoupe: "Elegant coupe",
    compactSedan: "Kompakt sedan",
    powerfulEngine: "Kuchli motor",
    offroadCapability: "Off-road qobiliyati",
    sportSUV: "Sport SUV",
    fourDoorCoupe: "4 eshikli coupe",
    hypercar: "Giperkar",
    compactSport: "Kompakt sport",
    electricBusiness: "Elektr biznes",
    electricSUV: "Elektr SUV",
    addToCart: "Savatga qo'shish",
    quantity: "Miqdor",
    close: "Yopish",
    cart: "Savat",
    emptyCart: "Savat bo'sh",
    total: "Jami",
    checkout: "Sotib olish",
    orderSuccess: "Buyurtma qabul qilindi!",
    contactSoon: "Tez orada siz bilan bog'lanamiz",
    sending: "Yuborilmoqda...",
    engine: "Dvigatel",
    power: "Quvvat",
    maxSpeed: "Maksimal tezlik",
    price: "Narx",
    
    // About
    aboutTitle: "Yangi Avlod Modellar",
    aboutText1: "Mercedes-Benz yangi avlod avtomobillari eng so'nggi texnologiyalar va innovatsion yechimlar bilan jihozlangan. Har bir model mukammallik, qulaylik va xavfsizlikning yangi standartlarini belgilaydi.",
    aboutText2: "Elektr dvigatellari, sun'iy intellekt asosidagi yordamchi tizimlar va premium materiallar - bularning barchasi sizning haydash tajribangizni yangi bosqichga olib chiqadi.",
    aboutText3: "Mercedes-Benz bilan kelajak bugundan boshlanadi. Innovatsiya, hashamat va ishonchlilik - bu bizning kafolatimiz.",
    
    // Interior
    interiorTitle: "Ichki Interer - Komfort va Nafislik",
    interiorText1: "Mercedes-Benz interieri - bu zamonaviy texnologiya va klassik hashamatning mukammal uyg'unligi. Har bir detal diqqat bilan o'ylangan va eng yuqori sifatli materiallardan tayyorlangan.",
    interiorText2: "Premium teri qoplamalar, yog'och panellar va metall aksentlar sizga noyob his-tuyg'ularni taqdim etadi. Ergonomik o'rindiqlar uzoq safarlarda ham maksimal qulaylikni ta'minlaydi.",
    interiorText3: "Zamonaviy multimedia tizim, ambient yoritish va klimat nazorati - bularning barchasi sizning haydash tajribangizni yanada yoqimli qiladi.",
    
    // Engine
    engineTitle: "Quvvat va Texnologiya",
    engineText1: "Mercedes-Benz motorlari - bu muhandislik san'atining eng yuqori namunasi. Har bir dvigatel maksimal quvvat, samaradorlik va ishonchlilikni ta'minlash uchun yaratilgan.",
    engineText2: "Zamonaviy turbo texnologiyalar, gibrid tizimlar va elektr dvigatellari ajoyib tezlanish va yuqori tezlikni ta'minlaydi. Shu bilan birga, yonilg'i sarfi va ekologik standartlar ham eng yuqori darajada.",
    engineText3: "AMG Performance motorlari esa sport haydash uchun maxsus ishlab chiqilgan bo'lib, har bir aylanishda adrenalin va zavq bag'ishlaydi.",
    
    // Compare
    compareTitle: "XUSUSIYATLARNI SOLISHTIRING",
    compareSubtitle: "Taqqoslash uchun model qo'shing",
    buyNow: "SOTIB OLISH",
    
    // Footer
    company: "Kompaniya",
    career: "Karyera",
    contact: "Aloqa",
    innovation: "Innovatsiya",
    socialMedia: "Ijtimoiy tarmoqlar",
    allRights: "Barcha huquqlar himoyalangan",
    founder: "Sayt asoschisi"
  },
  ru: {
    // Compare Specs
    maxSpeed: "Максимальная скорость",
    range: "Дальность",
    batteryCapacity: "Емкость батареи",
    weight: "Вес",
    payload: "Грузоподъемность",
    chargeTime: "Время зарядки",
    batteriesCount: "Количество батарей",
    motorPower: "Мощность двигателя",
    powerOutput: "Выходная мощность",
    maxIncline: "Максимальный уклон",
    shock: "Амортизатор",
    safety: "Безопасность",
    atmosphereLight: "Атмосферное освещение",
    
    // Navbar
    models: "Модели",
    about: "О нас",
    interior: "Интерьер",
    compare: "Сравнение",
    
    // Slider
    slide1Title: "Лучшее или ничего",
    slide1Subtitle: "Гармония роскоши и совершенства",
    slide2Title: "Инновации и Элегантность",
    slide2Subtitle: "Инженерное совершенство в каждой детали",
    slide3Title: "Сила и Мощь",
    slide3Subtitle: "Мощность, которая движет вас вперед",
    slide4Title: "Несравненная Роскошь",
    slide4Subtitle: "Встреча комфорта и изысканности",
    slide5Title: "Вдохновляющий Дизайн",
    slide5Subtitle: "Создано со страстью и точностью",
    slide6Title: "Технологии Будущего",
    slide6Subtitle: "Завтрашние технологии начинаются сегодня",
    
    // Models
    modelsTitle: "Модели",
    modelsSubtitle: "Посмотрите полную линейку моделей Mercedes-Benz",
    seeMore: "ПОДРОБНЕЕ",
    luxuryPower: "Роскошь и мощь",
    businessClass: "Бизнес-класс",
    modernDesign: "Современный дизайн",
    legendarySUV: "Легендарный внедорожник",
    sportsCar: "Спортивный автомобиль",
    electricSedan: "Электрический седан",
    premiumSedan: "Премиум седан",
    sportSedan: "Спортивный седан",
    comfortableSedan: "Комфортный седан",
    sportVersion: "Спортивная версия",
    elegantCoupe: "Элегантное купе",
    compactSedan: "Компактный седан",
    powerfulEngine: "Мощный двигатель",
    offroadCapability: "Внедорожные возможности",
    sportSUV: "Спортивный внедорожник",
    fourDoorCoupe: "4-дверное купе",
    hypercar: "Гиперкар",
    compactSport: "Компактный спорт",
    electricBusiness: "Электрический бизнес",
    electricSUV: "Электрический внедорожник",
    addToCart: "Добавить в корзину",
    quantity: "Количество",
    close: "Закрыть",
    cart: "Корзина",
    emptyCart: "Корзина пуста",
    total: "Итого",
    checkout: "Купить",
    orderSuccess: "Заказ принят!",
    contactSoon: "Мы свяжемся с вами в ближайшее время",
    sending: "Отправка...",
    engine: "Двигатель",
    power: "Мощность",
    maxSpeed: "Максимальная скорость",
    price: "Цена",
    
    // About
    aboutTitle: "Модели Нового Поколения",
    aboutText1: "Автомобили нового поколения Mercedes-Benz оснащены новейшими технологиями и инновационными решениями. Каждая модель устанавливает новые стандарты совершенства, комфорта и безопасности.",
    aboutText2: "Электрические двигатели, системы помощи на основе искусственного интеллекта и премиальные материалы - все это выводит ваш опыт вождения на новый уровень.",
    aboutText3: "С Mercedes-Benz будущее начинается сегодня. Инновации, роскошь и надежность - это наша гарантия.",
    
    // Interior
    interiorTitle: "Интерьер - Комфорт и Изысканность",
    interiorText1: "Интерьер Mercedes-Benz - это идеальное сочетание современных технологий и классической роскоши. Каждая деталь тщательно продумана и изготовлена из материалов высочайшего качества.",
    interiorText2: "Премиальная кожаная обивка, деревянные панели и металлические акценты дарят вам уникальные ощущения. Эргономичные сиденья обеспечивают максимальный комфорт даже в длительных поездках.",
    interiorText3: "Современная мультимедийная система, окружающее освещение и климат-контроль - все это делает ваше вождение еще более приятным.",
    
    // Engine
    engineTitle: "Мощность и Технологии",
    engineText1: "Двигатели Mercedes-Benz - это высший образец инженерного искусства. Каждый двигатель создан для обеспечения максимальной мощности, эффективности и надежности.",
    engineText2: "Современные турбо-технологии, гибридные системы и электрические двигатели обеспечивают отличное ускорение и высокую скорость. При этом расход топлива и экологические стандарты находятся на высочайшем уровне.",
    engineText3: "Двигатели AMG Performance специально разработаны для спортивного вождения, даря адреналин и удовольствие на каждом повороте.",
    
    // Compare
    compareTitle: "СРАВНИТЬ ХАРАКТЕРИСТИКИ",
    compareSubtitle: "Добавьте модель для сравнения",
    buyNow: "КУПИТЬ СЕЙЧАС",
    
    // Footer
    company: "Компания",
    career: "Карьера",
    contact: "Контакты",
    innovation: "Инновации",
    socialMedia: "Социальные сети",
    allRights: "Все права защищены",
    founder: "Основатель сайта"
  },
  en: {
    // Compare Specs
    maxSpeed: "Max Speed",
    range: "Range",
    batteryCapacity: "Battery Capacity",
    weight: "Weight",
    payload: "Payload",
    chargeTime: "Charge Time",
    batteriesCount: "Number of Batteries",
    motorPower: "Motor Power",
    powerOutput: "Power Output",
    maxIncline: "Max Incline",
    shock: "Shock Absorption",
    safety: "Safety",
    atmosphereLight: "Atmosphere Light",
    
    // Navbar
    models: "Models",
    about: "About Us",
    interior: "Interior",
    compare: "Compare",
    
    // Slider
    slide1Title: "The Best or Nothing",
    slide1Subtitle: "Harmony of luxury and perfection",
    slide2Title: "Innovation and Elegance",
    slide2Subtitle: "Engineering excellence in every detail",
    slide3Title: "Power and Strength",
    slide3Subtitle: "Power that moves you forward",
    slide4Title: "Unmatched Luxury",
    slide4Subtitle: "Where comfort meets sophistication",
    slide5Title: "Inspiring Design",
    slide5Subtitle: "Crafted with passion and precision",
    slide6Title: "Future Technology",
    slide6Subtitle: "Tomorrow's technology starts today",
    
    // Models
    modelsTitle: "Models",
    modelsSubtitle: "Check out the entire line of Mercedes-Benz models",
    seeMore: "SEE MORE",
    luxuryPower: "Luxury and Power",
    businessClass: "Business Class",
    modernDesign: "Modern Design",
    legendarySUV: "Legendary SUV",
    sportsCar: "Sports Car",
    electricSedan: "Electric Sedan",
    premiumSedan: "Premium Sedan",
    sportSedan: "Sport Sedan",
    comfortableSedan: "Comfortable Sedan",
    sportVersion: "Sport Version",
    elegantCoupe: "Elegant Coupe",
    compactSedan: "Compact Sedan",
    powerfulEngine: "Powerful Engine",
    offroadCapability: "Off-road Capability",
    sportSUV: "Sport SUV",
    fourDoorCoupe: "4-door Coupe",
    hypercar: "Hypercar",
    compactSport: "Compact Sport",
    electricBusiness: "Electric Business",
    electricSUV: "Electric SUV",
    addToCart: "Add to Cart",
    quantity: "Quantity",
    close: "Close",
    cart: "Cart",
    emptyCart: "Cart is empty",
    total: "Total",
    checkout: "Checkout",
    orderSuccess: "Order received!",
    contactSoon: "We will contact you soon",
    sending: "Sending...",
    engine: "Engine",
    power: "Power",
    maxSpeed: "Max Speed",
    price: "Price",
    
    // About
    aboutTitle: "New Generation Models",
    aboutText1: "Mercedes-Benz new generation vehicles are equipped with the latest technologies and innovative solutions. Each model sets new standards of excellence, comfort and safety.",
    aboutText2: "Electric engines, AI-based assistance systems and premium materials - all of this takes your driving experience to a new level.",
    aboutText3: "With Mercedes-Benz, the future starts today. Innovation, luxury and reliability - this is our guarantee.",
    
    // Interior
    interiorTitle: "Interior - Comfort and Elegance",
    interiorText1: "Mercedes-Benz interior is a perfect combination of modern technology and classic luxury. Every detail is carefully thought out and made from the highest quality materials.",
    interiorText2: "Premium leather upholstery, wood panels and metal accents give you unique sensations. Ergonomic seats provide maximum comfort even on long journeys.",
    interiorText3: "Modern multimedia system, ambient lighting and climate control - all this makes your driving even more enjoyable.",
    
    // Engine
    engineTitle: "Power and Technology",
    engineText1: "Mercedes-Benz engines are the highest example of engineering art. Each engine is created to provide maximum power, efficiency and reliability.",
    engineText2: "Modern turbo technologies, hybrid systems and electric engines provide excellent acceleration and high speed. At the same time, fuel consumption and environmental standards are at the highest level.",
    engineText3: "AMG Performance engines are specially designed for sports driving, giving adrenaline and pleasure at every turn.",
    
    // Compare
    compareTitle: "COMPARE SPECIFICATIONS",
    compareSubtitle: "Add model to compare",
    buyNow: "BUY NOW",
    
    // Footer
    company: "Company",
    career: "Career",
    contact: "Contact",
    innovation: "Innovation",
    socialMedia: "Social Media",
    allRights: "All rights reserved",
    founder: "Website Founder"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('uz');
  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
