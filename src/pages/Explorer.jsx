import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Activity, Dumbbell, Apple, ShoppingBag, ShieldCheck, X, MapPin, AtSign, Globe, Swords } from 'lucide-react';

const categories = [
  { id: 'gyms', name: 'Gimnasios', icon: Dumbbell },
  { id: 'trainers', name: 'Entrenadores', icon: Activity },
  { id: 'martial_arts', name: 'Artes Marciales', icon: Swords },
  { id: 'nutritionists', name: 'Nutricionistas', icon: Apple },
  { id: 'stores', name: 'Tiendas', icon: ShoppingBag },
];

const mockData = {
  gyms: [
    { id: 1, name: 'Overall Center Gym', score: 4.95, rank: 1, location: 'Barrio Norte', socials: { instagram: '@overallgym', web: 'overall.com' }, radar: [{ subject: 'Atención', A: 4 }, { subject: 'Equipamiento', A: 5 }, { subject: 'Limpieza', A: 3 }, { subject: 'Ambiente', A: 4 }, { subject: 'Precio', A: 3 }] },
    { id: 2, name: 'Iron House Tucumán', score: 4.82, rank: 2, location: 'Barrio Sur', socials: { instagram: '@ironhouse_tuc' }, radar: [{ subject: 'Atención', A: 4 }, { subject: 'Equipamiento', A: 4 }, { subject: 'Limpieza', A: 4 }, { subject: 'Ambiente', A: 5 }, { subject: 'Precio', A: 4 }] },
    { id: 3, name: 'Taurus Fitness', score: 4.60, rank: 3, location: 'Yerba Buena', socials: { instagram: '@taurus_fitness' }, radar: [{ subject: 'Atención', A: 3 }, { subject: 'Equipamiento', A: 4 }, { subject: 'Limpieza', A: 3 }, { subject: 'Ambiente', A: 4 }, { subject: 'Precio', A: 5 }] },
    { id: 4, name: 'Atletas Gym', score: 4.55, rank: 4, location: 'Microcentro', socials: { instagram: '@atletasgym' }, radar: [{ subject: 'Atención', A: 5 }, { subject: 'Equipamiento', A: 3 }, { subject: 'Limpieza', A: 5 }, { subject: 'Ambiente', A: 3 }, { subject: 'Precio', A: 4 }] },
    { id: 5, name: 'Espartanos', score: 4.40, rank: 5, location: 'Villa Alem', socials: { instagram: '@espartanos_gym' }, radar: [{ subject: 'Atención', A: 4 }, { subject: 'Equipamiento', A: 3 }, { subject: 'Limpieza', A: 3 }, { subject: 'Ambiente', A: 4 }, { subject: 'Precio', A: 5 }] },
    { id: 6, name: 'Megatlon Tucumán', score: 4.35, rank: 6, location: 'Portal Tucumán', socials: { instagram: '@megatlon', web: 'megatlon.com' }, radar: [{ subject: 'Atención', A: 3 }, { subject: 'Equipamiento', A: 5 }, { subject: 'Limpieza', A: 4 }, { subject: 'Ambiente', A: 3 }, { subject: 'Precio', A: 2 }] },
    { id: 7, name: 'Fit Zone', score: 4.20, rank: 7, location: 'Av. Mate de Luna', socials: { instagram: '@fitzone_tuc' }, radar: [{ subject: 'Atención', A: 4 }, { subject: 'Equipamiento', A: 3 }, { subject: 'Limpieza', A: 3 }, { subject: 'Ambiente', A: 3 }, { subject: 'Precio', A: 4 }] },
    { id: 8, name: 'Olympus Gym', score: 4.15, rank: 8, location: 'San José', socials: { instagram: '@olympus_gym' }, radar: [{ subject: 'Atención', A: 3 }, { subject: 'Equipamiento', A: 4 }, { subject: 'Limpieza', A: 3 }, { subject: 'Ambiente', A: 4 }, { subject: 'Precio', A: 3 }] },
    { id: 9, name: 'Black Box CrossFit', score: 4.10, rank: 9, location: 'Lomas de Tafí', socials: { instagram: '@blackbox_cf', web: 'blackbox.com.ar' }, radar: [{ subject: 'Atención', A: 5 }, { subject: 'Equipamiento', A: 4 }, { subject: 'Limpieza', A: 4 }, { subject: 'Ambiente', A: 5 }, { subject: 'Precio', A: 2 }] },
    { id: 10, name: 'Animal Power', score: 4.00, rank: 10, location: 'Banda del Río Salí', socials: { instagram: '@animal_power' }, radar: [{ subject: 'Atención', A: 3 }, { subject: 'Equipamiento', A: 2 }, { subject: 'Limpieza', A: 2 }, { subject: 'Ambiente', A: 4 }, { subject: 'Precio', A: 5 }] },
  ],
  stores: [
    { id: 1, name: 'Suples Tucumán', score: 4.90, rank: 1, location: 'Barrio Norte', socials: { instagram: '@suplestucuman', web: 'suplestucuman.com' }, radar: [{ subject: 'Variedad', A: 5 }, { subject: 'Precio', A: 4 }, { subject: 'Asesoramiento', A: 5 }, { subject: 'Stock', A: 4 }, { subject: 'Ubicación', A: 4 }] },
    { id: 2, name: 'NutriShop Center', score: 4.75, rank: 2, location: 'Yerba Buena', socials: { instagram: '@nutrishopcenter' }, radar: [{ subject: 'Variedad', A: 4 }, { subject: 'Precio', A: 3 }, { subject: 'Asesoramiento', A: 5 }, { subject: 'Stock', A: 4 }, { subject: 'Ubicación', A: 5 }] },
    { id: 3, name: 'Fuerza Natural', score: 4.60, rank: 3, location: 'Microcentro', socials: { instagram: '@fuerzanatural_sups' }, radar: [{ subject: 'Variedad', A: 3 }, { subject: 'Precio', A: 5 }, { subject: 'Asesoramiento', A: 4 }, { subject: 'Stock', A: 3 }, { subject: 'Ubicación', A: 4 }] },
    { id: 4, name: 'Suplementos del Norte', score: 4.50, rank: 4, location: 'Tafí Viejo', socials: { instagram: '@suplementosnorte' }, radar: [{ subject: 'Variedad', A: 4 }, { subject: 'Precio', A: 4 }, { subject: 'Asesoramiento', A: 3 }, { subject: 'Stock', A: 4 }, { subject: 'Ubicación', A: 3 }] },
    { id: 5, name: 'Mega Suplementos', score: 4.40, rank: 5, location: 'Av. Aconquija', socials: { instagram: '@megasuples', web: 'megasuplementos.com' }, radar: [{ subject: 'Variedad', A: 5 }, { subject: 'Precio', A: 2 }, { subject: 'Asesoramiento', A: 4 }, { subject: 'Stock', A: 5 }, { subject: 'Ubicación', A: 2 }] },
    { id: 6, name: 'Body Nutrition', score: 4.30, rank: 6, location: 'Barrio Sur', socials: { instagram: '@bodynutrition_tuc' }, radar: [{ subject: 'Variedad', A: 3 }, { subject: 'Precio', A: 3 }, { subject: 'Asesoramiento', A: 4 }, { subject: 'Stock', A: 4 }, { subject: 'Ubicación', A: 3 }] },
    { id: 7, name: 'Protein Point', score: 4.25, rank: 7, location: 'Plaza Urquiza', socials: { instagram: '@proteinpoint' }, radar: [{ subject: 'Variedad', A: 4 }, { subject: 'Precio', A: 3 }, { subject: 'Asesoramiento', A: 3 }, { subject: 'Stock', A: 3 }, { subject: 'Ubicación', A: 4 }] },
    { id: 8, name: 'Natural Life', score: 4.15, rank: 8, location: 'Yerba Buena', socials: { instagram: '@naturallifetuc' }, radar: [{ subject: 'Variedad', A: 2 }, { subject: 'Precio', A: 5 }, { subject: 'Asesoramiento', A: 3 }, { subject: 'Stock', A: 2 }, { subject: 'Ubicación', A: 5 }] },
    { id: 9, name: 'Iron Supps', score: 4.10, rank: 9, location: 'Banda del Río Salí', socials: { instagram: '@ironsupps_tuc' }, radar: [{ subject: 'Variedad', A: 4 }, { subject: 'Precio', A: 2 }, { subject: 'Asesoramiento', A: 4 }, { subject: 'Stock', A: 4 }, { subject: 'Ubicación', A: 2 }] },
    { id: 10, name: 'Tu Suplemento', score: 4.00, rank: 10, location: 'Av. Mitre', socials: { instagram: '@tusuplemento_tuc' }, radar: [{ subject: 'Variedad', A: 3 }, { subject: 'Precio', A: 4 }, { subject: 'Asesoramiento', A: 2 }, { subject: 'Stock', A: 3 }, { subject: 'Ubicación', A: 3 }] },
  ],
  trainers: [
    { id: 1, name: 'Marcos "La Bestia" Ruiz', score: 4.98, rank: 1, location: 'Yerba Buena', socials: { instagram: '@marcos_labestia', web: 'bestiatraining.com' }, certifications: ['CrossFit L3', 'Preparador Físico NSCA', 'Fuerza'], bars: [{ name: 'Fuerza', val: 95 }, { name: 'Hipertrofia', val: 85 }, { name: 'CrossFit', val: 90 }, { name: 'Funcional', val: 70 }, { name: 'Rehab', val: 40 }] },
    { id: 2, name: 'Lucía Fernández', score: 4.85, rank: 2, location: 'Barrio Norte', socials: { instagram: '@luciafit' }, certifications: ['Entrenadora Personal ACE', 'Pilates Reformer', 'Yoga RYT 200'], bars: [{ name: 'Fuerza', val: 60 }, { name: 'Hipertrofia', val: 70 }, { name: 'CrossFit', val: 40 }, { name: 'Funcional', val: 95 }, { name: 'Rehab', val: 85 }] },
    { id: 3, name: 'Diego Torres', score: 4.70, rank: 3, location: 'Tafí Viejo', socials: { instagram: '@diegot_training' }, certifications: ['Coach Deportivo', 'Biomecánica Aplicada'], bars: [{ name: 'Fuerza', val: 80 }, { name: 'Hipertrofia', val: 90 }, { name: 'CrossFit', val: 50 }, { name: 'Funcional', val: 60 }, { name: 'Rehab', val: 50 }] },
    { id: 4, name: 'Carlos "Toro" Albornoz', score: 4.65, rank: 4, location: 'Microcentro', socials: { instagram: '@toro_powerlifting' }, certifications: ['Especialista en Powerlifting'], bars: [{ name: 'Fuerza', val: 100 }, { name: 'Hipertrofia', val: 80 }, { name: 'CrossFit', val: 30 }, { name: 'Funcional', val: 40 }, { name: 'Rehab', val: 30 }] },
    { id: 5, name: 'Valeria Santillán', score: 4.55, rank: 5, location: 'San Pablo', socials: { instagram: '@valesantillan_fit' }, certifications: ['Entrenamiento de Resistencia', 'TRX Master'], bars: [{ name: 'Fuerza', val: 50 }, { name: 'Hipertrofia', val: 60 }, { name: 'CrossFit', val: 75 }, { name: 'Funcional', val: 90 }, { name: 'Rehab', val: 60 }] },
    { id: 6, name: 'Javier Paz', score: 4.45, rank: 6, location: 'Barrio Sur', socials: { instagram: '@jpaz_kine' }, certifications: ['Kinesiología Deportiva'], bars: [{ name: 'Fuerza', val: 40 }, { name: 'Hipertrofia', val: 50 }, { name: 'CrossFit', val: 20 }, { name: 'Funcional', val: 80 }, { name: 'Rehab', val: 100 }] },
    { id: 7, name: 'Martín "Rayo" Lobo', score: 4.35, rank: 7, location: 'Av. Mate de Luna', socials: { instagram: '@rayo_lobo', web: 'loboperformance.com' }, certifications: ['Preparación Física en Fútbol', 'Velocidad'], bars: [{ name: 'Fuerza', val: 70 }, { name: 'Hipertrofia', val: 50 }, { name: 'CrossFit', val: 60 }, { name: 'Funcional', val: 95 }, { name: 'Rehab', val: 50 }] },
    { id: 8, name: 'Elena Domínguez', score: 4.25, rank: 8, location: 'El Manantial', socials: { instagram: '@elena_funcional' }, certifications: ['Entrenamiento Funcional Nivel 2'], bars: [{ name: 'Fuerza', val: 65 }, { name: 'Hipertrofia', val: 70 }, { name: 'CrossFit', val: 80 }, { name: 'Funcional', val: 85 }, { name: 'Rehab', val: 40 }] },
    { id: 9, name: 'Gastón Silva', score: 4.15, rank: 9, location: 'Banda del Río Salí', socials: { instagram: '@gastons_calistenia' }, certifications: ['Calistenia Profesional', 'Gimnasia Artística'], bars: [{ name: 'Fuerza', val: 90 }, { name: 'Hipertrofia', val: 70 }, { name: 'CrossFit', val: 85 }, { name: 'Funcional', val: 100 }, { name: 'Rehab', val: 30 }] },
    { id: 10, name: 'Roberto Kogan', score: 4.05, rank: 10, location: 'Centro', socials: { instagram: '@robertok_bodybuilding' }, certifications: ['Bodybuilding Avanzado', 'Nutrición Básica'], bars: [{ name: 'Fuerza', val: 85 }, { name: 'Hipertrofia', val: 100 }, { name: 'CrossFit', val: 40 }, { name: 'Funcional', val: 30 }, { name: 'Rehab', val: 20 }] },
  ],
  martial_arts: [
    { id: 1, name: 'Sensei Raúl Medina', score: 4.95, rank: 1, location: 'Yerba Buena', socials: { instagram: '@raul_medina_bjj' }, certifications: ['Cinturón Negro BJJ', 'MMA Coach'], bars: [{ name: 'Striking', val: 80 }, { name: 'Grappling', val: 100 }, { name: 'Cardio', val: 90 }, { name: 'Técnica', val: 95 }, { name: 'Fuerza', val: 85 }] },
    { id: 2, name: 'Matias "El Lobo" Herrera', score: 4.88, rank: 2, location: 'Centro', socials: { instagram: '@lobo_kickboxing' }, certifications: ['Campeón Nacional Kickboxing'], bars: [{ name: 'Striking', val: 100 }, { name: 'Grappling', val: 40 }, { name: 'Cardio', val: 95 }, { name: 'Técnica', val: 90 }, { name: 'Fuerza', val: 80 }] },
    { id: 3, name: 'Julieta Ruiz', score: 4.75, rank: 3, location: 'Barrio Norte', socials: { instagram: '@juli_tkd' }, certifications: ['3er Dan Taekwondo ITF'], bars: [{ name: 'Striking', val: 95 }, { name: 'Grappling', val: 30 }, { name: 'Cardio', val: 85 }, { name: 'Técnica', val: 100 }, { name: 'Fuerza', val: 70 }] },
    { id: 4, name: 'Oscar "La Roca" Díaz', score: 4.60, rank: 4, location: 'Tafí Viejo', socials: { instagram: '@roca_mma' }, certifications: ['Coach Profesional MMA'], bars: [{ name: 'Striking', val: 85 }, { name: 'Grappling', val: 85 }, { name: 'Cardio', val: 80 }, { name: 'Técnica', val: 80 }, { name: 'Fuerza', val: 95 }] },
    { id: 5, name: 'Carlos "El Dogo" Paz', score: 4.50, rank: 5, location: 'Banda del Río Salí', socials: { instagram: '@dogo_boxeo' }, certifications: ['Boxeo Olímpico'], bars: [{ name: 'Striking', val: 98 }, { name: 'Grappling', val: 20 }, { name: 'Cardio', val: 90 }, { name: 'Técnica', val: 85 }, { name: 'Fuerza', val: 85 }] },
  ],
  nutritionists: [
    { id: 1, name: 'Lic. Sofía Romano', score: 4.95, rank: 1, location: 'Consultorio Barrio Norte', socials: { instagram: '@sofiaromano.nutri', web: 'sofiaromanonutricion.com' }, certifications: ['Nutrición Deportiva ISAK II', 'Postgrado en Obesidad'], bars: [{ name: 'Deportiva', val: 90 }, { name: 'Descenso Peso', val: 95 }, { name: 'Clínica', val: 60 }, { name: 'Vegana', val: 50 }] },
    { id: 2, name: 'Lic. Javier Ponce', score: 4.80, rank: 2, location: 'Yerba Buena', socials: { instagram: '@jponce_nutri' }, certifications: ['Especialista en Dieta Keto', 'Nutrición Funcional'], bars: [{ name: 'Deportiva', val: 70 }, { name: 'Descenso Peso', val: 85 }, { name: 'Clínica', val: 80 }, { name: 'Vegana', val: 40 }] },
    { id: 3, name: 'Lic. Ana Gómez', score: 4.65, rank: 3, location: 'Centro Médico Sur', socials: { instagram: '@anagomez_nutricion' }, certifications: ['Nutrición Plant-Based', 'Microbiota Intestinal'], bars: [{ name: 'Deportiva', val: 50 }, { name: 'Descenso Peso', val: 70 }, { name: 'Clínica', val: 90 }, { name: 'Vegana', val: 100 }] },
    { id: 4, name: 'Lic. Florencia Díaz', score: 4.50, rank: 4, location: 'Online', socials: { instagram: '@florenciadiaz_nutricion' }, certifications: ['Desórdenes Alimentarios', 'Mindful Eating'], bars: [{ name: 'Deportiva', val: 40 }, { name: 'Descenso Peso', val: 60 }, { name: 'Clínica', val: 95 }, { name: 'Vegana', val: 60 }] },
    { id: 5, name: 'Lic. Mariano Ceballos', score: 4.45, rank: 5, location: 'Tafí Viejo', socials: { instagram: '@mariano.nutrideportiva' }, certifications: ['Suplementación Deportiva', 'ISAK I'], bars: [{ name: 'Deportiva', val: 100 }, { name: 'Descenso Peso', val: 80 }, { name: 'Clínica', val: 40 }, { name: 'Vegana', val: 30 }] },
    { id: 6, name: 'Lic. Carolina Ruiz', score: 4.35, rank: 6, location: 'Barrio Norte', socials: { instagram: '@caroruiz.nutri' }, certifications: ['Diabetes y Metabolismo'], bars: [{ name: 'Deportiva', val: 30 }, { name: 'Descenso Peso', val: 85 }, { name: 'Clínica', val: 100 }, { name: 'Vegana', val: 50 }] },
    { id: 7, name: 'Lic. Esteban Navarro', score: 4.30, rank: 7, location: 'Centro Pediátrico', socials: { instagram: '@estebannavarro_nutri' }, certifications: ['Nutrición Infantil y Adolescencia'], bars: [{ name: 'Deportiva', val: 60 }, { name: 'Descenso Peso', val: 70 }, { name: 'Clínica', val: 80 }, { name: 'Vegana', val: 40 }] },
    { id: 8, name: 'Lic. Laura Montenegro', score: 4.20, rank: 8, location: 'Yerba Buena', socials: { instagram: '@lauram_nutricionholistica' }, certifications: ['Dietas Anti-inflamatorias'], bars: [{ name: 'Deportiva', val: 50 }, { name: 'Descenso Peso', val: 80 }, { name: 'Clínica', val: 90 }, { name: 'Vegana', val: 70 }] },
    { id: 9, name: 'Lic. Pedro Álvarez', score: 4.10, rank: 9, location: 'Lomas de Tafí', socials: { instagram: '@pedroalvarez.bariatrica' }, certifications: ['Nutrición Bariátrica'], bars: [{ name: 'Deportiva', val: 20 }, { name: 'Descenso Peso', val: 100 }, { name: 'Clínica', val: 95 }, { name: 'Vegana', val: 20 }] },
    { id: 10, name: 'Lic. Valentina Rojas', score: 4.00, rank: 10, location: 'San Miguel de Tucumán', socials: { instagram: '@valentinarojas_nutri', web: 'valenrojas.com' }, certifications: ['Alimentación Ayurvédica'], bars: [{ name: 'Deportiva', val: 40 }, { name: 'Descenso Peso', val: 60 }, { name: 'Clínica', val: 70 }, { name: 'Vegana', val: 85 }] },
  ]
};

const towerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const blockVariants = {
  hidden: { opacity: 0, x: -30, scale: 0.95 },
  show: { opacity: 1, x: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } }
};

const pageVariants = {
  initial: { opacity: 0, scale: 0.96, filter: 'blur(8px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 1.04, filter: 'blur(8px)', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function Explorer() {
  const [activeCategory, setActiveCategory] = useState('gyms');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setSelectedItem(mockData[activeCategory][0]);
  }, [activeCategory]);

  const currentData = mockData[activeCategory];

  // Genera un avatar usando ui-avatars.com para darle un toque visual profesional y consistente
  const getAvatarUrl = (name) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1e1e1e&color=C85A17&size=200&bold=true`;
  };

  if (isLoading) {
    return (
      <motion.div 
        variants={pageVariants} initial="initial" animate="animate" exit="exit"
        className="w-full max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10 py-12"
      >
        <div className="col-span-1 lg:col-span-3 h-64 bg-concrete-card animate-pulse rounded-sm border border-[#333]"></div>
        <div className="col-span-1 lg:col-span-4 h-[75vh] bg-concrete-card animate-pulse rounded-sm border border-[#333]"></div>
        <div className="col-span-1 lg:col-span-5 h-[75vh] bg-concrete-card animate-pulse rounded-sm border border-[#333]"></div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10 py-12"
    >
      {/* Sidebar Navigation */}
      <div className="col-span-1 lg:col-span-3 bg-black/60 backdrop-blur-md border border-[#333] p-4 flex flex-row lg:flex-col gap-2 overflow-x-auto shadow-2xl rounded-sm">
        {categories.map(cat => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-4 px-5 py-4 text-left uppercase tracking-widest font-bold transition-all duration-300 min-w-[200px] lg:min-w-0 ${
                isActive 
                ? 'bg-[#C85A17] text-white shadow-[0_0_15px_rgba(200,90,23,0.4)] border-l-4 border-white' 
                : 'text-gray-400 hover:bg-[#1a1a1a] hover:text-white border-l-4 border-transparent'
              }`}
            >
              <Icon size={24} />
              {cat.name}
            </button>
          )
        })}
      </div>

      {/* Solid Kombat Tower */}
      <div className="col-span-1 lg:col-span-4 flex flex-col min-h-[600px] h-[75vh]">
        <div className="flex items-center gap-3 mb-6 px-2">
          <h2 className="text-3xl font-black uppercase tracking-widest text-white drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">
            Torre Top 10
          </h2>
        </div>

        <div className="flex-1 bg-concrete-dark border-l-[10px] border-r-[10px] border-b-[20px] border-t-4 border-[#151515] shadow-[0_30px_60px_rgba(0,0,0,0.9),inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-y-auto overflow-x-hidden rounded-sm scrollbar-hide flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none z-20"></div>

          <motion.div 
            key={activeCategory} 
            variants={towerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col relative z-10 w-full p-2"
          >
            {currentData.map((item, index) => {
              const isTop3 = index < 3;
              const isSelected = selectedItem?.id === item.id;
              
              // Define specific styles for Top 1, 2, 3
              let rankStyle = "";
              if (index === 0) rankStyle = "bg-[#C85A17] text-white border-l-4 border-white shadow-[0_0_15px_rgba(200,90,23,0.5)] transform scale-[1.02] z-10";
              else if (index === 1) rankStyle = "bg-[#111] text-white border-l-4 border-gray-400 border-t border-b border-gray-800";
              else if (index === 2) rankStyle = "bg-[#111] text-white border-l-4 border-[#8b5a2b] border-b border-gray-800";
              else rankStyle = "bg-[#0a0a0a] text-gray-400 border-b border-[#222] hover:bg-[#151515]";

              if (isSelected && index > 0) rankStyle += " ring-2 ring-[#C85A17] bg-[#1a1a1a]";
              
              return (
                <motion.div 
                  key={item.id}
                  variants={blockVariants}
                  onClick={() => setSelectedItem(item)}
                  className={`
                    relative flex items-center justify-between p-4 cursor-pointer transition-all duration-200 mb-1
                    ${rankStyle}
                  `}
                >
                  <div className="flex items-center gap-4 w-full">
                    <span className={`text-3xl font-black w-8 text-center drop-shadow-md ${index === 0 ? 'text-white' : (index === 1 ? 'text-gray-300' : (index === 2 ? 'text-[#8b5a2b]' : 'text-[#333]'))}`}>
                      {item.rank}
                    </span>
                    <div className="flex items-center gap-3 flex-1 overflow-hidden">
                      <img src={getAvatarUrl(item.name)} alt={item.name} className={`w-10 h-10 rounded-full border-2 ${index === 0 ? 'border-white' : 'border-[#333]'}`} />
                      <div className="flex flex-col">
                        <h3 className={`font-black tracking-tighter uppercase truncate ${index === 0 ? 'text-lg md:text-xl text-white' : 'text-sm md:text-base'}`}>
                          {item.name}
                        </h3>
                        {isTop3 && (
                          <span className={`text-[9px] font-bold tracking-[0.2em] uppercase ${index === 0 ? 'text-white/80' : 'text-[#C85A17]'}`}>
                            {index === 0 ? 'Leyenda Local' : 'Rango Élite'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right pl-4 shrink-0">
                    <span className={`block font-black ${index === 0 ? 'text-3xl text-white drop-shadow-lg' : 'text-xl text-[#C85A17]'}`}>
                      {item.score.toFixed(2)}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Details Panel */}
      <div className="col-span-1 lg:col-span-5 relative h-[75vh]">
        <AnimatePresence mode="wait">
          {selectedItem ? (
            <motion.div 
              key={selectedItem.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0a0a0a] border border-[#333] p-8 flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)] absolute inset-0 rounded-sm h-full overflow-y-auto scrollbar-hide"
            >
              <div className="flex flex-col md:flex-row justify-between items-start mb-6 border-b border-[#333] pb-6 shrink-0 gap-4">
                <div className="flex gap-4 md:gap-6 items-center w-full">
                  <img 
                    src={getAvatarUrl(selectedItem.name)} 
                    alt={selectedItem.name} 
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-[#C85A17] object-cover shadow-[0_0_20px_rgba(200,90,23,0.3)] shrink-0" 
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">{selectedItem.name}</h3>
                    </div>
                    
                    <div className="flex flex-col gap-1 text-xs text-[#C85A17] uppercase tracking-widest font-bold">
                      <span>Ranking: #{selectedItem.rank} • Puntuación: {selectedItem.score.toFixed(2)}</span>
                      {selectedItem.location && (
                        <span className="flex items-center gap-1 text-gray-400 mt-1">
                          <MapPin size={14} className="text-[#C85A17]" /> 
                          {selectedItem.location}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-4 mt-4">
                      {selectedItem.socials?.instagram && (
                        <a href="#" className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">
                          <AtSign size={16} /> <span className="hidden sm:inline">{selectedItem.socials.instagram}</span>
                        </a>
                      )}
                      {selectedItem.socials?.web && (
                        <a href="#" className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">
                          <Globe size={16} /> <span className="hidden sm:inline">Web</span>
                        </a>
                      )}
                    </div>
                    <div className="mt-6">
                      <Link 
                        to={`/profile/${selectedItem.id}`} 
                        state={{ profile: { ...selectedItem, type: activeCategory } }}
                        className="inline-block bg-[#C85A17] hover:bg-white hover:text-black text-white px-6 py-3 font-black uppercase tracking-widest text-xs transition-colors shadow-[0_0_15px_rgba(200,90,23,0.3)]"
                      >
                        Ver Perfil Completo
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-6">
                {(activeCategory === 'trainers' || activeCategory === 'nutritionists' || activeCategory === 'martial_arts') && selectedItem.certifications && (
                  <div className="bg-[#1a1a1a] p-4 border-l-4 border-[#C85A17] shrink-0 mt-4">
                    <h4 className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-bold">Especialidades & Certificaciones</h4>
                    <ul className="flex flex-wrap gap-2">
                      {selectedItem.certifications.map((cert, i) => (
                        <li key={i} className="bg-black text-[#ccc] text-xs px-3 py-1 font-mono uppercase border border-[#333]">
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="flex-1 w-full relative min-h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart 
                      cx="50%" cy="50%" outerRadius="65%" 
                      data={selectedItem.radar || selectedItem.bars}
                    >
                      <PolarGrid stroke="#333" strokeWidth={1} />
                      <PolarAngleAxis 
                        dataKey={selectedItem.radar ? "subject" : "name"} 
                        tick={{ fill: '#eee', fontSize: 13, fontWeight: 600 }} 
                      />
                      <PolarRadiusAxis 
                        domain={selectedItem.radar ? [0, 5] : [0, 100]} 
                        tick={false} 
                        axisLine={false} 
                      />
                      <Radar 
                        name={selectedItem.name} 
                        dataKey={selectedItem.radar ? "A" : "val"} 
                        stroke="#C85A17" 
                        strokeWidth={3} 
                        fill="#C85A17" 
                        fillOpacity={0.5} 
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff', textTransform: 'uppercase', fontSize: '12px', fontWeight: 'bold' }}
                        itemStyle={{ color: '#C85A17' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center border-2 border-dashed border-[#333] bg-black/40">
              <p className="text-gray-500 uppercase tracking-widest font-bold text-center px-4">
                Selecciona un kombatiente de la torre<br/>para ver sus estadísticas
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
