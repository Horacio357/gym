import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Activity, Star, LogOut, Phone, Mail, Image as ImageIcon, Video, Ticket, MapPin, Clock, ArrowRight, Eye, MousePointerClick, Upload, Calendar, MessageSquare, ShieldCheck, User } from 'lucide-react';

const mockActivityData = [
  { name: '06:00', views: 15 },
  { name: '09:00', views: 40 },
  { name: '12:00', views: 25 },
  { name: '15:00', views: 50 },
  { name: '18:00', views: 120 },
  { name: '20:00', views: 95 },
  { name: '22:00', views: 20 },
];

const mockLeads = [
  { id: 1, name: 'Lucas Medina', contact: '381-555-0192', type: 'phone', objective: 'Consultar pase libre / Asesoría', date: 'Hace 2 horas' },
  { id: 2, name: 'Mariana Ríos', contact: 'm.rios@email.com', type: 'email', objective: 'Precio de mensualidad', date: 'Ayer' },
  { id: 3, name: 'Javier Paz', contact: '381-444-9999', type: 'phone', objective: 'Rutina hipertrofia', date: 'Hace 3 días' },
];

const radarDataTrainer = [
  { subject: 'Fuerza', A: 90, fullMark: 100 },
  { subject: 'Hipertrofia', A: 85, fullMark: 100 },
  { subject: 'CrossFit', A: 75, fullMark: 100 },
  { subject: 'Resistencia', A: 60, fullMark: 100 },
  { subject: 'Movilidad', A: 70, fullMark: 100 },
  { subject: 'Rehabilitación', A: 50, fullMark: 100 },
];

const radarDataNutritionist = [
  { subject: 'Fuerza', A: 70, fullMark: 100 },
  { subject: 'Hipertrofia', A: 85, fullMark: 100 },
  { subject: 'Dep. Resistencia', A: 90, fullMark: 100 },
  { subject: 'Descenso Peso', A: 95, fullMark: 100 },
  { subject: 'Recomposición', A: 80, fullMark: 100 },
];

const radarDataReviews = [
  { subject: 'Conocimiento', A: 95, fullMark: 100 },
  { subject: 'Respuesta Rápida', A: 80, fullMark: 100 },
  { subject: 'Empatía / Trato', A: 100, fullMark: 100 },
  { subject: 'Claridad', A: 85, fullMark: 100 },
  { subject: 'Seguimiento', A: 90, fullMark: 100 },
];

const roleConfig = {
  business: { 
    title: 'Overall Center Gym', 
    subtitle: 'Panel de Marketing y Adquisición', 
    mode: 'Modo Gimnasio / Tienda',
    tabs: [
      { id: 'summary', icon: Activity, label: 'Resumen & Leads' },
      { id: 'media', icon: ImageIcon, label: 'Multimedia' },
      { id: 'promos', icon: Ticket, label: 'Tickets Promos' },
      { id: 'profile', icon: MapPin, label: 'Ubicación & Perfil' },
    ]
  },
  trainer: { 
    title: 'Marcos "La Bestia" Ruiz', 
    subtitle: 'Panel de Entrenador Personal', 
    mode: 'Modo Entrenador',
    tabs: [
      { id: 'summary', icon: Activity, label: 'Alumnos & Leads' },
      { id: 'radar', icon: ShieldCheck, label: 'Radar de Skills' },
      { id: 'reviews', icon: Star, label: 'Reseñas' },
      { id: 'profile', icon: MapPin, label: 'Perfil & Contacto' },
    ]
  },
  nutritionist: { 
    title: 'Lic. Valeria López', 
    subtitle: 'Panel de Nutrición', 
    mode: 'Modo Nutricionista',
    tabs: [
      { id: 'summary', icon: Activity, label: 'Consultas & Leads' },
      { id: 'calendar', icon: Calendar, label: 'Turnos' },
      { id: 'reviews', icon: Star, label: 'Reseñas' },
      { id: 'profile', icon: MapPin, label: 'Perfil & Contacto' },
    ]
  }
};

