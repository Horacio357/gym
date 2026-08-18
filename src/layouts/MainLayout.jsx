import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Activity, Menu, Search, User, X } from 'lucide-react';
import AiAgent from '../components/AiAgent';
import { motion, AnimatePresence } from 'framer-motion';

const premiumAds = [
  {
    sponsor: 'Sponsor Oficial',
    title: 'Energy Drink PRO',
    desc: 'Lleva tu entrenamiento al siguiente nivel.',
    bg: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80',
    avatarName: 'ENERGY+PRO',
  },
  {
    sponsor: 'Partner VIP',
    title: 'Suples Tucumán',
    desc: '20% OFF en proteínas importadas.',
    bg: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&q=80',
    avatarName: 'SUPLES',
  },
  {
    sponsor: 'Auspiciante',
    title: 'Overall Center Gym',
    desc: 'Instalaciones élite. Pase anual a mitad de precio.',
    bg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80',
    avatarName: 'OVERALL',
  }
];

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % premiumAds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if(searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#C85A17] selection:text-white">
      {/* Ticker / Marquee Ad (Economical) */}
      <div className="bg-[#C85A17] text-white overflow-hidden py-2 flex whitespace-nowrap relative z-50">
        <div className="animate-marquee hover-pause flex gap-12 text-[10px] uppercase font-black tracking-[0.2em]">
          <a href="#" className="hover:text-black transition-colors">⚡ SUPLES TUCUMÁN: 20% OFF EN CREATINAS CON CÓDIGO TUCU20 ⚡</a>
          <a href="#" className="hover:text-black transition-colors">🔥 MEGA GYM: PASE LIBRE ANUAL A MITAD DE PRECIO 🔥</a>
          <a href="#" className="hover:text-black transition-colors">⚡ OVERALL CENTER: MATRÍCULA GRATIS TODO EL MES ⚡</a>
          <a href="#" className="hover:text-black transition-colors">🔥 ENERGY PRO: 2X1 EN BEBIDAS ISOTÓNICAS 🔥</a>
          <a href="#" className="hover:text-black transition-colors">⚡ SUPLES TUCUMÁN: 20% OFF EN CREATINAS CON CÓDIGO TUCU20 ⚡</a>
          <a href="#" className="hover:text-black transition-colors">🔥 MEGA GYM: PASE LIBRE ANUAL A MITAD DE PRECIO 🔥</a>
        </div>
      </div>

      <header className="bg-[#121212]/90 backdrop-blur-md border-b border-[#333] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <Activity className="text-[#C85A17] group-hover:rotate-12 transition-transform duration-300" size={32} />
            <h1 className="text-xl md:text-2xl font-black uppercase tracking-tighter text-white hidden sm:block">
              Tucumán<span className="text-[#C85A17]">Connect</span>
            </h1>
          </Link>
          
          {/* Global Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md hidden lg:flex">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Buscar gimnasios, nutris, entrenadores..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#333] rounded-full px-5 py-2.5 text-white text-xs uppercase tracking-widest focus:outline-none focus:border-[#C85A17] transition-colors pl-10"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            </div>
          </form>

          <nav className="hidden md:flex items-center gap-6 shrink-0">
            <Link to="/" className={`text-xs uppercase tracking-widest font-bold transition-colors ${location.pathname === '/' ? 'text-[#C85A17]' : 'text-gray-400 hover:text-white'}`}>Inicio</Link>
            <Link to="/explore" className={`text-xs uppercase tracking-widest font-bold transition-colors ${location.pathname === '/explore' ? 'text-[#C85A17]' : 'text-gray-400 hover:text-white'}`}>Top 10</Link>
            <Link to="/search" className={`text-xs uppercase tracking-widest font-bold transition-colors ${location.pathname === '/search' ? 'text-[#C85A17]' : 'text-gray-400 hover:text-white'}`}>Directorio</Link>
            <Link to="/auth" className="flex items-center gap-2 bg-[#C85A17] hover:bg-[#a64a13] text-white px-5 py-2 uppercase tracking-widest font-bold transition-colors text-xs shadow-neon-orange-hover transition-all">
              <User size={16} /> Ingresar
            </Link>
          </nav>

          <button 
            className="md:hidden text-white shrink-0 p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-screen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 z-50 bg-black/97 backdrop-blur-md flex flex-col items-center justify-center gap-8"
          >
            {/* Close button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white w-10 h-10 flex items-center justify-center"
            >
              <X size={32} />
            </button>

            {/* Brand */}
            <div className="flex items-center gap-2 mb-6">
              <Activity className="text-[#C85A17]" size={36} />
              <span className="text-2xl font-black uppercase tracking-tighter text-white">
                Tucumán<span className="text-[#C85A17]">Connect</span>
              </span>
            </div>

            {/* Nav Links */}
            {[
              { to: '/', label: 'Inicio' },
              { to: '/explore', label: 'Top 10' },
              { to: '/search', label: 'Directorio' },
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-3xl font-black uppercase tracking-widest transition-colors ${
                  location.pathname === link.to ? 'text-[#C85A17]' : 'text-white hover:text-[#C85A17]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/auth"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex items-center gap-3 bg-[#C85A17] text-white px-10 py-4 font-black uppercase tracking-widest text-lg"
            >
              <User size={20} /> Ingresar
            </Link>

            {/* Mobile search */}
            <form onSubmit={(e) => { handleSearch(e); setMobileMenuOpen(false); }} className="w-full max-w-xs">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-full px-5 py-3 text-white text-sm focus:outline-none focus:border-[#C85A17] pl-10"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      
      <main className="flex-1 relative">
        <Outlet />
      </main>

      <AiAgent />

      {/* Premium Footer Ad Carousel */}
      <div className="bg-[#0a0a0a] border-t-4 border-[#C85A17] relative overflow-hidden group cursor-pointer mt-auto min-h-[180px] md:h-[350px]">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentAdIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:scale-105 transition-transform duration-1000" 
              style={{ backgroundImage: `url('${premiumAds[currentAdIndex].bg}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-[#1a1a1a]/90 to-black"></div>
            
            <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 px-6 w-full py-6 md:py-0">
              <div className="text-center md:text-left">
                <span className="text-[#C85A17] text-[10px] font-black uppercase tracking-[0.3em] mb-2 block border border-[#C85A17] w-max px-2 py-0.5 mx-auto md:mx-0">
                  {premiumAds[currentAdIndex].sponsor}
                </span>
                <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2 group-hover:text-[#C85A17] transition-colors duration-500">
                  {premiumAds[currentAdIndex].title}
                </h2>
                <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest font-bold">
                  {premiumAds[currentAdIndex].desc}
                </p>
              </div>
              <div className="relative shrink-0">
                <div className="w-20 h-20 md:w-48 md:h-48 bg-gradient-to-br from-[#C85A17] to-black rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                <img 
                  src={`https://ui-avatars.com/api/?name=${premiumAds[currentAdIndex].avatarName}&background=C85A17&color=fff&size=200`} 
                  alt={premiumAds[currentAdIndex].title} 
                  className="relative z-10 w-16 h-16 md:w-32 md:h-32 rounded-full border-4 border-[#C85A17] shadow-[0_0_50px_rgba(200,90,23,0.5)] group-hover:scale-110 transition-transform duration-500" 
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>


      <footer className="bg-black py-8 text-center border-t border-[#222]">
        <div className="max-w-4xl mx-auto px-6 mb-6">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest leading-relaxed font-bold">
            Aviso legal: La información, herramientas digitales y contenidos de esta plataforma tienen fines informativos y de entretenimiento. No sustituyen el consejo médico profesional. GymWeb no se responsabiliza por lesiones, afectaciones de salud o consecuencias del rendimiento físico en los desafíos p2p; cada usuario participa bajo su propio riesgo y responsabilidad. Nuestra plataforma es únicamente un nexo de vinculación para acercar a entusiastas del fitness y ofrece herramientas digitales de personalización de tarjetas para masificar los eventos. No asumimos responsabilidad alguna por encuentros presenciales, acuerdos o relaciones personales surgidas entre usuarios a través de la app.
          </p>
        </div>
        <p className="text-xs text-gray-500 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Tucumán Connect. El Ecosistema de Bienestar.
        </p>
      </footer>
    </div>
  );
}
