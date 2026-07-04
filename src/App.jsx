import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Menu, X, Send, Heart, MapPin, Clock, ArrowRight, 
  Gift, Sparkles, ChevronDown, Check, Package, 
  Award, HeartHandshake, Smile, RefreshCw
} from 'lucide-react';

// Product Catalog extracted from WhatsApp Catalog screenshots
const products = [
  {
    id: 1,
    name: 'Chai Biscuit Candle',
    category: 'Decor',
    price: 100,
    originalPrice: 125,
    description: 'A nostalgic cutting chai glass filled with milk tea fragrance, featuring a realistic handcrafted wax biscuit.',
    image: '/images/chai_biscuit_candle.jpg',
    tag: 'Nostalgic Custom'
  },
  {
    id: 2,
    name: 'Wooden Boat Candle',
    category: 'Decor',
    price: 500,
    originalPrice: 550,
    description: 'An elegant boat-shaped wooden trough filled with clean soy wax, adorned with beautiful wax rose blooms.',
    image: '/images/wooden_boat_candle.jpg',
    tag: 'Luxury Decor'
  },
  {
    id: 3,
    name: 'Laddu Candles (Set of 4)',
    category: 'Festive',
    price: 72, // 18 per laddu
    originalPrice: 80,
    description: 'Realistic orange laddu-shaped wax candles textured with fine details and finished with real silver foil (vark).',
    image: '/images/laddu_candles.jpg',
    tag: 'Best Seller'
  },
  {
    id: 4,
    name: 'Traditional Urli Candle',
    category: 'Festive',
    price: 125,
    originalPrice: 175,
    description: 'Polished brass/metal urli bowl candle decorated with handcrafted marigold and rose wax petals on the surface.',
    image: '/images/urli_candle.jpg',
    tag: 'Festive Essential'
  },
  {
    id: 5,
    name: 'Urli Tealight Hamper',
    category: 'Gift Hampers',
    price: 300,
    originalPrice: 400,
    description: 'A premium gold-embossed gift hamper including a brass urli candle and six floral wax tealights.',
    image: '/images/urli_tlight_hamper.jpg',
    tag: 'Premium Hamper'
  },
  {
    id: 6,
    name: 'Floating Daisy Candles',
    category: 'Decor',
    price: 18,
    originalPrice: 20,
    description: 'Delicate daisy-shaped floating candles, cast in pastel shades. Perfect for water bowls and centerpieces.',
    image: '/images/floating_daisy_candles.jpg',
    tag: 'Trending'
  },
  {
    id: 7,
    name: 'Modak Candle',
    category: 'Festive',
    price: 18,
    originalPrice: 20,
    description: 'Traditional modak-shaped candles in soft white and yellow. Perfect for auspicious celebrations.',
    image: '/images/modak_candle.jpg',
    tag: 'Festive Special'
  },
  {
    id: 8,
    name: 'Festival Season Combo',
    category: 'Gift Hampers',
    price: 350,
    originalPrice: 450,
    description: 'A beautiful combo package featuring a divine rose-shaped candle and an intricate acrylic traditional rangoli.',
    image: '/images/festival_season_combo.jpg',
    tag: 'Perfect Gift'
  },
  {
    id: 9,
    name: 'Rose Romance Tealights',
    category: 'Decor',
    price: 50,
    originalPrice: 60,
    description: 'A collection of heart and rose shaped tealight candles in romantic lavender, rose pink, and sage green.',
    image: '/images/rose_candles.jpg',
    tag: 'Aromatherapy'
  }
];

// Gallery images (combination of product shots and style inspiration from Instagram feed)
const galleryItems = [
  { id: 1, category: 'Festive', title: 'Festive Laddu & Modak Setup', image: '/images/laddu_candles.jpg' },
  { id: 2, category: 'Gift Hampers', title: 'Luxury Festival Combo Box', image: '/images/festival_season_combo.jpg' },
  { id: 3, category: 'Decor', title: 'Rose Garden Wooden Boat', image: '/images/wooden_boat_candle.jpg' },
  { id: 4, category: 'Decor', title: 'Nostalgic Chai Glass Glow', image: '/images/chai_biscuit_candle.jpg' },
  { id: 5, category: 'Festive', title: 'Traditional Brass Urli Glow', image: '/images/urli_candle.jpg' },
  { id: 6, category: 'Gift Hampers', title: 'Urli & Floral Hamper Packing', image: '/images/urli_tlight_hamper.jpg' },
  { id: 7, category: 'Decor', title: 'Pastel Floating Daisies', image: '/images/floating_daisy_candles.jpg' },
  { id: 8, category: 'Behind the Scenes', title: 'Hand-pouring Soy Wax', image: '/images/hero_candles.jpg' },
  { id: 9, category: 'Corporate Orders', title: 'Bulk Diwali Orders Ready', image: '/images/rose_candles.jpg' }
];

// Google-style reviews
const reviews = [
  {
    id: 1,
    name: 'Priyanka Shah',
    rating: 5,
    date: 'Diwali 2025',
    text: 'Ordered 50 Laddu candles for corporate gifting. Every client loved them! They look so real that people almost mistook them for actual laddus. Beautiful packaging.'
  },
  {
    id: 2,
    name: 'Anjali Desai',
    rating: 5,
    date: '2 weeks ago',
    text: 'The Wooden Boat candle is a masterpiece! It fills my living room with a divine rose scent even when not lit. You can feel the love and craftsmanship in it.'
  },
  {
    id: 3,
    name: 'Rohan Mehta',
    rating: 5,
    date: '1 month ago',
    text: 'Great customer service on WhatsApp. Rakhi helped me customize a wedding return gift hamper within my budget. Delivery was on time and transit packing was very safe.'
  }
];

