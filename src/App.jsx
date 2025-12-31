import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import PortalsPage from './pages/PortalsPage';
import WhatsAppChatbot from './components/WhatsAppChatbot';
import ParallaxBackground from './components/ParallaxBackground';
import ScrollProgressBar from './components/ScrollProgressBar';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';

// Create Language Context
export const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

const translations = {
  en: {
    // Header
    brand: "Shri Guru Services",
    searchPlaceholder: "Search services, items, or portals...",

    // Sales Hub
    salesHub: "Sales Hub",
    viewInventory: "View All Inventory",
    mobileDevices: "Mobile Devices",
    mobileDesc: "Latest models, screen replacements, accessories, and flashing.",
    pcLaptops: "PC & Laptops",
    pcDesc: "Custom builds, OS installation, troubleshooting, and service.",
    ramComponents: "RAM & Components",
    ramDesc: "High-speed DDR4/DDR5 RAM, SSD storage upgrades, and peripheral sales.",
    buy: "Buy",
    repair: "Repair",
    configure: "Configure",
    service: "Service",
    checkPrices: "Check Price List",
    newStock: "New Stock",
    popular: "Popular",

    // Services Hub
    servicesHub: "Services Hub",
    pricing: "Pricing",
    queue: "Queue",
    requestService: "Request Service via WhatsApp",

    // Info Grid
    digitalTasks: "Digital Tasks",
    designToPrint: "Design to Print",
    appDev: "App Dev",
    billing: "Billing",
    scholarshipPortals: "Scholarship Portals",
    jobPortals: "Job Portals",
    operations: "Operations",
    guruAds: "Guru Ads",
    promoters: "Promoters",
    systemStatus: "System Status",
    allOperational: "All Services Operational",
    viewAllPortals: "View All Portals",
    latestNotifications: "Latest Gov Notifications",
    clickToExplore: "Click to explore",

    // Portals Page
    scholarshipTitle: "Scholarship Portals",
    scholarshipDesc: "Apply for government scholarships and financial aid for education",
    jobTitle: "Job Portals",
    jobDesc: "Latest government job notifications and recruitment updates",
    visitPortal: "Visit Portal",
    needHelp: "Need Help with Applications?",
    helpDesc: "We provide assistance with applications, form filling, and document preparation",
    getHelp: "Get Application Help",
    home: "Home",

    // Shop Page
    categories: "categories",
    products: "products available",
    allCategories: "All",
    clickToInquire: "Click any item to inquire via WhatsApp",
    pricesMayVary: "Prices may vary. Contact for latest rates.",
    needHelpOrder: "Need Help?",
    helpOrderDesc: "Contact us on WhatsApp for inquiries, bulk orders, or custom requests",
    chatWithUs: "Chat with Us",

    // Mobile Menu
    menu: "Menu",
    services: "Services",
    about: "About",
    contact: "Contact",

    // Location
    viewOnMaps: "View on Maps",
    visitUs: "Visit Us",
    call: "Call",
    hours: "Hours",
    getDirections: "Get Directions",

    // All Inventory
    allInventory: "All Inventory",
    filterAll: "All",
    filterMobile: "Mobile Devices",
    filterPC: "PC & Laptops",
    filterComponents: "Components",
  },
  kn: {
    // Header
    brand: "ಶ್ರೀ ಗುರು ಸರ್ವೀಸಸ್",
    searchPlaceholder: "ಸೇವೆಗಳು, ವಸ್ತುಗಳು ಹುಡುಕಿ...",

    // Sales Hub
    salesHub: "ಮಾರಾಟ ಹಬ್",
    viewInventory: "ಎಲ್ಲಾ ಸ್ಟಾಕ್ ನೋಡಿ",
    mobileDevices: "ಮೊಬೈಲ್ ಸಾಧನಗಳು",
    mobileDesc: "ಇತ್ತೀಚಿನ ಮಾದರಿಗಳು, ಸ್ಕ್ರೀನ್ ಬದಲಾವಣೆ, ಬಿಡಿ ಭಾಗಗಳು.",
    pcLaptops: "PC ಮತ್ತು ಲ್ಯಾಪ್‌ಟಾಪ್",
    pcDesc: "ಕಸ್ಟಮ್ ಬಿಲ್ಡ್, OS ಇನ್‌ಸ್ಟಾಲೇಶನ್, ಸಮಸ್ಯಾ ಪರಿಹಾರ.",
    ramComponents: "RAM ಮತ್ತು ಭಾಗಗಳು",
    ramDesc: "ಹೈ-ಸ್ಪೀಡ್ DDR4/DDR5 RAM, SSD ಅಪ್‌ಗ್ರೇಡ್.",
    buy: "ಖರೀದಿಸಿ",
    repair: "ರಿಪೇರಿ",
    configure: "ಕಾನ್ಫಿಗರ್",
    service: "ಸೇವೆ",
    checkPrices: "ಬೆಲೆ ಪರಿಶೀಲಿಸಿ",
    newStock: "ಹೊಸ ಸ್ಟಾಕ್",
    popular: "ಜನಪ್ರಿಯ",

    // Services Hub
    servicesHub: "ಸೇವಾ ಹಬ್",
    pricing: "ಬೆಲೆ",
    queue: "ಸರತಿ",
    requestService: "WhatsApp ಮೂಲಕ ಸೇವೆ ಕೋರಿ",

    // Info Grid
    digitalTasks: "ಡಿಜಿಟಲ್ ಕಾರ್ಯಗಳು",
    designToPrint: "ಡಿಸೈನ್ ಟು ಪ್ರಿಂಟ್",
    appDev: "ಆಪ್ ಡೆವ್",
    billing: "ಬಿಲ್ಲಿಂಗ್",
    scholarshipPortals: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",
    jobPortals: "ಉದ್ಯೋಗ ಪೋರ್ಟಲ್",
    operations: "ಕಾರ್ಯಾಚರಣೆ",
    guruAds: "ಗುರು ಜಾಹೀರಾತು",
    promoters: "ಪ್ರಮೋಟರ್ಸ್",
    systemStatus: "ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ",
    allOperational: "ಎಲ್ಲಾ ಸೇವೆಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿವೆ",
    viewAllPortals: "ಎಲ್ಲಾ ಪೋರ್ಟಲ್ ನೋಡಿ",
    latestNotifications: "ಇತ್ತೀಚಿನ ಸರ್ಕಾರಿ ಅಧಿಸೂಚನೆಗಳು",
    clickToExplore: "ಅನ್ವೇಷಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ",

    // Portals Page
    scholarshipTitle: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",
    scholarshipDesc: "ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    jobTitle: "ಉದ್ಯೋಗ ಪೋರ್ಟಲ್",
    jobDesc: "ಇತ್ತೀಚಿನ ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಅಧಿಸೂಚನೆಗಳು",
    visitPortal: "ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
    needHelp: "ಅರ್ಜಿ ಸಹಾಯ ಬೇಕೇ?",
    helpDesc: "ನಾವು ಅರ್ಜಿ, ಫಾರ್ಮ್ ಭರ್ತಿ ಮತ್ತು ದಾಖಲೆ ತಯಾರಿಕೆಯಲ್ಲಿ ಸಹಾಯ ಒದಗಿಸುತ್ತೇವೆ",
    getHelp: "ಸಹಾಯ ಪಡೆಯಿರಿ",
    home: "ಹೋಮ್",

    // Shop Page
    categories: "ವಿಭಾಗಗಳು",
    products: "ಉತ್ಪನ್ನಗಳು ಲಭ್ಯವಿದೆ",
    allCategories: "ಎಲ್ಲಾ",
    clickToInquire: "WhatsApp ಮೂಲಕ ವಿಚಾರಿಸಲು ಯಾವುದೇ ಐಟಂ ಕ್ಲಿಕ್ ಮಾಡಿ",
    pricesMayVary: "ಬೆಲೆಗಳು ಬದಲಾಗಬಹುದು. ಇತ್ತೀಚಿನ ದರಗಳಿಗೆ ಸಂಪರ್ಕಿಸಿ.",
    needHelpOrder: "ಸಹಾಯ ಬೇಕೇ?",
    helpOrderDesc: "ವಿಚಾರಣೆಗಳು, ಬೃಹತ್ ಆದೇಶಗಳು ಅಥವಾ ಕಸ್ಟಮ್ ವಿನಂತಿಗಳಿಗಾಗಿ WhatsApp ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ",
    chatWithUs: "ನಮ್ಮೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ",

    // Mobile Menu
    menu: "ಮೆನು",
    services: "ಸೇವೆಗಳು",
    about: "ಬಗ್ಗೆ",
    contact: "ಸಂಪರ್ಕಿಸಿ",

    // Location
    viewOnMaps: "ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ",
    visitUs: "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ",
    call: "ಕರೆ ಮಾಡಿ",
    hours: "ಸಮಯ",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ",

    // All Inventory
    allInventory: "ಎಲ್ಲಾ ಸ್ಟಾಕ್",
    filterAll: "ಎಲ್ಲಾ",
    filterMobile: "ಮೊಬೈಲ್ ಸಾಧನಗಳು",
    filterPC: "PC ಮತ್ತು ಲ್ಯಾಪ್‌ಟಾಪ್",
    filterComponents: "ಭಾಗಗಳು",
  }
};


function App() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <TooltipProvider>
        <BrowserRouter>
          <div className="app-container has-parallax-bg">
            {/* Premium scroll progress indicator */}
            <ScrollProgressBar />

            {/* Enhanced Aurora Background - auto-detects theme */}
            <ParallaxBackground
              intensity={0.9}
              speed={0.8}
              enableMouseTrack
              enableBreathing
            />

            {/* Main Content */}
            <div className="container">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop/:category" element={<ShopPage />} />
                <Route path="/shop/:category/:subcategory" element={<ShopPage />} />
                <Route path="/portals/scholarships" element={<PortalsPage type="scholarships" />} />
                <Route path="/portals/jobs" element={<PortalsPage type="jobs" />} />
              </Routes>
            </div>

            <WhatsAppChatbot />

            {/* Toast notifications */}
            <Toaster position="top-right" richColors />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageContext.Provider>
  );
}

export default App;
