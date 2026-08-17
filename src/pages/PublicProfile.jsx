import React, { useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Star, MapPin, AtSign, Globe, ArrowLeft, Image as ImageIcon, Video, MessageSquare, ShieldCheck, Dumbbell, Activity } from 'lucide-react';

export default function PublicProfile() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('info');
  
  const mockProfiles = {
    'trainer1': {
      id: 'trainer1',
      name: 'Marcos "La Bestia" Ruiz',
      type: 'Entrenador Personal',
      score: 4.8,
      location: 'Tucumán, Argentina',
      gains: 'Filosofía: Old School & Heavy Lifting\n\n- Campeón Regional Powerlifting 2023\n- Especialista en Biomecánica',
      certifications: ['Fuerza', 'Hipertrofia', 'Rehabilitación'],
      radar: [
        { subject: 'Fuerza', A: 95 },
        { subject: 'Hipertrofia', A: 90 },
        { subject: 'Resistencia', A: 60 },
        { subject: 'Movilidad', A: 70 },
        { subject: 'Rehabilitación', A: 50 },
      ],
      reviewsRadar: [
        { subject: 'Conocimiento', A: 95 },
        { subject: 'Rápida Resp.', A: 80 },
        { subject: 'Empatía', A: 100 },
        { subject: 'Claridad', A: 85 },
        { subject: 'Seguimiento', A: 90 },
      ],
      reviews: [
        { id: 1, user: 'Jon Doe', rating: 5, text: "Excelente profesional. Sus rutinas de fuerza me ayudaron a subir mis PRs en 2 meses." },
        { id: 2, user: 'Mariana R.', rating: 4, text: "Sabe muchísimo de hipertrofia, a veces tarda un poco en responder pero el nivel técnico es insuperable." },
      ],
      socials: { instagram: '@marcos_beast' }
    },
    'nutri1': {
      id: 'nutri1',
      name: 'Lic. Valeria López',
      type: 'Nutricionista',
      score: 4.9,
      location: 'Yerba Buena, Tucumán',
      gains: 'Filosofía: Nutrición Basada en Evidencia\n\n- Más de 500 transformaciones exitosas\n- Especialista en Recomposición Corporal',
      certifications: ['Nutrición Deportiva', 'ISAK 2'],
      radar: [
        { subject: 'Fuerza', A: 70 },
        { subject: 'Hipertrofia', A: 85 },
        { subject: 'Dep. Resistencia', A: 95 },
        { subject: 'Descenso Peso', A: 95 },
        { subject: 'Recomposición', A: 90 },
      ],
      reviewsRadar: [
        { subject: 'Conocimiento', A: 100 },
        { subject: 'Rápida Resp.', A: 90 },
        { subject: 'Empatía', A: 95 },
        { subject: 'Claridad', A: 90 },
        { subject: 'Seguimiento', A: 100 },
      ],
      reviews: [
        { id: 1, user: 'Lucas Medina', rating: 5, text: "La mejor dieta que me han armado, 0 hambre y energía al 100% para entrenar." },
        { id: 2, user: 'Ana P.', rating: 5, text: "Bajé 5kg de grasa manteniendo el músculo, una genia total." },
      ],
      socials: { instagram: '@valenutri' }
    }
  };

  const defaultAthlete = {
    id: id,
    name: 'Atleta Desconocido',
    type: 'Atleta',
    score: 4.5,
    location: 'Tucumán, Argentina',
    gains: 'Entreno hipertrofia 5 días a la semana. Busco compañero para mejorar mis marcas.',
    certifications: [],
    radar: null,
    bars: null,
    physicalRadar: [
      { subject: 'Sentadilla', A: 80 },
      { subject: 'Press Banca', A: 70 },
      { subject: 'Peso Muerto', A: 90 },
      { subject: 'Dominadas', A: 60 },
      { subject: 'Paralelas', A: 65 }
    ],
    socialRadar: [
      { subject: 'Sociabilidad', A: 80 },
      { subject: 'Energía', A: 90 },
      { subject: 'Tolerancia', A: 70 },
      { subject: 'Charla', A: 50 },
      { subject: 'Foco (Hardcore)', A: 85 }
    ],
    socials: { instagram: '@usuario' }
  };

  const profile = location.state?.profile || mockProfiles[id] || defaultAthlete;

  const getAvatarUrl = (name) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1e1e1e&color=C85A17&size=200&bold=true`;
  };

  const radarData = profile.radar || profile.bars;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[90vh] bg-[#121212] pb-20"
    >
      {/* Cover / Header Area */}
      <div className="w-full h-48 md:h-64 bg-concrete-dark relative border-b-4 border-[#C85A17]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent z-10"></div>
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-30 bg-black/50 hover:bg-[#C85A17] text-white p-3 rounded-full backdrop-blur-md transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-20 -mt-24 md:-mt-32">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-end mb-8">
          <img 
            src={getAvatarUrl(profile.name)} 
            alt={profile.name} 
            className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#C85A17] shadow-[0_0_30px_rgba(200,90,23,0.4)] bg-concrete-card"
          />
          <div className="flex-1 pb-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-md">
                  {profile.name}
                </h1>
                <p className="text-[#C85A17] font-bold uppercase tracking-widest text-sm md:text-base flex items-center gap-2 mt-1">
                  <ShieldCheck size={18} /> {profile.type || 'Profesional Validado'}
                </p>
                {profile.location && (
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs flex items-center gap-1 mt-2">
                    <MapPin size={14} /> {profile.location}
                  </p>
                )}
              </div>
              <div className="flex flex-row md:flex-col items-center gap-4 md:gap-2">
                <div className="bg-[#1a1a1a] border border-[#333] px-6 py-3 rounded-xl flex items-center gap-2">
                  <span className="text-2xl font-black text-white">{profile.score ? profile.score.toFixed(2) : '5.00'}</span>
                  <Star fill="#C85A17" className="text-[#C85A17]" size={20} />
                </div>
                <button className="bg-[#C85A17] hover:bg-white hover:text-black text-white font-black uppercase tracking-widest px-8 py-3 transition-colors shadow-[0_0_15px_rgba(200,90,23,0.4)]">
                  Conectar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Navigation Tabs */}
        <div className="flex border-b border-[#333] gap-8 mb-8 overflow-x-auto scrollbar-hide">
          {[
            { id: 'info', label: 'Info & Stats' },
            { id: 'media', label: 'Multimedia' },
            { id: 'reviews', label: 'Reseñas' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 uppercase tracking-widest font-bold text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.id 
                ? 'text-[#C85A17] border-b-2 border-[#C85A17]' 
                : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Column */}
          <div className="col-span-1 lg:col-span-8">
            {activeTab === 'info' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
                
                {/* About / Gains */}
                <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                  <h3 className="text-lg text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2 flex items-center gap-2">
                    <Dumbbell className="text-[#C85A17]" size={20} /> 
                    {profile.gains ? 'Mis Gains / Marcas' : 'Sobre Mí'}
                  </h3>
                  <div className="text-gray-400 text-sm leading-relaxed whitespace-pre-line font-medium">
                    {profile.gains || 'Este usuario aún no ha compartido sus marcas personales o descripción. ¡Es hora de entrenar!'}
                  </div>
                </div>

                {/* Radar Chart if exists */}
                {profile.type === 'Atleta' && profile.physicalRadar && profile.socialRadar ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-concrete-card border border-[#222] p-6 shadow-xl">
                      <h3 className="text-sm text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2 flex items-center gap-2">
                        <Activity className="text-[#C85A17]" size={16} /> Radar Físico (PRs)
                      </h3>
                      <div className="w-full h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="65%" data={profile.physicalRadar}>
                            <PolarGrid stroke="#333" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#eee', fontSize: 10, fontWeight: 'bold' }} />
                            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar name="Físico" dataKey="A" stroke="#C85A17" strokeWidth={2} fill="#C85A17" fillOpacity={0.4} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <div className="bg-concrete-card border border-[#222] p-6 shadow-xl">
                      <h3 className="text-sm text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2 flex items-center gap-2">
                        <Activity className="text-[#C85A17]" size={16} /> Radar Gymbro
                      </h3>
                      <div className="w-full h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="65%" data={profile.socialRadar}>
                            <PolarGrid stroke="#333" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#eee', fontSize: 10, fontWeight: 'bold' }} />
                            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar name="Social" dataKey="A" stroke="#C85A17" strokeWidth={2} fill="#C85A17" fillOpacity={0.4} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                ) : radarData ? (
                  <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                    <h3 className="text-lg text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2 flex items-center gap-2">
                      <Activity className="text-[#C85A17]" size={20} /> Radar de Especialidades
                    </h3>
                    <div className="w-full h-[300px] md:h-[400px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                          <PolarGrid stroke="#333" />
                          <PolarAngleAxis dataKey={profile.radar ? "subject" : "name"} tick={{ fill: '#eee', fontSize: 12, fontWeight: 'bold' }} />
                          <PolarRadiusAxis domain={[0, profile.radar ? 5 : 100]} tick={false} axisLine={false} />
                          <Radar name="Skills" dataKey={profile.radar ? "A" : "val"} stroke="#C85A17" strokeWidth={2} fill="#C85A17" fillOpacity={0.4} />
                          <RechartsTooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ) : null}
              </motion.div>
            )}

            {activeTab === 'media' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
                <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                  <h3 className="text-lg text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2 flex items-center gap-2">
                    <ImageIcon className="text-[#C85A17]" size={20} /> Progreso / Instalaciones
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[1, 2, 3].map(num => (
                      <div key={num} className="aspect-square bg-[#1a1a1a] border border-[#333] rounded overflow-hidden relative group">
                        <img 
                          src={`https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400&h=400&sig=${num}`} 
                          alt="Gym Progress" 
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                  <h3 className="text-lg text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2 flex items-center gap-2">
                    <Video className="text-[#C85A17]" size={20} /> Clip Destacado (10s)
                  </h3>
                  <div className="aspect-video bg-[#0a0a0a] border border-[#333] rounded flex items-center justify-center relative group cursor-pointer overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                    <div className="w-16 h-16 rounded-full bg-[#C85A17]/80 flex items-center justify-center z-20 group-hover:scale-110 transition-transform">
                      <span className="text-white ml-1 font-black text-2xl">▶</span>
                    </div>
                    <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover" alt="Video cover" />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Lista de Reseñas */}
                <div className="flex flex-col gap-6">
                  {profile.reviews ? profile.reviews.map(review => (
                    <div key={review.id} className="bg-concrete-card border border-[#222] p-6 shadow-xl flex gap-4">
                      <div className="w-12 h-12 bg-[#1a1a1a] rounded-full border border-[#333] flex items-center justify-center font-black text-white shrink-0">
                        {review.user.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-bold text-sm tracking-wider uppercase">{review.user}</h4>
                          <div className="flex text-[#C85A17]">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={12} fill={i < review.rating ? '#C85A17' : 'none'} className={i >= review.rating ? 'text-gray-600' : ''} />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-400 text-xs leading-relaxed font-bold">
                          "{review.text}"
                        </p>
                      </div>
                    </div>
                  )) : (
                    <div className="bg-concrete-card border border-[#222] p-8 shadow-xl text-center">
                      <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Este perfil aún no tiene reseñas.</p>
                    </div>
                  )}
                </div>

                {/* Radar de Valoraciones (Si existe) */}
                {profile.reviewsRadar && (
                  <div className="bg-concrete-card border border-[#222] p-8 shadow-xl flex flex-col">
                    <h3 className="text-lg text-white font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Activity className="text-blue-500" size={20} /> Radar de Valoraciones
                    </h3>
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold mb-6 border-b border-[#222] pb-4">
                      Métrica generada por los alumnos. Define el Ranking Top 10.
                    </p>
                    <div className="flex-1 w-full min-h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={profile.reviewsRadar}>
                          <PolarGrid stroke="#333" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#3b82f6', fontSize: 10, fontWeight: 'bold' }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                          <Radar name="Ranking" dataKey="A" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.4} />
                          <RechartsTooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
            
            {/* Contact / Redes */}
            <div className="bg-concrete-card border border-[#222] p-6 shadow-xl">
              <h3 className="text-sm text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2">
                Enlaces Oficiales
              </h3>
              <div className="flex flex-col gap-3">
                {profile.socials?.instagram && (
                  <a href="#" className="flex items-center justify-between p-3 bg-[#1a1a1a] border border-[#333] hover:border-[#C85A17] transition-colors group rounded">
                    <div className="flex items-center gap-3 text-gray-400 group-hover:text-white transition-colors">
                      <AtSign size={18} />
                      <span className="text-xs font-bold uppercase tracking-widest">{profile.socials.instagram}</span>
                    </div>
                  </a>
                )}
                {profile.socials?.web && (
                  <a href="#" className="flex items-center justify-between p-3 bg-[#1a1a1a] border border-[#333] hover:border-[#C85A17] transition-colors group rounded">
                    <div className="flex items-center gap-3 text-gray-400 group-hover:text-white transition-colors">
                      <Globe size={18} />
                      <span className="text-xs font-bold uppercase tracking-widest">{profile.socials.web}</span>
                    </div>
                  </a>
                )}
              </div>
            </div>

            {/* Certifications if exists */}
            {profile.certifications && profile.certifications.length > 0 && (
              <div className="bg-[#111] border border-[#222] p-6 shadow-xl">
                <h3 className="text-sm text-white font-black uppercase tracking-widest mb-4 border-b border-[#222] pb-2">
                  Especialidades
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.certifications.map((cert, i) => (
                    <span key={i} className="bg-black text-[#ccc] text-[10px] px-3 py-1 font-mono uppercase border border-[#333]">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Box */}
            <div className="bg-gradient-to-br from-[#C85A17]/20 to-[#111] border border-[#C85A17]/50 p-6 shadow-[0_0_20px_rgba(200,90,23,0.15)] text-center">
              <MessageSquare size={32} className="text-[#C85A17] mx-auto mb-3" />
              <h3 className="text-white font-black uppercase tracking-widest text-sm mb-2">¿Te interesa su perfil?</h3>
              <p className="text-gray-400 text-xs mb-4">Envía un mensaje directo para coordinar o solicitar servicios.</p>
              <button className="w-full bg-[#111] hover:bg-[#C85A17] text-white border border-[#C85A17] py-3 text-xs font-black uppercase tracking-widest transition-colors">
                Enviar Mensaje
              </button>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