// FAQS
const faqs = [
  {
    q: 'Can I customize my candles and gift hampers?',
    a: 'Absolutely! You can choose your containers (brass urli, wooden boat, ceramic bowls), candle fragrances, and decorative toppings. Use our interactive builder below or text us directly on WhatsApp to design your perfect hamper.'
  },
  {
    q: 'Do you take bulk orders for weddings and corporate events?',
    a: 'Yes, we specialize in bulk orders for weddings, baby showers, housewarming, corporate gifting, and return gifts. We offer custom branding, card inserts, and tailored gift box packaging. Please contact us 2-3 weeks in advance.'
  },
  {
    q: 'How do I place an order?',
    a: 'Since all our candles are handmade to order, we do not have an automated checkout. Simply click the "Order on WhatsApp" button on any product card or use our custom builder. It will connect you directly to Rakhi on WhatsApp to confirm details.'
  },
  {
    q: 'Do you ship across India?',
    a: 'Yes, we ship pan-India. We pack our candles with extreme care (using bubble wrap, sturdy boxes, and climate considerations) to ensure they arrive in perfect condition without melting or cracking.'
  },
  {
    q: 'What type of wax do you use?',
    a: 'We use 100% premium, eco-friendly soy wax and high-quality fragrance oils. Soy wax burns cleaner, soot-free, and lasts significantly longer than paraffin wax, making it safe for your home and family.'
  }
];

// Customizer Options
const customizerContainers = [
  { id: 'urli', name: 'Traditional Brass Urli', price: 150, image: '/images/urli_candle.jpg' },
  { id: 'boat', name: 'Handcarved Wooden Boat', price: 200, image: '/images/wooden_boat_candle.jpg' },
  { id: 'bowl', name: 'Terracotta Ceramic Bowl', price: 80, image: '/images/chai_biscuit_candle.jpg' },
  { id: 'glass', name: 'Elegant Glass Jar', price: 50, image: '/images/rose_candles.jpg' }
];

const customizerFragrances = [
  { id: 'rose', name: 'Rose & Oud (Mystic Floral)', price: 0, color: 'bg-red-400' },
  { id: 'lavender', name: 'French Lavender (Calming)', price: 0, color: 'bg-purple-300' },
  { id: 'lemongrass', name: 'Lemongrass & Sage (Fresh)', price: 0, color: 'bg-brand-sage' },
  { id: 'sandalwood', name: 'Sandalwood & Cardamom (Warm)', price: 0, color: 'bg-brand-gold' }
];

const customizerToppings = [
  { id: 'rose_petals', name: 'Dried Rose Petals', price: 15, color: 'bg-red-500' },
  { id: 'silver_foil', name: 'Silver Foil (Vark)', price: 25, color: 'bg-slate-300' },
  { id: 'marigold', name: 'Marigold Flakes', price: 15, color: 'bg-amber-500' },
  { id: 'jasmine', name: 'Jasmine Buds', price: 20, color: 'bg-white border border-slate-300' }
];

