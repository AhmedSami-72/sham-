// Translation object with English and German text
const translations = {
    en: {
        pageTitle: "Restaurant - Delicious Moments",
        restaurantName: "Restaurant Name",
        tagline: "Delicious Moments Await – Authentic Taste, Always Fresh!",
        underConstruction: "This website is currently under construction, but we are open and accepting orders!",
        orderHeading: "Order Directly via WhatsApp",
        orderText: "Place your order quickly and easily through WhatsApp. We'll confirm your order and let you know when it's ready!",
        orderNow: "Order Now on WhatsApp",
        aboutHeading: "About Us",
        aboutText: "We serve handcrafted meals made with love and fresh ingredients. Whether you're craving something hearty or light – we have something for everyone!",
        findUs: "Find Us Here",
        address: "Hauptstraße 72, 97199 Ochsenfurt, Germany",
        footerText: "© 2023 Restaurant Name. All rights reserved."
    },
    de: {
        pageTitle: "Restaurant - Köstliche Momente",
        restaurantName: "Restaurant Name",
        tagline: "Köstliche Momente erwarten Sie – Authentischer Geschmack, immer frisch!",
        underConstruction: "Diese Website befindet sich im Aufbau, aber wir sind geöffnet und nehmen Bestellungen entgegen!",
        orderHeading: "Bestellen Sie direkt über WhatsApp",
        orderText: "Geben Sie Ihre Bestellung schnell und einfach über WhatsApp auf. Wir bestätigen Ihre Bestellung und informieren Sie, wenn sie fertig ist!",
        orderNow: "Jetzt über WhatsApp bestellen",
        aboutHeading: "Über Uns",
        aboutText: "Wir servieren handgefertigte Mahlzeiten mit Liebe und frischen Zutaten. Ob Sie etwas Herzhaftes oder Leichtes wünschen – wir haben für jeden etwas!",
        findUs: "Hier finden Sie uns",
        address: "Hauptstraße 72, 97199 Ochsenfurt, Deutschland",
        footerText: "© 2023 Restaurant Name. Alle Rechte vorbehalten."
    }
};

// Default language
let currentLanguage = 'en';

// Function to set the language
function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    
    // Update the language toggle button text
    document.getElementById('current-lang').textContent = language.toUpperCase();
    
    // Update all elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[language][key]) {
            if (element.tagName === 'INPUT') {
                element.value = translations[language][key];
            } else {
                element.textContent = translations[language][key];
            }
        }
    });
    
    // Update page title
    document.title = translations[language].pageTitle;
    
    // Save language preference to localStorage
    localStorage.setItem('preferredLanguage', language);
}

// Initialize language from localStorage or default to English
document.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'de')) {
        setLanguage(savedLanguage);
    } else {
        setLanguage('en');
    }
    
    // Add event listener to language toggle button
    const languageToggle = document.getElementById('language-toggle');
    languageToggle.addEventListener('click', () => {
        const newLanguage = currentLanguage === 'en' ? 'de' : 'en';
        setLanguage(newLanguage);
        
        // Add animation effect when changing language
        document.querySelectorAll('h1, h2, p').forEach(element => {
            element.classList.add('language-change');
            setTimeout(() => {
                element.classList.remove('language-change');
            }, 500);
        });
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add scroll reveal animation
    const revealElements = document.querySelectorAll('.container');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    };
    
    // Initial check
    revealOnScroll();
    
    // Add event listener for scroll
    window.addEventListener('scroll', revealOnScroll);
    
    // Add pulse effect to WhatsApp buttons
    const whatsappBtns = document.querySelectorAll('.whatsapp-btn, .floating-whatsapp');
    whatsappBtns.forEach(btn => {
        btn.addEventListener('mouseover', () => {
            btn.classList.add('pulse');
        });
        
        btn.addEventListener('mouseout', () => {
            setTimeout(() => {
                btn.classList.remove('pulse');
            }, 500);
        });
    });
});