const pageVariants = {
  initial: { opacity: 0, scale: 0.96, filter: 'blur(8px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 1.04, filter: 'blur(8px)', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export default function Dashboard() {
  const location = useLocation();
  const role = location.state?.role && roleConfig[location.state.role] ? location.state.role : 'business';
  
  const [activeTab, setActiveTab] = useState('summary');
  const [ticketData, setTicketData] = useState({ discount: '20% OFF', title: 'PASE MENSUAL', code: 'PROMO20', color: '#C85A17' });
  const [isLoading, setIsLoading] = useState(true);

  const [photos, setPhotos] = useState([null, null, null, null, null]);
  const [video, setVideo] = useState(null);
  
  const fileInputRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];
  const videoInputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handlePhotoUpload = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const newPhotos = [...photos];
      newPhotos[index] = URL.createObjectURL(file);
      setPhotos(newPhotos);
    }
  };

  const handleVideoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setVideo(URL.createObjectURL(file));
    }
  };

  const config = roleConfig[role];

  if (isLoading) {
    return (
      <motion.div 
        variants={pageVariants} initial="initial" animate="animate" exit="exit"
        className="min-h-screen bg-[#121212] flex"
      >
        <aside className="w-64 bg-[#0a0a0a] border-r border-[#222] hidden lg:flex flex-col p-6 gap-4">
          <div className="h-8 bg-[#1a1a1a] animate-pulse rounded mb-4"></div>
          <div className="h-10 bg-[#1a1a1a] animate-pulse rounded"></div>
          <div className="h-10 bg-[#1a1a1a] animate-pulse rounded"></div>
          <div className="h-10 bg-[#1a1a1a] animate-pulse rounded"></div>
        </aside>
        <main className="flex-1 p-6 lg:p-10 flex flex-col gap-8">
           <div className="h-20 bg-concrete-card animate-pulse rounded-sm border border-[#222]"></div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="h-32 bg-concrete-card animate-pulse rounded-sm border border-[#222]"></div>
             <div className="h-32 bg-concrete-card animate-pulse rounded-sm border border-[#222]"></div>
             <div className="h-32 bg-concrete-card animate-pulse rounded-sm border border-[#222]"></div>
           </div>
           <div className="flex-1 bg-concrete-card animate-pulse rounded-sm border border-[#222]"></div>
        </main>
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-[#121212] flex"
    >
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a0a0a] border-r border-[#222] hidden lg:flex flex-col">
        <div className="p-6 border-b border-[#222]">
          <h2 className="text-xl font-black text-white tracking-widest uppercase">Mi Panel</h2>
          <p className="text-[#C85A17] text-xs font-bold uppercase mt-1">{config.mode}</p>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-2">
          {config.tabs.map((tab) => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-between p-3 rounded transition-colors ${activeTab === tab.id ? 'bg-[#1a1a1a] text-white border-l-2 border-[#C85A17]' : 'text-gray-400 hover:bg-concrete-card hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <tab.icon size={20} />
                <span className="font-bold text-sm uppercase tracking-wider">{tab.label}</span>
              </div>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-[#222]">
          <Link to="/" className="flex items-center gap-3 text-gray-500 hover:text-red-500 p-3 transition-colors">
            <LogOut size={20} />
            <span className="font-bold text-sm uppercase tracking-wider">Cerrar Sesión</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 h-screen overflow-y-auto scrollbar-hide">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          <header className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-2">{config.title}</h1>
              <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">{config.subtitle}</p>
            </div>
            <div className="hidden md:flex bg-[#1a1a1a] border border-[#333] px-6 py-3 rounded-full items-center gap-3 shadow-[0_0_15px_rgba(200,90,23,0.15)]">
              <Star className="text-[#C85A17]" fill="#C85A17" size={20} />
              <span className="text-white font-bold tracking-wider">Ranking Actual: #1</span>
            </div>
          </header>

          {/* TAB: SUMMARY & LEADS (Shared layout, dynamic content) */}
          {activeTab === 'summary' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Visitas al Perfil', value: '3,205', icon: Eye, inc: '+15%' },
                  { label: role === 'business' ? 'Tickets' : 'Consultas', value: role === 'business' ? '142' : '38', icon: MousePointerClick, inc: '+8%' },
                  { label: 'Nuevos Contactos', value: '45', icon: Phone, inc: '+12%' },
                ].map((stat, i) => (
                  <div key={i} className="bg-concrete-card border border-[#222] p-6 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-[#C85A17]/10 rounded-bl-full transition-transform group-hover:scale-150"></div>
                    <div className="flex items-center gap-2 mb-2">
                       <stat.icon size={14} className="text-[#C85A17]" />
                      <h3 className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</h3>
                    </div>
                    <div className="flex items-end gap-4 relative z-10">
                      <span className="text-4xl font-black text-white">{stat.value}</span>
                      <span className="text-green-500 text-sm font-bold mb-1">{stat.inc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Visual Chart changes based on role */}
                {role === 'business' ? (
                  <div className="col-span-1 lg:col-span-7 bg-concrete-card border border-[#222] p-6 shadow-xl flex flex-col">
                    <h3 className="text-sm text-white uppercase tracking-widest font-bold mb-6 border-b border-[#222] pb-4">
                      Picos de Tráfico del Perfil (Hoy)
                    </h3>
                    <div className="flex-1 w-full min-h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockActivityData}>
                          <XAxis dataKey="name" stroke="#555" tick={{ fill: '#888', fontSize: 12, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                          <Tooltip cursor={{fill: '#1a1a1a'}} contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff', textTransform: 'uppercase', fontSize: '12px', fontWeight: 'bold' }} />
                          <Bar dataKey="views" radius={[4, 4, 0, 0]}>
                            {mockActivityData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.views > 100 ? '#C85A17' : '#444'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ) : (
                  <div className="col-span-1 lg:col-span-7 bg-concrete-card border border-[#222] p-6 shadow-xl flex flex-col">
                     <h3 className="text-sm text-white uppercase tracking-widest font-bold mb-6 border-b border-[#222] pb-4">
                      Radar de Especialidad Actual
                    </h3>
                    <div className="flex-1 w-full min-h-[250px] flex items-center justify-center">
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={role === 'nutritionist' ? radarDataNutritionist : radarDataTrainer}>
                          <PolarGrid stroke="#333" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#C85A17', fontSize: 12, fontWeight: 'bold' }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                          <Radar name="Skills" dataKey="A" stroke="#C85A17" fill="#C85A17" fillOpacity={0.5} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {/* Leads CRM */}
                <div className="col-span-1 lg:col-span-5 bg-concrete-card border border-[#222] p-6 shadow-xl flex flex-col">
                  <div className="flex justify-between items-center mb-6 border-b border-[#222] pb-4">
                    <h3 className="text-sm text-white uppercase tracking-widest font-bold">Bandeja de Leads</h3>
                    <span className="text-[#C85A17] text-xs font-bold bg-[#C85A17]/10 px-2 py-1 rounded">3 Nuevos</span>
                  </div>
                  <div className="flex-1 flex flex-col gap-4">
                    {mockLeads.map((lead) => (
                      <div key={lead.id} className="bg-[#1a1a1a] p-4 rounded border border-[#333] hover:border-[#C85A17] transition-colors group cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-white font-bold text-sm tracking-wide">{lead.name}</h4>
                          <span className="text-gray-500 text-[10px] uppercase tracking-widest">{lead.date}</span>
                        </div>
                        <p className="text-gray-400 text-xs mb-3 truncate">Consulta: {lead.objective}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-[#C85A17] text-xs font-bold tracking-widest">
                            {lead.type === 'phone' ? <Phone size={12} /> : <Mail size={12} />}
                            {lead.contact}
                          </div>
                          <ArrowRight size={14} className="text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: MEDIA MANAGER (Only for Business) */}
          {activeTab === 'media' && role === 'business' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-concrete-card border border-[#222] p-8 shadow-xl">
               <div className="mb-8 border-b border-[#222] pb-6">
                 <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                   <ImageIcon className="text-[#C85A17]" /> Gestor Multimedia
                 </h2>
                 <p className="text-gray-400 text-sm">Sube fotos de tus instalaciones o productos estrella. Máximo 5 fotos y 1 video (10 seg max).</p>
               </div>
               
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {photos.map((photo, i) => (
                    <div 
                      key={i} 
                      onClick={() => fileInputRefs[i].current.click()}
                      className="aspect-square bg-[#1a1a1a] border-2 border-dashed border-[#333] hover:border-[#C85A17] rounded-lg flex flex-col items-center justify-center text-gray-500 cursor-pointer overflow-hidden relative group"
                    >
                      {photo ? (
                        <img src={photo} alt={`Upload ${i}`} className="w-full h-full object-cover" />
                      ) : (
                        <>
                          <Upload size={24} className="mb-2" />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-center">Añadir Foto {i+1}</span>
                        </>
                      )}
                      <div className="absolute inset-0 bg-black/60 hidden group-hover:flex items-center justify-center">
                        <span className="text-white text-xs font-bold uppercase tracking-widest">Cambiar</span>
                      </div>
                      <input type="file" accept="image/*" className="hidden" ref={fileInputRefs[i]} onChange={(e) => handlePhotoUpload(i, e)} />
                    </div>
                  ))}
                  
                  {/* VIDEO UPLOAD */}
                  <div 
                    onClick={() => videoInputRef.current.click()}
                    className="aspect-square bg-[#1a1a1a] border-2 border-[#333] hover:border-[#C85A17] rounded-lg flex flex-col items-center justify-center text-[#C85A17] cursor-pointer overflow-hidden relative group"
                  >
                    {video ? (
                      <video src={video} className="w-full h-full object-cover" autoPlay muted loop />
                    ) : (
                      <>
                        <Video size={24} className="mb-2" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-center">Video Promo (10s)</span>
                      </>
                    )}
                    <div className="absolute inset-0 bg-black/60 hidden group-hover:flex items-center justify-center">
                      <span className="text-white text-xs font-bold uppercase tracking-widest">Cambiar Video</span>
                    </div>
                    <input type="file" accept="video/mp4,video/webm" className="hidden" ref={videoInputRef} onChange={handleVideoUpload} />
                  </div>
               </div>
               
               <button className="w-full bg-[#C85A17] text-white font-black uppercase tracking-widest py-4 rounded transition-all shadow-neon-orange hover:bg-white hover:text-black">
                 Guardar Cambios Multimedia
               </button>
             </motion.div>
          )}

          {/* TAB: TICKET PROMOS (Only for Business) */}
          {activeTab === 'promos' && role === 'business' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-concrete-card border border-[#222] p-8 shadow-xl">
               <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                 <Ticket className="text-[#C85A17]" /> Gestor de Promos (Ticket / Cupones)
               </h2>
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                 {/* EDITOR FORM */}
                 <div className="space-y-4">
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Título de la Promoción</label>
                     <input type="text" value={ticketData.title} onChange={e => setTicketData({...ticketData, title: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#C85A17]" />
                   </div>
                   <div className="flex gap-4">
                     <div className="flex-1">
                       <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Descuento / Oferta</label>
                       <input type="text" value={ticketData.discount} onChange={e => setTicketData({...ticketData, discount: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#C85A17]" />
                     </div>
                     <div className="flex-1">
                       <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Código a mostrar</label>
                       <input type="text" value={ticketData.code} onChange={e => setTicketData({...ticketData, code: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#C85A17]" />
                     </div>
                   </div>
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Color Destacado</label>
                     <div className="flex gap-3">
                       {['#C85A17', '#22c55e', '#3b82f6', '#a855f7', '#ef4444'].map(color => (
                         <div 
                           key={color} 
                           onClick={() => setTicketData({...ticketData, color})}
                           className={`w-8 h-8 rounded-full cursor-pointer transition-transform hover:scale-110 ${ticketData.color === color ? 'ring-2 ring-white ring-offset-2 ring-offset-[#111]' : ''}`}
                           style={{ backgroundColor: color }}
                         />
                       ))}
                     </div>
                   </div>
                   <button className="w-full bg-[#C85A17] text-white font-black uppercase tracking-widest py-4 mt-4 rounded hover:bg-white hover:text-black transition-colors">Publicar Ticket</button>
                 </div>

                 {/* LIVE PREVIEW */}
                 <div className="bg-[#1a1a1a] p-6 rounded border border-[#333] flex flex-col items-center justify-center">
                   <h3 className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-4">Vista Previa del Alumno</h3>
                   <div className="w-full max-w-sm relative group overflow-hidden">
                     {/* Ticket Shape */}
                     <div className="bg-[#222] border-2 border-dashed border-[#555] rounded-xl p-6 relative z-10 transition-colors" style={{ borderColor: ticketData.color }}>
                       <div className="flex justify-between items-start mb-4">
                         <div>
                           <h3 className="text-white font-black uppercase tracking-wider text-sm mb-1">{ticketData.title}</h3>
                           <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Overall Center Gym</p>
                         </div>
                         <div className="bg-concrete-card px-3 py-1 rounded text-lg font-black" style={{ color: ticketData.color }}>
                           {ticketData.discount}
                         </div>
                       </div>
                       <div className="mt-6 flex items-center justify-between border-t border-[#444] pt-4">
                         <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Código Presentación:</span>
                         <span className="bg-black text-white font-mono px-3 py-1 border border-[#555] rounded text-sm tracking-widest">{ticketData.code}</span>
                       </div>
                     </div>
                     <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#1a1a1a] rounded-full z-20"></div>
                     <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#1a1a1a] rounded-full z-20"></div>
                   </div>
                 </div>
               </div>
            </motion.div>
          )}

          {/* TAB: RADAR (Only for Trainer) */}
          {activeTab === 'radar' && role === 'trainer' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-concrete-card border border-[#222] p-8 shadow-xl">
               <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                 <ShieldCheck className="text-[#C85A17]" /> Calibración de Radar
               </h2>
               <p className="text-gray-400 text-sm mb-6">Ajusta tus especialidades para que el algoritmo de matchmaking te empareje con los atletas correctos.</p>
               <div className="space-y-4 max-w-md">
                 {radarDataTrainer.map(skill => (
                   <div key={skill.subject}>
                     <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                       <span>{skill.subject}</span>
                       <span className="text-[#C85A17]">{skill.A} / 100</span>
                     </div>
                     <input type="range" min="0" max="100" defaultValue={skill.A} className="w-full accent-[#C85A17]" />
                   </div>
                 ))}
                 <button className="w-full bg-[#C85A17] text-white text-xs font-bold uppercase tracking-widest py-3 rounded mt-4">Actualizar Radar</button>
               </div>
            </motion.div>
          )}

          {/* TAB: CALENDAR (Only for Nutritionist) */}
          {activeTab === 'calendar' && role === 'nutritionist' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-concrete-card border border-[#222] p-8 shadow-xl">
               <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                 <Calendar className="text-[#C85A17]" /> Agenda de Turnos
               </h2>
               <div className="flex items-center justify-center h-64 bg-[#1a1a1a] border border-[#333] rounded-xl text-gray-500 font-bold uppercase tracking-widest text-sm">
                 [Simulación de Calendario Interactivo]
               </div>
            </motion.div>
          )}

          {/* TAB: REVIEWS (Trainer & Nutritionist) */}
          {activeTab === 'reviews' && (role === 'trainer' || role === 'nutritionist') && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                 <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                   <Star className="text-[#C85A17]" /> Feedback de Alumnos
                 </h2>
                 <div className="space-y-4">
                   <div className="bg-[#1a1a1a] p-4 border border-[#333] rounded">
                     <div className="flex justify-between items-center mb-2">
                       <span className="text-white font-bold text-sm">"Excelente profesional, muy atento."</span>
                       <div className="flex text-[#C85A17]"><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/></div>
                     </div>
                     <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Atleta: Jon Doe</p>
                   </div>
                   <div className="bg-[#1a1a1a] p-4 border border-[#333] rounded">
                     <div className="flex justify-between items-center mb-2">
                       <span className="text-white font-bold text-sm">"Sabe muchísimo de lo suyo."</span>
                       <div className="flex text-[#C85A17]"><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/><Star size={14} fill="#C85A17"/><Star size={14} /></div>
                     </div>
                     <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Atleta: Mariana R.</p>
                   </div>
                 </div>
               </div>

               {/* RADAR DE VALORACIONES (The Ranking Radar) */}
               <div className="bg-concrete-card border border-[#222] p-8 shadow-xl flex flex-col">
                 <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                   <Activity className="text-blue-500" /> Radar de Valoraciones
                 </h2>
                 <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-6 border-b border-[#222] pb-4">Métrica generada por los alumnos. Define el Ranking Top 10.</p>
                 
                 <div className="flex-1 w-full min-h-[250px] flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={250}>
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarDataReviews}>
                        <PolarGrid stroke="#333" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#3b82f6', fontSize: 10, fontWeight: 'bold' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Ranking" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                 </div>
               </div>
            </motion.div>
          )}

          {/* TAB: PROFILE & LOCATION (All roles) */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Profile details for Trainer / Nutri */}
              {(role === 'trainer' || role === 'nutritionist') && (
                <div className="bg-[#111] border border-[#222] p-8 shadow-xl md:col-span-2">
                  <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                    <User className="text-[#C85A17]" /> Perfil Profesional
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Breve Reseña / Sobre Mí</label>
                        <textarea rows="4" className="w-full bg-[#1a1a1a] border border-[#333] rounded px-4 py-3 text-white focus:outline-none focus:border-[#C85A17] resize-none" placeholder="Hola, especializado en..." />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Logros Obtenidos / Certificaciones</label>
                        <textarea rows="3" className="w-full bg-[#1a1a1a] border border-[#333] rounded px-4 py-3 text-white focus:outline-none focus:border-[#C85A17] resize-none" placeholder="- Campeón Regional 2023&#10;- Certificación Especial" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[#C85A17] uppercase tracking-widest mb-2">Filosofía de Trabajo</label>
                        <input type="text" defaultValue="Old School & Heavy Lifting" className="w-full bg-[#1a1a1a] border border-[#C85A17]/30 rounded px-4 py-3 text-[#C85A17] font-bold focus:outline-none focus:border-[#C85A17]" />
                      </div>
                      <div className="p-4 bg-black border border-[#333] rounded mt-2">
                        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest leading-relaxed">
                          La filosofía se destaca en tu perfil público y ayuda a conectar con atletas que buscan tu mismo enfoque.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-[#111] border border-[#222] p-8 shadow-xl">
                <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                  <MapPin className="text-[#C85A17]" /> Ubicación / Consultorio
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Dirección Exacta</label>
                    <input type="text" defaultValue="Av. Aconquija 1234" className="w-full bg-[#1a1a1a] border border-[#333] rounded px-4 py-3 text-white focus:outline-none focus:border-[#C85A17]" />
                  </div>
                  <div className="h-40 bg-[#1a1a1a] border border-[#333] rounded mt-4 flex items-center justify-center opacity-70">
                    <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Mapa Interactivo (Simulación)</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#111] border border-[#222] p-8 shadow-xl">
                <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                  <Clock className="text-[#C85A17]" /> Disponibilidad
                </h2>
                <div className="space-y-4">
                  {['Lunes a Viernes', 'Sábados', 'Domingos'].map((day, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-[#1a1a1a] border border-[#333] rounded">
                      <span className="text-white font-bold text-sm tracking-wider uppercase">{day}</span>
                      <div className="flex items-center gap-2">
                        <input type="text" defaultValue={i === 2 ? 'Cerrado' : '07:00'} className="w-20 bg-black border border-[#222] text-center rounded px-2 py-1 text-gray-300 focus:outline-none focus:border-[#C85A17] text-sm font-mono" />
                        <span className="text-gray-600">-</span>
                        <input type="text" defaultValue={i === 2 ? '-' : (i === 1 ? '14:00' : '23:00')} className="w-20 bg-black border border-[#222] text-center rounded px-2 py-1 text-gray-300 focus:outline-none focus:border-[#C85A17] text-sm font-mono" />
                      </div>
                    </div>
                  ))}
                  <button className="w-full bg-[#333] hover:bg-[#C85A17] text-white font-bold uppercase tracking-widest py-3 rounded transition-colors mt-4 text-xs">
                    Guardar Cambios
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </motion.div>
      </main>
    </motion.div>
  );
}