const customizerPackagings = [
  { id: 'none', name: 'Standard Eco Kraft Box', price: 0 },
  { id: 'premium', name: 'Premium Gold & Ivory Hamper Box', price: 100 },
  { id: 'brocade', name: 'Festive Brocade Pouch', price: 60 }
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryTab, setActiveGalleryTab] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [faqOpen, setFaqOpen] = useState(null);
  
  // Customizer State
  const [selectedContainer, setSelectedContainer] = useState(customizerContainers[0]);
  const [selectedFragrance, setSelectedFragrance] = useState(customizerFragrances[0]);
  const [selectedToppings, setSelectedToppings] = useState([customizerToppings[0].id]);
  const [selectedPackaging, setSelectedPackaging] = useState(customizerPackagings[0]);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', purpose: 'General Enquiry', message: '' });

  // Handle scroll detection for sticky navbar style changes
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate Customizer Price
  const customizerTotalPrice = 200 + 
    selectedContainer.price + 
    selectedFragrance.price + 
    selectedToppings.reduce((total, id) => {
      const topping = customizerToppings.find(t => t.id === id);
      return total + (topping ? topping.price : 0);
    }, 0) + 
    selectedPackaging.price;

  // Toggle topping selection
  const handleToppingToggle = (id) => {
    if (selectedToppings.includes(id)) {
      setSelectedToppings(selectedToppings.filter(tId => tId !== id));
    } else {
      setSelectedToppings([...selectedToppings, id]);
    }
  };

  // Build WhatsApp Customizer Link
  const getCustomizerWhatsAppLink = () => {
    const toppingsList = selectedToppings.map(id => {
      const t = customizerToppings.find(item => item.id === id);
      return t ? t.name : '';
    }).join(', ') || 'None';

    const message = `Hi Rakhi! I would like to order a Custom Candle Hamper via your website:
• Container: ${selectedContainer.name}
• Fragrance: ${selectedFragrance.name}
• Toppings: ${toppingsList}
• Packaging: ${selectedPackaging.name}
• Estimated Total: ₹${customizerTotalPrice}

Please confirm availability and dispatch dates. Thank you!`;

    return `https://wa.me/919892201185?text=${encodeURIComponent(message)}`;
  };

  // Build WhatsApp Product Link
  const getProductWhatsAppLink = (product) => {
    const message = `Hi Rakhi! I am interested in ordering:
• Product: ${product.name}
• Price: ₹${product.price}

Please let me know how to proceed. Thank you!`;
    return `https://wa.me/919892201185?text=${encodeURIComponent(message)}`;
  };

  // Build Contact Form WhatsApp Action
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const message = `Hi Rakhi! I filled out the contact form on your website:
• Name: ${formData.name}
• Purpose: ${formData.purpose}
• Message: ${formData.message}`;

    window.open(`https://wa.me/919892201185?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-brand-ivory min-h-screen selection:bg-brand-gold/30 selection:text-brand-charcoal bg-mandala-pattern">
      
      {/* Dynamic Background Motif (barely visible floating elements for premium aesthetic) */}
      <div className="absolute top-[20%] left-4 w-64 h-64 border border-brand-gold/10 rounded-full pointer-events-none opacity-20 hidden md:block"></div>
      <div className="absolute top-[50%] right-8 w-96 h-96 border border-brand-gold/5 rounded-full pointer-events-none opacity-25 hidden md:block"></div>
      <div className="absolute top-[75%] left-10 w-80 h-80 border border-brand-gold/10 rounded-full pointer-events-none opacity-20 hidden md:block"></div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919892201185?text=Hi%2C%20I%20came%20across%20your%20website%20and%20would%20like%20to%20enquire%20about%20your%20handmade%20candles."
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-luxury hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Contact on WhatsApp"
      >
        {/* Customized pulse effect */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping -z-10"></span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.01 11.997 1.01c-5.442 0-9.87 4.372-9.875 9.8.001 1.778.483 3.51 1.396 5.035l-1.004 3.666 3.791-.983zm13.111-7.25c-.218-.109-1.285-.626-1.484-.697-.197-.071-.341-.109-.485.109-.144.218-.557.697-.682.842-.124.144-.249.163-.466.054-.218-.109-.918-.334-1.748-1.066-.645-.568-1.08-1.269-1.206-1.484-.127-.218-.014-.336.095-.445.099-.098.218-.249.327-.373.109-.124.145-.213.218-.354.072-.141.036-.263-.018-.372-.054-.109-.485-1.155-.664-1.579-.175-.417-.367-.361-.504-.368-.13-.006-.279-.008-.427-.008-.149 0-.391.055-.595.275-.205.22-.781.753-.781 1.838 0 1.085.8 2.134.91 2.285.11.15 1.577 2.376 3.82 3.327.534.227.951.363 1.277.465.536.168 1.023.144 1.408.087.43-.064 1.285-.518 1.465-1.02.18-.501.18-.931.126-1.02-.053-.087-.197-.134-.416-.243z"/>
        </svg>
      </a>

      {/* LIGHTBOX FOR MASONRY GALLERY */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-charcoal/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl shadow-luxury bg-brand-cream p-1"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 bg-brand-charcoal/50 hover:bg-brand-charcoal text-white p-2 rounded-full transition-colors z-10"
              >
                <X size={20} />
              </button>
              <img 
                src={lightboxImage.image} 
                alt={lightboxImage.title} 
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="p-4 text-center">
                <span className="text-xs tracking-widest text-brand-gold font-medium uppercase">{lightboxImage.category}</span>
                <h3 className="font-serif text-lg text-brand-charcoal mt-1">{lightboxImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER & NAVBAR */}
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 border border-brand-gold rounded-full flex items-center justify-center overflow-hidden bg-brand-cream/80">
              {/* Dynamic SVG Candle Icon */}
              <svg viewBox="0 0 100 100" className="w-6 h-6 text-brand-gold">
                <rect x="42" y="45" width="16" height="45" rx="3" fill="currentColor" opacity="0.8" />
                <line x1="50" y1="45" x2="50" y2="30" stroke="currentColor" strokeWidth="4" />
                <path d="M50 12 C56 22, 50 30, 50 30 C50 30, 44 22, 50 12 Z" fill="#C25A3F" className="candle-glow-flame" />
              </svg>
            </div>
            <div>
              <span className="font-serif text-lg tracking-widest uppercase font-bold text-brand-charcoal group-hover:text-brand-gold transition-colors block">
                Radiance
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase text-brand-gold -mt-1 block">
                by Rakhi
              </span>
            </div>
          </a>

          {/* Desktop Navigation links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            {['Home', 'About', 'Products', 'Custom Builder', 'Gallery', 'Reviews', 'FAQ', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-brand-warmText hover:text-brand-gold transition-colors relative py-1 group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* WhatsApp CTA Action */}
          <div className="hidden lg:block">
            <a 
              href="https://wa.me/919892201185" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-brand-charcoal text-brand-cream border border-brand-charcoal hover:bg-transparent hover:text-brand-charcoal hover:border-brand-gold text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 shadow-soft"
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brand-charcoal hover:text-brand-gold transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-brand-cream z-30 pt-24 px-8 flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-5 text-lg font-serif text-brand-charcoal">
              {['Home', 'About', 'Products', 'Custom Builder', 'Gallery', 'Reviews', 'FAQ', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-brand-gold transition-colors tracking-wide py-2 border-b border-brand-beige/50"
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-4">
              <a 
                href="https://wa.me/919892201185" 
                className="w-full text-center py-3 bg-brand-gold text-brand-charcoal font-semibold uppercase tracking-widest text-xs rounded-full shadow-soft"
                onClick={() => setMobileMenuOpen(false)}
              >
                Chat on WhatsApp
              </a>
              <a 
                href="https://instagram.com/radiance__by_rakhi" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 border border-brand-charcoal text-brand-charcoal font-semibold uppercase tracking-widest text-xs rounded-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Follow on Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="home" className="relative z-10 min-h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with warm overlay */}
        <div className="absolute inset-0 bg-cover bg-center -z-10 bg-no-repeat" style={{ backgroundImage: "url('/images/hero_candles.jpg')" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/80 via-brand-charcoal/60 to-brand-charcoal/90"></div>
        </div>

        {/* Minimal Subtle Golden Texture overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_70%)] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center text-brand-cream relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-gold/30 bg-brand-cream/10 backdrop-blur-sm text-xs font-semibold uppercase tracking-widest text-brand-gold mb-6">
              <Sparkles size={12} />
              100% Handcrafted Soy Candles
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight tracking-wide max-w-4xl mx-auto">
              Handcrafted Candles That Light Every Celebration
            </h1>
            
            <p className="mt-6 text-base sm:text-lg md:text-xl text-brand-cream/80 max-w-2xl mx-auto font-light leading-relaxed">
              Infuse warmth, light, and positive vibes into your home with our luxury soy candles. Custom-curated return gifts, wedding favors, and festive hampers.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#products" 
                className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 text-brand-charcoal font-semibold uppercase tracking-widest text-xs rounded-full shadow-gold hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Collection
                <ArrowRight size={14} />
              </a>
              <a 
                href="https://wa.me/919892201185?text=Hi%20Rakhi!%20I'd%20like%20to%20know%20more%20about%20your%20custom%20candle%20gift%20boxes."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 border border-brand-cream/30 hover:border-brand-gold bg-brand-cream/5 hover:bg-brand-cream/15 backdrop-blur-sm text-brand-cream hover:text-brand-cream font-semibold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </motion.div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-70 animate-bounce">
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-brand-cream/60 mb-2">Scroll to discover</span>
            <ChevronDown size={16} className="text-brand-gold" />
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-brand-cream/40 border-y border-brand-gold/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story Content */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Our Journey</span>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-charcoal tracking-wide mb-6 leading-tight">
                Crafting Light, Warmth & Positive Vibes
              </h2>
              
              <div className="space-y-6 text-brand-warmText leading-relaxed">
                <p>
                  Welcome to <strong className="text-brand-charcoal">Radiance by Rakhi</strong>, founded by Rakhi R Gokani. What started as a passion for creative expression has blossomed into an Indian artisanal brand dedicated to crafting high-end, toxin-free decorative candles.
                </p>
                <p>
                  Every candle in our catalog is lovingly poured by hand using 100% natural, premium soy wax. We custom blend fragrances like Rose, Oud, and Lavender with classic Indian themes to create sensory masterpieces that fit beautifully into modern homes.
                </p>
                <p className="font-medium text-brand-terracotta">
                  "We believe that a candle is not just a light source; it is a catalyst for creating warmth, lingering memories, and positive energies."
                </p>
              </div>

              {/* Founder Tag */}
              <div className="mt-8 flex items-center gap-4">
                <div className="h-[1px] w-12 bg-brand-gold"></div>
                <div>
                  <h4 className="font-serif font-bold text-brand-charcoal">Rakhi R Gokani</h4>
                  <p className="text-xs text-brand-gold uppercase tracking-wider">Founder & Lead Artisan</p>
                </div>
              </div>
            </div>

            {/* Showcase Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-luxury border-4 border-white aspect-[4/5] max-w-sm mx-auto group">
                <img 
                  src="/images/wooden_boat_candle.jpg" 
                  alt="Crafting candles" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-brand-cream">
                  <span className="text-[10px] tracking-widest uppercase text-brand-gold font-bold">Signature Art</span>
                  <h3 className="font-serif text-xl mt-1">100% Handcrafted</h3>
                </div>
              </div>
              
              {/* Back decoration */}
              <div className="absolute -top-6 -right-6 w-full h-full border border-brand-gold/20 rounded-2xl -z-10 max-w-sm mx-auto hidden sm:block"></div>
              
              {/* Overlay Badge */}
              <div className="absolute -bottom-4 -left-4 bg-brand-cream border border-brand-gold/30 p-4 rounded-xl shadow-luxury max-w-[180px] z-20 text-center hidden sm:block">
                <span className="text-2xl font-bold text-brand-terracotta block">Pan India</span>
                <span className="text-[10px] uppercase tracking-wider text-brand-charcoal block mt-1 font-semibold">Careful Home Delivery</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-brand-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Our Core Pillars</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal tracking-wide mb-4">Why Choose Radiance</h2>
            <p className="text-sm text-brand-warmText">Every single detail is carefully designed to bring clean, luxury craftsmanship to your doorstep.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Smile className="text-brand-gold" size={28} />,
                title: '100% Handmade',
                desc: 'Poured in small batches, ensuring exceptional quality control and artistic attention in every flame.'
              },
              {
                icon: <Package className="text-brand-gold" size={28} />,
                title: 'Eco-Friendly Wax',
                desc: 'Clean burning soy wax that is completely non-toxic, paraffin-free, and soot-free for indoor safety.'
              },
              {
                icon: <Gift className="text-brand-gold" size={28} />,
                title: 'Custom Gifting',
                desc: 'Bespoke tags, card designs, and fragrances tailored exactly for weddings, corporates, and return gifts.'
              },
              {
                icon: <Award className="text-brand-gold" size={28} />,
                title: 'Exquisite Indian Designs',
                desc: 'From Laddu and Modak shapes to brass urlis, celebrating classic Indian heritage with modern elegance.'
              }
            ].map((pillar, idx) => (
              <div 
                key={idx} 
                className="bg-brand-cream border border-brand-gold/10 p-8 rounded-2xl shadow-soft hover:shadow-gold hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/5 flex items-center justify-center mb-6">
                  {pillar.icon}
                </div>
                <h3 className="font-serif text-lg text-brand-charcoal font-semibold mb-3">{pillar.title}</h3>
                <p className="text-xs text-brand-warmText leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="py-24 bg-brand-cream/20 border-t border-brand-gold/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Shop Our catalog</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal tracking-wide">Signature Creations</h2>
            </div>
            <p className="text-sm text-brand-warmText max-w-md">
              Order directly via WhatsApp. Select any creation to customize or inquire about bulk pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div 
                key={product.id}
                className="group bg-brand-cream border border-brand-gold/10 rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all duration-500"
              >
                {/* Product Image Wrapper */}
                <div className="relative aspect-square overflow-hidden bg-brand-beige/20">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Decorative tag */}
                  <span className="absolute top-4 left-4 bg-brand-cream/90 backdrop-blur-sm border border-brand-gold/30 text-brand-charcoal px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest">
                    {product.tag}
                  </span>
                </div>

                {/* Product Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-serif text-xl text-brand-charcoal group-hover:text-brand-gold transition-colors font-semibold">
                      {product.name}
                    </h3>
                    <div className="text-right">
                      <span className="text-brand-gold font-bold">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-[11px] line-through text-brand-warmText/60 block -mt-1">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-xs text-brand-warmText leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-2">
                    <a 
                      href={getProductWhatsAppLink(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-3 bg-brand-charcoal hover:bg-transparent text-brand-cream hover:text-brand-charcoal border border-brand-charcoal hover:border-brand-gold text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                        <path d="M12.003 21.003c-1.63 0-3.17-.423-4.52-1.162l-3.92 1.026 1.05-3.82c-.8-1.4-1.22-2.98-1.22-4.63 0-5.11 4.16-9.28 9.28-9.28 5.12 0 9.28 4.17 9.28 9.28 0 5.12-4.17 9.29-9.27 9.29zm.007-16.71c-4.1 0-7.44 3.34-7.44 7.44 0 1.63.53 3.16 1.51 4.44l-.65 2.37 2.45-.64c1.22.82 2.66 1.25 4.14 1.25 4.1 0 7.43-3.34 7.43-7.44s-3.33-7.42-7.44-7.42zm3.56 10.33c-.22-.11-1.29-.63-1.49-.71-.2-.08-.34-.12-.49.1-.14.22-.56.7-.68.84-.13.14-.25.16-.47.05-.22-.11-.92-.34-1.75-1.07-.65-.57-1.09-1.27-1.21-1.49-.13-.22-.01-.34.1-.45.1-.1.22-.25.33-.37.11-.13.15-.22.22-.36.07-.14.04-.27-.02-.38-.05-.11-.49-1.16-.67-1.59-.17-.42-.37-.36-.5-.37-.14 0-.28 0-.43 0-.15 0-.39.06-.6.28-.21.22-.79.76-.79 1.85s.8 2.14.92 2.29c.12.15 1.58 2.39 3.84 3.35.54.23.96.37 1.29.47.54.17 1.03.15 1.42.09.43-.07 1.29-.52 1.47-1.03.18-.51.18-.94.13-1.03-.06-.09-.2-.14-.42-.25z"/>
                      </svg>
                      Order on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INTERACTIVE BUILDER (THE CUSTOM HAMPER DESIGNER) */}
      <section id="custom-builder" className="py-24 bg-brand-ivory relative overflow-hidden">
        
        {/* Subtle Decorative Mandala Background */}
        <div className="absolute right-0 bottom-0 w-96 h-96 opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full text-brand-gold">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.7" />
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i * 360) / 24;
              return (
                <line 
                  key={i} 
                  x1="50" y1="50" 
                  x2={50 + 45 * Math.cos((angle * Math.PI) / 180)} 
                  y2={50 + 45 * Math.sin((angle * Math.PI) / 180)} 
                  stroke="currentColor" strokeWidth="0.5" 
                />
              );
            })}
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Interactive Studio</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal tracking-wide mb-4">Design Your Custom Hamper</h2>
            <p className="text-sm text-brand-warmText">
              Experiment with sizes, soy wax bases, signature oils, and natural toppings to craft a luxury centerpiece.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Visual Preview Side (Enhanced Photorealistic & Badge rendering) */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-luxury min-h-[480px] flex flex-col justify-between border border-brand-gold/20 group">
              
              {/* Background Product Image based on selected container */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out group-hover:scale-105"
                style={{ backgroundImage: `url('${selectedContainer.image}')` }}
              >
                {/* Opaque gradient overlays for high-contrast tag rendering */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/40 to-brand-charcoal/60"></div>
              </div>

              {/* Top Row: Live Badges */}
              <div className="relative z-10 p-6 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-brand-gold bg-brand-charcoal/60 backdrop-blur-md px-3 py-1 rounded-full border border-brand-gold/20">
                    Live Selection
                  </span>
                  <div className="flex items-center gap-1.5 bg-brand-gold text-brand-charcoal px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                    <Sparkles size={9} />
                    Active Scent
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-2">
                  {/* Fragrance tag */}
                  <span className="text-[10px] bg-brand-cream/15 backdrop-blur-md text-brand-cream border border-brand-cream/15 px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${selectedFragrance.color}`}></span>
                    Scent: {selectedFragrance.name.split(' (')[0]}
                  </span>
                  
                  {/* Packaging tag */}
                  <span className="text-[10px] bg-brand-cream/15 backdrop-blur-md text-brand-cream border border-brand-cream/15 px-3 py-1.5 rounded-xl font-medium">
                    Package: {selectedPackaging.name.replace(' Hamper Box', '').replace(' Pouch', '')}
                  </span>
                </div>
              </div>

              {/* Center Element: Flickering Glowing Flame Overlay */}
              <div className="relative z-10 flex-grow flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-brand-gold/15 blur-xl animate-pulse"></div>
                <div className="absolute flex flex-col items-center">
                  <span className="w-3 h-5 bg-brand-gold rounded-full candle-glow-flame shadow-gold"></span>
                  <span className="w-0.5 h-2 bg-brand-charcoal/80"></span>
                </div>
              </div>

              {/* Bottom Row: Selected toppings & Price */}
              <div className="relative z-10 p-6 border-t border-brand-cream/10 bg-brand-charcoal/40 backdrop-blur-sm">
                
                {/* Active Toppings list */}
                <div className="mb-4">
                  <span className="text-[9px] uppercase tracking-widest text-brand-gold/80 block mb-2 font-bold">Selected Toppings:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedToppings.length === 0 ? (
                      <span className="text-[10px] text-brand-cream/60 italic">Plain soy wax (No toppings)</span>
                    ) : (
                      selectedToppings.map(id => {
                        const top = customizerToppings.find(t => t.id === id);
                        return top ? (
                          <span key={id} className="text-[9px] bg-brand-charcoal/80 text-brand-cream border border-brand-gold/20 px-2 py-0.5 rounded-lg flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${top.color}`}></span>
                            {top.name}
                          </span>
                        ) : null;
                      })
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div>
                    <span className="text-[10px] uppercase text-brand-cream/60 block tracking-wider">Estimated Cost</span>
                    <span className="font-serif text-2xl font-bold text-brand-gold">₹{customizerTotalPrice}</span>
                  </div>
                  
                  <a 
                    href={getCustomizerWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-brand-gold hover:bg-brand-cream text-brand-charcoal font-semibold text-[10px] uppercase tracking-widest rounded-full transition-colors flex items-center gap-1.5 shadow-gold hover:scale-105 transition-transform"
                  >
                    Order via WhatsApp
                  </a>
                </div>
              </div>

            </div>

            {/* Customizer Selections Panel */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* CONTAINER OPTION */}
              <div>
                <h4 className="font-serif font-semibold text-brand-charcoal text-lg mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold font-sans">1</span>
                  Select Vessel Container
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {customizerContainers.map((container) => (
                    <button
                      key={container.id}
                      onClick={() => setSelectedContainer(container)}
                      className={`p-3 border text-left rounded-xl transition-all duration-300 flex items-center ${selectedContainer.id === container.id ? 'border-brand-gold bg-brand-cream/80 ring-1 ring-brand-gold shadow-soft' : 'border-brand-gold/10 hover:border-brand-gold/45 bg-white/50'}`}
                    >
                      <img 
                        src={container.image} 
                        alt={container.name} 
                        className="w-12 h-12 rounded-lg object-cover border border-brand-gold/20 mr-3 shrink-0"
                      />
                      <div>
                        <span className="text-xs font-semibold text-brand-charcoal block leading-tight">{container.name}</span>
                        <span className="text-[10px] text-brand-gold font-bold block mt-1">+₹{container.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* FRAGRANCE OPTION */}
              <div>
                <h4 className="font-serif font-semibold text-brand-charcoal text-lg mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold font-sans">2</span>
                  Select Fragrance Blend
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {customizerFragrances.map((fragrance) => (
                    <button
                      key={fragrance.id}
                      onClick={() => setSelectedFragrance(fragrance)}
                      className={`p-4 border text-left rounded-xl transition-all duration-300 flex items-center ${selectedFragrance.id === fragrance.id ? 'border-brand-gold bg-brand-cream/80 ring-1 ring-brand-gold shadow-soft' : 'border-brand-gold/10 hover:border-brand-gold/45 bg-white/50'}`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full ${fragrance.color} mr-3 shrink-0 shadow-sm border border-brand-charcoal/10`}></span>
                      <div>
                        <span className="text-xs font-semibold text-brand-charcoal block leading-tight">{fragrance.name}</span>
                        <span className="text-[10px] text-brand-sage font-medium block mt-0.5">Included in base</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* TOPPINGS OPTION */}
              <div>
                <h4 className="font-serif font-semibold text-brand-charcoal text-lg mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold font-sans">3</span>
                  Garnish & Decorative Toppings (Select multiple)
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {customizerToppings.map((topping) => {
                    const isSelected = selectedToppings.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        onClick={() => handleToppingToggle(topping.id)}
                        className={`p-4 border text-left rounded-xl transition-all duration-300 flex justify-between items-center ${isSelected ? 'border-brand-gold bg-brand-cream/80 ring-1 ring-brand-gold shadow-soft' : 'border-brand-gold/10 hover:border-brand-gold/45 bg-white/50'}`}
                      >
                        <div className="flex items-center">
                          <span className={`w-3.5 h-3.5 rounded-full ${topping.color} mr-3 shrink-0 shadow-sm`}></span>
                          <div>
                            <span className="text-xs font-semibold text-brand-charcoal block leading-tight">{topping.name}</span>
                            <span className="text-[10px] text-brand-gold font-bold block mt-0.5">+₹{topping.price}</span>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${isSelected ? 'border-brand-gold bg-brand-gold text-brand-charcoal' : 'border-brand-gold/20'}`}>
                          {isSelected && <Check size={12} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PACKAGING OPTION */}
              <div>
                <h4 className="font-serif font-semibold text-brand-charcoal text-lg mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold font-sans">4</span>
                  Gift Box Packaging
                </h4>
                <div className="space-y-3">
                  {customizerPackagings.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackaging(pkg)}
                      className={`w-full p-4 border text-left rounded-xl transition-all duration-300 flex justify-between items-center ${selectedPackaging.id === pkg.id ? 'border-brand-gold bg-brand-cream/80 ring-1 ring-brand-gold shadow-soft' : 'border-brand-gold/10 hover:border-brand-gold/40 bg-white/50'}`}
                    >
                      <span className="text-xs font-semibold text-brand-charcoal">{pkg.name}</span>
                      <span className="text-xs text-brand-gold font-bold">{pkg.price === 0 ? 'Free' : `+₹${pkg.price}`}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CORPORATE & BULK GIFTING (Upgraded to dark luxury theme for contrast) */}
      <section className="py-24 bg-brand-charcoal text-brand-cream border-y border-brand-gold/20 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Bulk Orders & Collaborations</span>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-cream tracking-wide mb-6">
                Corporate Gifting & Custom hampers
              </h2>
              <p className="text-brand-cream/70 leading-relaxed mb-6">
                We design elegant solutions for bulk festive requests. From customized card inserts and labels to bespoke fragrance formulations, make your return gifts or corporate tokens look incredibly polished.
              </p>
              
              <ul className="space-y-4 mb-8 text-xs text-brand-cream/90">
                {[
                  'Wedding Return Gifts & Favors',
                  'Corporate Milestone Celebrations',
                  'Diwali & Festive Hampers',
                  'Housewarming Giveaways',
                  'Tailored Custom Fragrance Blends'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center">
                      <Check size={12} strokeWidth={2.5} />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="https://wa.me/919892201185?text=Hi%20Rakhi!%20I'd%20like%20to%20enquire%20about%20a%20bulk%20custom%20order%20for%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-brand-gold hover:bg-transparent text-brand-charcoal hover:text-brand-gold border border-brand-gold text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 shadow-gold inline-flex items-center gap-2"
              >
                Request Bulk Quote
              </a>
            </div>

            {/* Collage representation */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-soft aspect-square border border-brand-gold/10">
                  <img src="/images/urli_tlight_hamper.jpg" alt="Hamper package" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-soft aspect-[3/4] border border-brand-gold/10">
                  <img src="/images/rose_candles.jpg" alt="Rose candles row" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-soft aspect-[3/4] border border-brand-gold/10">
                  <img src="/images/laddu_candles.jpg" alt="Platter" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-soft aspect-square border border-brand-gold/10">
                  <img src="/images/festival_season_combo.jpg" alt="Combo set" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION (MASONRY WITH FILTERS) */}
      <section id="gallery" className="py-24 bg-brand-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Behind the Flame</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal tracking-wide mb-4">Our Gallery Portfolio</h2>
            <p className="text-sm text-brand-warmText">Take a look inside our workshop, styling shoots, and customized gifting archives.</p>
            
            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {['All', 'Festive', 'Gift Hampers', 'Decor', 'Behind the Scenes', 'Corporate Orders'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveGalleryTab(tab)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors border ${activeGalleryTab === tab ? 'bg-brand-gold border-brand-gold text-brand-charcoal shadow-soft' : 'border-brand-gold/10 hover:border-brand-gold/45 text-brand-warmText bg-white/40'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems
              .filter(item => activeGalleryTab === 'All' || item.category === activeGalleryTab)
              .map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setLightboxImage(item)}
                  className="relative group rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury cursor-pointer aspect-square bg-brand-cream/60 transition-luxury"
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-gold">{item.category}</span>
                    <h4 className="font-serif text-lg text-brand-cream mt-1">{item.title}</h4>
                  </div>
                </div>
              ))}
          </div>

        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-24 bg-brand-cream/30 border-t border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Happy Clients</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal tracking-wide mb-4">Customer Love</h2>
            <p className="text-sm text-brand-warmText">Read what candle enthusiasts say about our handcrafted collections.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {reviews.map((review) => (
              <div 
                key={review.id}
                className="bg-brand-cream border border-brand-gold/10 p-8 rounded-2xl shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-xs text-brand-warmText italic leading-relaxed mb-6">
                    "{review.text}"
                  </p>
                </div>
                <div className="flex justify-between items-center border-t border-brand-gold/10 pt-4">
                  <span className="font-serif font-semibold text-brand-charcoal">{review.name}</span>
                  <span className="text-[10px] text-brand-warmText/70 uppercase">{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="https://wa.me/919892201185?text=Hi%20Rakhi!%20I'd%20like%20to%20share%20some%20feedback%20about%20my%20recent%20candle%20purchase."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-brand-charcoal hover:bg-transparent text-brand-cream hover:text-brand-charcoal border border-brand-charcoal hover:border-brand-gold text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 shadow-soft inline-flex items-center gap-2"
            >
              Leave us a review on WhatsApp
            </a>
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-brand-ivory">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Common Inquiries</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal tracking-wide mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = faqOpen === idx;
              return (
                <div 
                  key={idx}
                  className="bg-brand-cream border border-brand-gold/10 rounded-2xl overflow-hidden shadow-soft transition-all duration-300"
                >
                  <button
                    onClick={() => setFaqOpen(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-brand-beige/20 transition-colors"
                  >
                    <span className="font-serif font-semibold text-brand-charcoal text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown size={18} className={`text-brand-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-xs sm:text-sm text-brand-warmText leading-relaxed border-t border-brand-gold/5 pt-4 bg-brand-cream/50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT SECTION & ENQUIRY FORM */}
      <section id="contact" className="py-24 bg-brand-cream/40 border-t border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase block mb-3">Get in Touch</span>
                <h2 className="font-serif text-3xl sm:text-5xl text-brand-charcoal tracking-wide mb-6">
                  Let's Light Up Your Event
                </h2>
                <p className="text-brand-warmText leading-relaxed">
                  Have questions about custom order possibilities, scent formulations, packaging designs, or delivery dates? Send us a direct request!
                </p>
              </div>

              <div className="space-y-6">
                
                {/* Location */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/5 flex items-center justify-center text-brand-gold border border-brand-gold/20 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brand-charcoal">Artisan Studio Location</h4>
                    <p className="text-xs text-brand-warmText mt-1">Mumbai, Maharashtra. Shipping Pan-India.</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/5 flex items-center justify-center text-brand-gold border border-brand-gold/20 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brand-charcoal">Studio Hours</h4>
                    <p className="text-xs text-brand-warmText mt-1">10:00 AM – 7:00 PM (Monday to Saturday)</p>
                  </div>
                </div>

              </div>

              {/* Social Channels buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="https://wa.me/919892201185" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#25D366] text-white hover:opacity-90 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-soft transition-all"
                >
                  WhatsApp Call / Chat
                </a>
                <a 
                  href="https://instagram.com/radiance__by_rakhi" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-brand-charcoal hover:bg-transparent text-brand-cream hover:text-brand-charcoal border border-brand-charcoal hover:border-brand-gold rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-soft transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  Instagram
                </a>
              </div>

            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7 bg-brand-cream border border-brand-gold/10 p-8 sm:p-10 rounded-3xl shadow-soft">
              <h3 className="font-serif text-2xl text-brand-charcoal font-semibold mb-6">Send an Inquiry</h3>
              
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-brand-ivory border border-brand-gold/20 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-brand-gold text-brand-charcoal"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2">Purpose</label>
                  <select 
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full bg-brand-ivory border border-brand-gold/20 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-brand-gold text-brand-charcoal"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Custom Order Inquiry">Custom Scent Order</option>
                    <option value="Wedding return gifts">Wedding return gifts / favors</option>
                    <option value="Corporate Bulk order">Corporate Bulk Order</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2">Detailed Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-brand-ivory border border-brand-gold/20 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-brand-gold text-brand-charcoal"
                    placeholder="Tell us about the design, fragrances, quantities, and dates..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-brand-gold hover:bg-brand-gold/90 text-brand-charcoal font-semibold uppercase tracking-widest text-xs rounded-full shadow-gold transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={12} />
                  Send enquiry on WhatsApp
                </button>
              </form>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-charcoal text-brand-cream/80 py-16 border-t border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-2 space-y-4">
            <span className="font-serif text-2xl tracking-widest uppercase font-bold text-brand-cream block">
              Radiance By Rakhi
            </span>
            <p className="text-xs text-brand-cream/60 max-w-sm leading-relaxed">
              Premium, handcrafted soy wax candles designed to bring positive vibes and light to every celebration. Made with love, delivered with care.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-brand-gold tracking-wider font-semibold mb-4 text-sm uppercase">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'About', 'Products', 'Custom-Builder', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-brand-gold transition-colors">
                    {item.replace('-', ' ')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-brand-gold tracking-wider font-semibold mb-4 text-sm uppercase">Social Channels</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://instagram.com/radiance__by_rakhi" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  Instagram Feed
                </a>
              </li>
              <li>
                <a href="https://wa.me/919892201185" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-brand-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-cream/50">
          <span>&copy; {new Date().getFullYear()} Radiance by Rakhi. All Rights Reserved.</span>
          <span className="flex items-center gap-1">
            Made with <Heart size={10} className="fill-brand-terracotta text-brand-terracotta" /> by Rakhi R Gokani
          </span>
        </div>
      </footer>

    </div>
  );
}

export default App;
