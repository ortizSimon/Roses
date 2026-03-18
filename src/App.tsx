import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Heart, 
  Star, 
  Truck, 
  ShieldCheck, 
  Flower2, 
  Instagram, 
  Facebook, 
  Twitter,
  ArrowRight,
  Plus,
  Minus
} from 'lucide-react';

// --- Types ---

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

// --- Constants ---

const CATEGORIES = [
  { name: 'Signature Roses', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800&auto=format&fit=crop' },
  { name: 'Custom Bouquets', image: 'https://images.unsplash.com/photo-1523694553227-b18210b2f5a9?q=80&w=800&auto=format&fit=crop' },
  { name: 'Occasion Gifts', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=800&auto=format&fit=crop' },
  { name: 'Dried Everlastings', image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?q=80&w=800&auto=format&fit=crop' },
];

const PRODUCTS: Product[] = [
  { id: 1, name: 'Velvet Romance', price: 85, category: 'Signature', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Champagne Dreams', price: 120, category: 'Luxury', image: 'https://images.unsplash.com/photo-1583338917451-face2751d8d5?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Wild Meadow', price: 65, category: 'Seasonal', image: 'https://images.unsplash.com/photo-1519378304606-27b43f5c6695?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Midnight Rose', price: 95, category: 'Signature', image: 'https://images.unsplash.com/photo-1550301164-8395631398e1?q=80&w=800&auto=format&fit=crop' },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Eleanor Vance', role: 'Wedding Planner', content: "Jack's roses are unparalleled. The quality and the editorial eye they bring to every arrangement is exactly what my high-end clients expect.", rating: 5 },
  { id: 2, name: 'Julian Thorne', role: 'Loyal Customer', content: "I've sent many bouquets over the years, but nothing compares to the reaction when a 'Jack's' box arrives. Pure elegance.", rating: 5 },
  { id: 3, name: 'Sophia Chen', role: 'Interior Designer', content: "The dried arrangements are sculptural masterpieces. They add such a refined touch to the spaces I design.", rating: 5 },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-cream/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
          <a href="#about" className="hover:text-brand-rose transition-colors">About</a>
          <a href="#shop" className="hover:text-brand-rose transition-colors">Shop</a>
          <a href="#builder" className="hover:text-brand-rose transition-colors">Custom</a>
        </div>

        <div className="text-2xl md:text-3xl font-serif tracking-tighter text-center">
          JACK'S <span className="italic font-light">Elegant Roses</span>
        </div>

        <div className="flex items-center space-x-6">
          <button className="hidden md:block hover:text-brand-rose transition-colors">
            <ShoppingBag size={20} />
          </button>
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
          <button className="hidden md:block px-6 py-2 border border-brand-ink text-xs uppercase tracking-widest hover:bg-brand-ink hover:text-brand-cream transition-all">
            Order Now
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-cream border-t border-brand-ink/10 p-8 flex flex-col space-y-6 text-center text-lg font-serif"
          >
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</a>
            <a href="#builder" onClick={() => setIsMobileMenuOpen(false)}>Custom Bouquet</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2000&auto=format&fit=crop" 
          alt="Elegant Peonies" 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/20 via-transparent to-brand-cream/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="block text-xs md:text-sm uppercase tracking-[0.4em] mb-6 font-medium"
        >
          Established 1994 — London
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-9xl font-serif leading-[0.85] mb-8"
        >
          Flowers <br />
          <span className="italic font-light">that speak</span> <br />
          from the heart
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6"
        >
          <a 
            href="#builder" 
            className="px-10 py-4 bg-brand-ink text-brand-cream text-xs uppercase tracking-widest hover:bg-brand-rose transition-all rounded-full"
          >
            Create Bouquet
          </a>
          <a 
            href="#shop" 
            className="px-10 py-4 border border-brand-ink text-xs uppercase tracking-widest hover:bg-brand-ink hover:text-brand-cream transition-all rounded-full"
          >
            Explore Catalog
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-ink/40"
      >
        <div className="w-[1px] h-12 bg-brand-ink/20 mx-auto" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[4/5] overflow-hidden rounded-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1000&auto=format&fit=crop" 
              alt="Floral Artistry" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-rose/20 rounded-full blur-3xl -z-10" />
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-brand-rose mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
            Crafting emotions into <br />
            <span className="italic">botanical masterpieces</span>
          </h2>
          <div className="space-y-6 text-brand-ink/70 leading-relaxed font-light text-lg">
            <p>
              At Jack's Elegant Roses, we believe every bouquet tells a story. We don't just arrange flowers; we curate moments of joy, love, and refined beauty.
            </p>
            <p>
              From our signature long-stemmed roses to our avant-garde seasonal arrangements, each stem is hand-selected from the world's finest growers and arranged with an editorial eye for detail.
            </p>
          </div>
          <button className="mt-10 flex items-center space-x-2 text-sm uppercase tracking-widest font-bold hover:text-brand-rose transition-colors group">
            <span>Learn More About Us</span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const FeaturedCategories = () => {
  return (
    <section className="py-24 bg-white/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-brand-rose mb-2 block">Collections</span>
            <h2 className="text-4xl font-serif">Curated for you</h2>
          </div>
          <a href="#shop" className="text-sm uppercase tracking-widest font-bold border-b border-brand-ink pb-1 hover:text-brand-rose hover:border-brand-rose transition-all">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-xl mb-4 relative">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>
              <h3 className="text-xl font-serif group-hover:text-brand-rose transition-colors">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BouquetBuilder = () => {
  const [palette, setPalette] = useState('Blush');
  const [flower, setFlower] = useState('Roses');
  const [quantity, setQuantity] = useState(12);
  const [size, setSize] = useState('Standard');
  const [wrapping, setWrapping] = useState('Silk Ribbon');
  const [occasion, setOccasion] = useState('Anniversary');
  const [note, setNote] = useState('');

  const palettes = ['Blush', 'Champagne', 'Crimson', 'Wildflower', 'Ethereal White'];
  const flowers = ['Roses', 'Peonies', 'Lilies', 'Tulips', 'Ranunculus'];
  const sizes = ['Standard', 'Deluxe', 'Grand'];
  const wrappings = ['Silk Ribbon', 'Recycled Paper', 'Velvet Box', 'Glass Vase'];
  const occasions = ['Anniversary', 'Birthday', 'Sympathy', 'Just Because', 'Wedding'];

  const totalPrice = useMemo(() => {
    let base = 45;
    if (size === 'Deluxe') base += 30;
    if (size === 'Grand') base += 60;
    if (wrapping === 'Velvet Box') base += 15;
    if (wrapping === 'Glass Vase') base += 20;
    base += (quantity - 12) * 3;
    return base;
  }, [size, wrapping, quantity]);

  const getPreviewImage = () => {
    if (palette === 'Crimson') return 'https://images.unsplash.com/photo-1548610762-7c6abc9dcfba?q=80&w=800&auto=format&fit=crop';
    if (palette === 'Blush') return 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop';
    if (palette === 'Ethereal White') return 'https://images.unsplash.com/photo-1583338917451-face2751d8d5?q=80&w=800&auto=format&fit=crop';
    return 'https://images.unsplash.com/photo-1523694553227-b18210b2f5a9?q=80&w=800&auto=format&fit=crop';
  };

  return (
    <section id="builder" className="py-24 bg-brand-ink text-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-brand-rose mb-4 block">The Creator</span>
              <h2 className="text-5xl font-serif mb-6">Design your <br /><span className="italic">perfect arrangement</span></h2>
              <p className="text-brand-cream/60 font-light max-w-md">
                Select from our curated seasonal blooms and artisanal wrapping styles to create a gift as unique as the recipient.
              </p>
            </div>

            <div className="space-y-8">
              {/* Palette */}
              <div>
                <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Color Palette</label>
                <div className="flex flex-wrap gap-3">
                  {palettes.map(p => (
                    <button 
                      key={p}
                      onClick={() => setPalette(p)}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${palette === p ? 'bg-brand-rose text-brand-ink' : 'border border-brand-cream/20 hover:border-brand-rose'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flowers */}
              <div>
                <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Primary Bloom</label>
                <div className="flex flex-wrap gap-3">
                  {flowers.map(f => (
                    <button 
                      key={f}
                      onClick={() => setFlower(f)}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${flower === f ? 'bg-brand-rose text-brand-ink' : 'border border-brand-cream/20 hover:border-brand-rose'}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Size */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Stem Count</label>
                  <div className="flex items-center space-x-4">
                    <button onClick={() => setQuantity(Math.max(12, quantity - 6))} className="p-2 border border-brand-cream/20 rounded-full hover:border-brand-rose"><Minus size={14} /></button>
                    <span className="text-xl font-serif">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 6)} className="p-2 border border-brand-cream/20 rounded-full hover:border-brand-rose"><Plus size={14} /></button>
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Arrangement Size</label>
                  <select 
                    value={size} 
                    onChange={(e) => setSize(e.target.value)}
                    className="bg-transparent border-b border-brand-cream/20 py-2 w-full focus:outline-none focus:border-brand-rose text-sm uppercase tracking-widest"
                  >
                    {sizes.map(s => <option key={s} value={s} className="bg-brand-ink">{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Wrapping & Occasion */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Wrapping Style</label>
                  <select 
                    value={wrapping} 
                    onChange={(e) => setWrapping(e.target.value)}
                    className="bg-transparent border-b border-brand-cream/20 py-2 w-full focus:outline-none focus:border-brand-rose text-sm uppercase tracking-widest"
                  >
                    {wrappings.map(w => <option key={w} value={w} className="bg-brand-ink">{w}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Occasion</label>
                  <select 
                    value={occasion} 
                    onChange={(e) => setOccasion(e.target.value)}
                    className="bg-transparent border-b border-brand-cream/20 py-2 w-full focus:outline-none focus:border-brand-rose text-sm uppercase tracking-widest"
                  >
                    {occasions.map(o => <option key={o} value={o} className="bg-brand-ink">{o}</option>)}
                  </select>
                </div>
              </div>

              {/* Note */}
              <div>
                <label className="text-xs uppercase tracking-widest font-bold mb-4 block text-brand-rose">Personalized Note</label>
                <textarea 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Your message here..."
                  className="w-full bg-transparent border border-brand-cream/20 rounded-xl p-4 h-24 focus:outline-none focus:border-brand-rose text-sm"
                />
              </div>
            </div>
          </div>

          <div className="relative flex flex-col justify-center">
            <div className="sticky top-32 space-y-8">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative group">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={getPreviewImage()}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6 }}
                    src={getPreviewImage()} 
                    alt="Bouquet Preview" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 to-transparent flex flex-col justify-end p-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-brand-rose mb-1">Estimated Price</p>
                      <p className="text-4xl font-serif">${totalPrice}</p>
                    </div>
                    <button className="px-8 py-3 bg-brand-rose text-brand-ink text-xs uppercase tracking-widest font-bold rounded-full hover:bg-brand-cream transition-all">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-brand-cream/40 px-4">
                <span>Handcrafted in London</span>
                <span>•</span>
                <span>Next Day Delivery Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductShowcase = () => {
  return (
    <section id="shop" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest font-semibold text-brand-rose mb-4 block">Shop the Catalog</span>
        <h2 className="text-5xl font-serif mb-4">Signature Arrangements</h2>
        <p className="text-brand-ink/60 font-light max-w-xl mx-auto">
          Explore our most beloved floral designs, each one a testament to our commitment to elegance and quality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((product, idx) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-6 relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-brand-rose hover:text-white">
                <Heart size={18} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <button className="w-full py-3 bg-brand-ink text-brand-cream text-xs uppercase tracking-widest hover:bg-brand-rose transition-all rounded-xl">
                  Quick Add
                </button>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-rose font-bold mb-1">{product.category}</p>
                <h3 className="text-xl font-serif">{product.name}</h3>
              </div>
              <p className="text-lg font-light">${product.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const TrustSection = () => {
  const features = [
    { icon: <Truck size={24} />, title: 'White Glove Delivery', desc: 'Hand-delivered with care across London and beyond.' },
    { icon: <Flower2 size={24} />, title: 'Seasonal Freshness', desc: 'Sourced daily from the most prestigious growers.' },
    { icon: <ShieldCheck size={24} />, title: 'Quality Guarantee', desc: 'We promise 7 days of vibrant beauty or a replacement.' },
  ];

  return (
    <section className="py-24 border-y border-brand-ink/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {features.map((f, i) => (
          <div key={i} className="text-center space-y-4">
            <div className="w-16 h-16 bg-brand-rose/10 rounded-full flex items-center justify-center mx-auto text-brand-rose mb-6">
              {f.icon}
            </div>
            <h3 className="text-xl font-serif">{f.title}</h3>
            <p className="text-brand-ink/60 font-light text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif italic">Kind words from our patrons</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-brand-ink/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex space-x-1 mb-6 text-brand-rose">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-lg font-serif italic leading-relaxed mb-8 text-brand-ink/80">"{t.content}"</p>
              </div>
              <div>
                <p className="font-bold text-sm uppercase tracking-widest">{t.name}</p>
                <p className="text-xs text-brand-ink/40 uppercase tracking-widest mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-ink text-brand-cream pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <div className="text-2xl font-serif tracking-tighter">
              JACK'S <span className="italic font-light">Elegant Roses</span>
            </div>
            <p className="text-brand-cream/50 font-light leading-relaxed text-sm">
              Redefining the floral experience through editorial design and unparalleled quality. Based in London, delivering beauty worldwide.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-brand-rose transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-brand-rose transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-brand-rose transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-brand-rose">Navigation</h4>
            <ul className="space-y-4 text-sm font-light text-brand-cream/70">
              <li><a href="#about" className="hover:text-brand-cream transition-colors">Our Story</a></li>
              <li><a href="#shop" className="hover:text-brand-cream transition-colors">Shop Catalog</a></li>
              <li><a href="#builder" className="hover:text-brand-cream transition-colors">Custom Builder</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Wedding Services</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Corporate Gifting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-brand-rose">Customer Care</h4>
            <ul className="space-y-4 text-sm font-light text-brand-cream/70">
              <li><a href="#" className="hover:text-brand-cream transition-colors">Delivery Info</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Flower Care Guide</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Returns Policy</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-brand-rose">Newsletter</h4>
            <p className="text-sm font-light text-brand-cream/50 mb-6">Join our list for floral inspiration and exclusive previews.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-brand-cream/20 py-3 focus:outline-none focus:border-brand-rose text-sm"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-rose hover:text-brand-cream transition-colors">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-cream/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.3em] text-brand-cream/30">
          <p>© 2026 Jack's Elegant Roses. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-brand-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-rose selection:text-brand-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedCategories />
        <ProductShowcase />
        <BouquetBuilder />
        <TrustSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
