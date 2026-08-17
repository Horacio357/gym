import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Zap, Target, Users, ShieldCheck, Activity } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, scale: 0.96, filter: 'blur(8px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 1.04, filter: 'blur(8px)', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function LandingPage() {
  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full bg-transparent"
    >
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b-8 border-[#C85A17]">
        {/* Deep Industrial Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-transparent"></div>
        
        {/* Core Orange Glow */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C85A17] rounded-full blur-[150px] pointer-events-none"
        />

        {/* HUD Elements (Military Stats) */}
        <div className="absolute top-1/4 left-10 hidden xl:flex flex-col gap-1 border-l-2 border-[#C85A17] pl-4">
          <span className="text-[#C85A17] font-mono text-[10px] tracking-[0.3em]">SYS.STAT.01</span>
          <span className="text-white font-black text-2xl tracking-tighter">1,245</span>
          <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">Atletas Activos</span>
        </div>

        <div className="absolute bottom-1/4 right-10 hidden xl:flex flex-col gap-1 border-r-2 border-[#C85A17] pr-4 text-right">
          <span className="text-[#C85A17] font-mono text-[10px] tracking-[0.3em]">SYS.STAT.02</span>
          <span className="text-white font-black text-2xl tracking-tighter">89</span>
          <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">Profesionales Top</span>
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-4"
          >
            <div className="inline-flex items-center gap-2 bg-black border border-[#333] px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-[#C85A17] animate-pulse"></div>
              <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">Plataforma Operativa</span>
            </div>
            <h1 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter text-white drop-shadow-2xl leading-[0.85] mb-6">
              DOMINA TU <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                ENTORNO
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-lg text-gray-400 max-w-2xl font-bold uppercase tracking-[0.2em] mb-12 leading-relaxed"
          >
            La red social definitiva. Atletas, Gimnasios y Entrenadores convergen aquí para romper límites.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-8"
          >
            <Link to="/explore" className="group relative flex items-center justify-center gap-3 bg-[#C85A17] text-white px-12 py-5 font-black uppercase tracking-[0.2em] overflow-hidden transform hover:-translate-y-1 transition-transform">
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">Explorar Top 10</span>
              <ChevronRight className="relative z-10 group-hover:text-black group-hover:translate-x-2 transition-all duration-300" />
            </Link>
            <Link to="/auth" className="flex items-center justify-center gap-3 bg-[#111] border-2 border-[#333] text-white px-12 py-5 font-black uppercase tracking-[0.2em] hover:border-[#C85A17] hover:bg-black transition-all duration-300 shadow-neon-orange-hover">
              Unirse a la Red
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section - HUD Style */}
      <section className="py-24 bg-transparent relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, title: 'Validación Real', desc: 'No hay perfiles falsos. Cada gimnasio y entrenador es verificado en el mundo físico.' },
            { icon: Target, title: 'Rankings Precisos', desc: 'Sube en la Torre Kombat basándote en instalaciones reales y métricas de alumnos.' },
            { icon: Activity, title: 'Match Inteligente', desc: 'Encuentra a tu próximo Gymbro o al entrenador perfecto para tu objetivo.' },
          ].map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-concrete-card border border-[#222] border-t-4 border-t-[#333] hover:border-t-[#C85A17] shadow-xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-neon-orange-hover p-8 group cursor-crosshair"
            >
              <div className="flex justify-between items-start mb-8">
                <feat.icon size={40} className="text-[#555] group-hover:text-[#C85A17] transition-colors" />
                <span className="text-[#555] font-mono text-[10px] tracking-widest">0{i+1}</span>
              </div>
              <h3 className="text-xl font-black uppercase tracking-widest text-white mb-4">{feat.title}</h3>
              <p className="text-gray-400 text-sm font-bold tracking-wider leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
      {/* Digital Tools Section */}
      <section className="py-24 bg-transparent border-t border-[#222] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
              Arsenal <span className="text-[#C85A17]">Digital</span>
            </h2>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">
              Herramientas gratuitas para potenciar tu entrenamiento y nutrición
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Calculadora 1RM', desc: 'Estima tu fuerza máxima con precisión científica.', icon: Activity },
              { title: 'Macro Tracker', desc: 'Distribuye tus calorías según tu objetivo.', icon: Target },
              { title: 'Timer HIIT', desc: 'Cronómetro avanzado para Tabata y EMOM.', icon: Zap },
              { title: 'Rutinas AI', desc: 'Generador de entrenamientos personalizados.', icon: Users },
            ].map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-concrete-card border border-[#222] p-6 hover:border-[#C85A17] transition-all duration-300 group cursor-pointer flex flex-col items-center text-center shadow-xl hover:-translate-y-2 shadow-neon-orange-hover"
              >
                <div className="w-16 h-16 bg-[#1a1a1a] rounded-full border border-[#333] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#C85A17] transition-all duration-300">
                  <tool.icon size={24} className="text-[#C85A17]" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-wider text-white mb-2">{tool.title}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-relaxed">
                  {tool.desc}
                </p>
                <div className="mt-6 text-[#C85A17] text-[10px] font-black uppercase tracking-[0.2em] border-b border-transparent group-hover:border-[#C85A17] transition-colors pb-1">
                  Abrir Herramienta
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
