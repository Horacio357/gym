import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Ticket, Search, Activity, LogOut, ArrowRight, ShieldCheck, Zap, Star, Swords, Trophy, Copy, Check } from 'lucide-react';
import ChallengeMatchAnimation from '../components/challenges/ChallengeMatchAnimation';
import ChallengeCard from '../components/challenges/ChallengeCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const mockTickets = [
  { id: 1, title: 'PASE MENSUAL', discount: '20% OFF', code: 'PROMO20', author: 'Overall Center Gym', color: '#C85A17' },
  { id: 2, title: 'WHEY PROTEIN', discount: '10% OFF', code: 'WHEY10', author: 'Suples Tucumán', color: '#8b0000' },
];

const mockMatches = [
  { id: 1, name: 'Marcos "La Bestia" Ruiz', type: 'Entrenador', cert: 'Fuerza / Powerlifting', score: 4.98 },
  { id: 2, name: 'Carlos "Toro" Albornoz', type: 'Entrenador', cert: 'Powerlifting', score: 4.65 },
];

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('wallet');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [noticeQuery, setNoticeQuery] = useState('');
  const [showMatches, setShowMatches] = useState(false);
  const [matchType, setMatchType] = useState('pro');

  const [photos, setPhotos] = useState([null, null, null]);
  const [video, setVideo] = useState(null);
  const [profilePic, setProfilePic] = useState(null);
  
  const [physicalStats, setPhysicalStats] = useState({
    squat: 100, bench: 80, deadlift: 120, pullups: 10, dips: 15
  });

  const [socialStats, setSocialStats] = useState({
    sociability: 50, energy: 80, frustration: 70, chat: 40, focus: 90
  });
  
  // Retos P2P State
  const [challengesVisible, setChallengesVisible] = useState(true);
  const [showMatchAnimation, setShowMatchAnimation] = useState(false);
  const [showChallengeCard, setShowChallengeCard] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);

  // Referidos y Puntos de Experiencia (XP)
  const [copied, setCopied] = useState(false);
  const referralCode = "JONATHAN_123";
  const [userPoints, setUserPoints] = useState(150); // Demo points balance
  const [redeemSuccess, setRedeemSuccess] = useState(null);
  const [tickets, setTickets] = useState([
    { id: 1, title: 'PASE MENSUAL', discount: '20% OFF', code: 'PROMO20', author: 'Overall Center Gym', color: '#C85A17' },
    { id: 2, title: 'WHEY PROTEIN', discount: '10% OFF', code: 'WHEY10', author: 'Suples Tucumán', color: '#8b0000' },
  ]);

  const REWARDS = [
    { id: 'steel', points: 50, title: '10% Descuento Pase', desc: '10% de descuento en pase mensual en cualquier gym', tier: 'Acero 🛡️', type: 'DESCUENTO', value: '10% OFF' },
    { id: 'silver', points: 100, title: '25% Descuento Pase / Pase Libre', desc: '25% de descuento en pase mensual o pase diario libre', tier: 'Plata 🥈', type: 'PASE LIBRE', value: '25% OFF' },
    { id: 'gold', points: 200, title: '50% Descuento / Suplemento', desc: '50% de descuento en pase mensual o suplemento gratis', tier: 'Oro 🥇', type: 'SUPLEMENTO', value: '50% OFF' },
    { id: 'diamond', points: 400, title: '1 Mes Gratis Completo', desc: '1 mes gratis de membresía en cualquier gym adherido', tier: 'Diamante 💎', type: 'MES GRATIS', value: '100% OFF' },
  ];

  const getRankInfo = (points) => {
    if (points >= 400) return { name: 'Diamante 💎', min: 400, max: 1000, next: null, color: 'text-cyan-400', border: 'border-cyan-500' };
    if (points >= 200) return { name: 'Oro 🥇', min: 200, max: 400, next: 400, color: 'text-yellow-500', border: 'border-yellow-500' };
    if (points >= 100) return { name: 'Plata 🥈', min: 100, max: 200, next: 200, color: 'text-gray-300', border: 'border-gray-400' };
    if (points >= 50) return { name: 'Acero 🛡️', min: 50, max: 100, next: 100, color: 'text-orange-500', border: 'border-orange-500' };
    return { name: 'Iniciado 🏋️', min: 0, max: 50, next: 50, color: 'text-gray-500', border: 'border-gray-600' };
  };

  const handleRedeem = (reward) => {
    if (userPoints < reward.points) return;
    setUserPoints(prev => prev - reward.points);
    const randomCode = reward.id.toUpperCase() + '-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    
    const newTicket = {
      id: Date.now(),
      title: reward.type,
      discount: reward.value,
      code: randomCode,
      author: 'Premio (' + reward.tier + ')',
      color: reward.points >= 200 ? '#C85A17' : '#8b0000'
    };

    setTickets(prev => [newTicket, ...prev]);
    setRedeemSuccess(`¡Canje exitoso! Canjeaste ${reward.points} puntos por "${reward.title}".`);
    setTimeout(() => setRedeemSuccess(null), 4000);
  };

  const fileInputRefs = [useRef(null), useRef(null), useRef(null)];
  const videoInputRef = useRef(null);
  const profilePicInputRef = useRef(null);

  const handlePhysicalChange = (e) => setPhysicalStats({...physicalStats, [e.target.name]: parseInt(e.target.value) || 0});
  const handleSocialChange = (e) => setSocialStats({...socialStats, [e.target.name]: parseInt(e.target.value)});

  const handleProfilePicUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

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

  const tabs = [
    { id: 'wallet', icon: Ticket, label: 'Mis Tickets & Referidos' },
    { id: 'leaderboard', icon: Trophy, label: 'Top 10 Ranking' },
    { id: 'matchmaking', icon: Search, label: 'Match Inteligente' },
    { id: 'history', icon: Activity, label: 'Mi Actividad' },
    { id: 'challenges', icon: Swords, label: 'Desafíos P2P' },
    { id: 'profile', icon: User, label: 'Mi Perfil' },
  ];

  const mockLeaderboard = [
    { rank: 1, name: 'Marcos Ruiz', avg: 145, level: 8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcos' },
    { rank: 2, name: 'Carlos Albornoz', avg: 138, level: 7, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos' },
    { rank: 3, name: 'Atleta Jon', avg: 120, level: 4, avatar: profilePic || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jon' },
    { rank: 4, name: 'Leo Franco', avg: 115, level: 6, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo' },
    { rank: 5, name: 'Santiago M.', avg: 110, level: 5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Santi' },
  ];

  const handleMatchSearch = (e) => {
    e.preventDefault();
    if(noticeQuery.trim().length > 0) {
      setShowMatches(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex">
      {/* Sidebar - Gamification Profile */}
      <aside className="w-64 bg-[#0a0a0a] border-r border-[#222] hidden lg:flex flex-col relative overflow-hidden">
        {/* Abstract Background for Level */}
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#C85A17]/20 to-transparent pointer-events-none"></div>
        
        <div className="p-6 border-b border-[#222] relative z-10 flex flex-col items-center text-center">
          <div 
            onClick={() => profilePicInputRef.current.click()}
            className="w-20 h-20 rounded-full bg-[#1a1a1a] border-4 border-[#C85A17] flex items-center justify-center shadow-[0_0_20px_rgba(200,90,23,0.4)] mb-3 relative overflow-hidden group cursor-pointer"
          >
            {profilePic ? (
              <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl font-black text-white">AJ</span>
            )}
            <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center">
              <span className="text-[10px] text-white font-bold uppercase">Subir</span>
            </div>
            <input type="file" accept="image/*" className="hidden" ref={profilePicInputRef} onChange={handleProfilePicUpload} />
          </div>
          <h2 className="text-lg font-black text-white tracking-widest uppercase">Atleta Jon</h2>
          
          <div className="mt-4 w-full">
            <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              <span>Nivel 4</span>
              <span>1200 / 2000 XP</span>
            </div>
            <div className="w-full h-2 bg-[#222] rounded-full overflow-hidden">
              <div className="h-full bg-[#C85A17] w-[60%]"></div>
            </div>
            <p className="text-[9px] text-[#C85A17] uppercase tracking-widest mt-2 font-bold flex items-center justify-center gap-1">
              <Zap size={10} /> +800 XP para próximo descuento
            </p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2 relative z-10">
          {tabs.map((tab) => (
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
        
        {/* Ad Banner Space in Sidebar */}
        <div className="p-4 relative z-10">
          <div className="w-full bg-[#1a1a1a] border border-[#333] rounded overflow-hidden group cursor-pointer">
            <div className="bg-[#222] h-24 flex items-center justify-center relative">
              <span className="absolute top-1 right-1 bg-black/60 text-[8px] uppercase text-white px-1">AD</span>
              <img src="https://ui-avatars.com/api/?name=Suples+Tuc&background=C85A17&color=fff&size=150" alt="Ad" className="h-16 w-16 opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-2 text-center">
              <p className="text-[10px] text-white font-bold uppercase tracking-widest">Suples Tucumán</p>
              <p className="text-[9px] text-[#C85A17] font-bold">15% OFF HOY</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#222]">
          <Link to="/" className="flex items-center gap-3 text-gray-500 hover:text-red-500 p-3 transition-colors">
            <LogOut size={20} />
            <span className="font-bold text-sm uppercase tracking-wider">Cerrar Sesión</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-10 h-screen overflow-y-auto scrollbar-hide relative pb-24 lg:pb-0">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          <header className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-xl md:text-3xl font-black text-white uppercase tracking-tight mb-2">Mi Hub de Entrenamiento</h1>
              <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">Gana experiencia participando en la red</p>
            </div>
          </header>

          {/* TAB: WALLET (TICKETS & REFERRALS) */}
          {activeTab === 'wallet' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              
              {/* TARJETA DE REFERIDOS */}
              <div className="mb-10 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                  <User size={150} />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-black text-white tracking-wider md:tracking-widest uppercase drop-shadow-md">Gana 10 Puntos por Amigo</h2>
                    <p className="text-orange-200 text-xs md:text-sm font-bold mt-2 max-w-md">
                      Comparte tu código con un amigo. Si se registra y adquiere un ticket o suscripción, ¡ambos reciben 10 puntos (XP) para canjear por meses gratis!
                    </p>
                  </div>
                  
                  <div className="bg-black/40 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center gap-4 w-full md:w-auto">
                    <div>
                      <p className="text-[10px] text-orange-200 uppercase font-bold tracking-widest mb-1">Tu Código Único</p>
                      <span className="font-mono text-xl text-white font-black tracking-widest">{referralCode}</span>
                    </div>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(`¡Únete a GymWeb y ganemos puntos! Usa mi código: ${referralCode}`);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="bg-white text-orange-600 p-3 rounded-lg hover:bg-orange-100 transition-colors"
                    >
                      {copied ? <Check size={20} /> : <Copy size={20} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* SECCIÓN EN VIVO DE PROGRESO DE PUNTOS Y RANGOS */}
              <div className="mb-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Panel de Puntos y Nivel */}
                <div className="lg:col-span-1 bg-[#111] border border-[#222] p-6 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Mi Balance de XP</span>
                      <span className={`text-xs font-black uppercase px-2 py-0.5 border rounded-full ${getRankInfo(userPoints).color} ${getRankInfo(userPoints).border}`}>
                        {getRankInfo(userPoints).name}
                      </span>
                    </div>
                    
                    <div className="text-5xl font-black text-white tracking-tighter mb-2">
                      {userPoints} <span className="text-lg text-[#C85A17]">XP</span>
                    </div>
                    
                    <p className="text-gray-400 text-xs font-semibold leading-relaxed">
                      Sumá puntos completando desafíos o recomendando amigos. ¡Alcanzá el Rango Diamante para entrenar gratis!
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    {getRankInfo(userPoints).next ? (
                      <>
                        <div className="flex justify-between text-[10px] uppercase font-bold text-gray-500 mb-1">
                          <span>Siguiente Rango</span>
                          <span>{userPoints} / {getRankInfo(userPoints).next} XP</span>
                        </div>
                        <div className="w-full bg-[#222] h-2 rounded-full overflow-hidden">
                          <motion.div 
                            className="bg-[#C85A17] h-full rounded-full" 
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, (userPoints / getRankInfo(userPoints).next) * 100)}%` }}
                            transition={{ duration: 0.8 }}
                          />
                        </div>
                        <p className="text-[10px] text-[#C85A17] font-bold mt-2">
                          Te faltan {getRankInfo(userPoints).next - userPoints} XP para subir de nivel.
                        </p>
                      </>
                    ) : (
                      <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest text-center py-2 border border-cyan-500/30 bg-cyan-950/20 rounded-lg">
                        🏆 ¡NIVEL MÁXIMO ALCANZADO!
                      </div>
                    )}
                  </div>
                </div>

                {/* Catálogo de Premios y Canjes */}
                <div className="lg:col-span-2 bg-[#111] border border-[#222] p-6 rounded-2xl shadow-xl">
                  <h3 className="text-white font-black uppercase tracking-wider text-xs mb-4 flex items-center gap-2">
                    <Trophy className="text-[#C85A17]" size={16} /> Recompensas Disponibles
                  </h3>

                  {redeemSuccess && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      className="mb-4 bg-green-950/80 border border-green-500 text-green-300 p-3 rounded-lg text-xs font-bold"
                    >
                      {redeemSuccess}
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {REWARDS.map((reward) => {
                      const isUnlocked = userPoints >= reward.points;
                      return (
                        <div 
                          key={reward.id} 
                          className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                            isUnlocked 
                              ? 'bg-black border-[#C85A17]/30 hover:border-[#C85A17]' 
                              : 'bg-black/40 border-[#222] opacity-50'
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[9px] text-[#C85A17] font-black uppercase tracking-widest">{reward.tier}</span>
                              <span className="text-xs font-black text-white">{reward.points} XP</span>
                            </div>
                            <h4 className="text-sm font-black text-white uppercase tracking-tight">{reward.title}</h4>
                            <p className="text-gray-500 text-[10px] font-bold mt-1 leading-relaxed">{reward.desc}</p>
                          </div>
                          
                          <button
                            disabled={!isUnlocked}
                            onClick={() => handleRedeem(reward)}
                            className={`mt-4 w-full py-2 text-[10px] font-black uppercase tracking-widest rounded transition-colors ${
                              isUnlocked
                                ? 'bg-[#C85A17] hover:bg-white hover:text-black text-white cursor-pointer'
                                : 'bg-[#222] text-gray-600 cursor-not-allowed'
                            }`}
                          >
                            {isUnlocked ? 'Canjear Premio' : 'XP Insuficiente'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-base md:text-lg text-white font-black uppercase tracking-wider md:tracking-widest flex items-center gap-2">
                  <Ticket className="text-[#C85A17]" /> Golden Tickets
                </h2>
                <span className="text-xs font-bold uppercase text-gray-500">2 Disponibles</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="relative w-full bg-[#121212] border-2 border-[#C85A17] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(200,90,23,0.2)] hover:shadow-[0_10px_40px_rgba(200,90,23,0.4)] transition-shadow cursor-pointer group">
                    <div className="p-6 text-center border-b-2 border-dashed border-[#333] relative">
                      <div className="absolute -left-4 -bottom-4 w-8 h-8 bg-concrete-card rounded-full border-r-2 border-t-2 border-[#C85A17]"></div>
                      <div className="absolute -right-4 -bottom-4 w-8 h-8 bg-concrete-card rounded-full border-l-2 border-t-2 border-[#C85A17]"></div>
                      
                      <p className="text-gray-400 font-black tracking-widest uppercase text-[10px] mb-2">{ticket.author}</p>
                      <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-md tracking-tighter mb-1">{ticket.discount}</h2>
                      <h3 className="text-xs md:text-sm text-[#C85A17] font-bold uppercase tracking-wider">{ticket.title}</h3>
                    </div>
                    <div className="bg-[#1a1a1a] p-4 flex flex-col items-center justify-center relative group-hover:bg-[#C85A17] transition-colors">
                      <div className="absolute -left-4 -top-4 w-8 h-8 bg-concrete-card rounded-full border-r-2 border-b-2 border-[#C85A17]"></div>
                      <div className="absolute -right-4 -top-4 w-8 h-8 bg-concrete-card rounded-full border-l-2 border-b-2 border-[#C85A17]"></div>
                      
                      <div className="bg-black border border-[#333] px-4 py-2 rounded-sm w-full text-center">
                        <span className="font-mono text-[#C85A17] font-bold text-lg tracking-[0.2em]">{ticket.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Empty Slot */}
                <Link to="/explore" className="relative w-full bg-concrete-card border-2 border-dashed border-[#333] rounded-xl overflow-hidden flex flex-col items-center justify-center min-h-[220px] text-gray-600 hover:border-[#C85A17] hover:text-[#C85A17] transition-colors group">
                  <Search size={32} className="mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-xs uppercase font-bold tracking-widest">Buscar más promos</p>
                </Link>
              </div>

              {/* Main Ad Banner Bottom */}
              <div className="mt-12 w-full h-32 bg-[#1a1a1a] border border-[#333] rounded-xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <span className="absolute top-2 right-2 bg-black/80 text-[10px] uppercase font-bold text-white px-2 py-1 z-20">Anuncio Patrocinado</span>
                <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none"></div>
                <div className="flex items-center gap-8 z-20">
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-black text-white uppercase tracking-widest">Mega Suplementos</h3>
                    <p className="text-[#C85A17] font-bold uppercase tracking-widest text-sm">25% OFF en tu primera compra con el código MEGANUEVO</p>
                  </div>
                  <ArrowRight size={32} className="text-[#C85A17] hidden md:block group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: LEADERBOARD TOP 10 */}
          {activeTab === 'leaderboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
              <div className="bg-[#111] border border-[#222] p-8 shadow-xl">
                <div className="text-center mb-10">
                  <Trophy size={48} className="text-[#C85A17] mx-auto mb-4" />
                  <h2 className="text-2xl md:text-3xl text-white font-black uppercase tracking-wider md:tracking-widest mb-2">Top 10 Global</h2>
                  <p className="text-gray-400 text-xs md:text-sm max-w-2xl mx-auto">
                    El ranking se calcula promediando tus marcas (PRs) en los 5 ejercicios principales: Sentadilla, Press Banca, Peso Muerto, Dominadas y Paralelas. ¡Sube tus marcas en "Mi Perfil" para escalar posiciones!
                  </p>
                </div>

                <div className="space-y-4">
                  {mockLeaderboard.map((athlete, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center justify-between p-4 rounded-xl border ${index < 3 ? 'bg-[#1a1a1a] border-[#C85A17]' : 'bg-black border-[#333]'} relative overflow-hidden`}
                    >
                      {/* Gradient for top 3 */}
                      {index < 3 && (
                        <div className="absolute inset-0 bg-gradient-to-r from-[#C85A17]/10 to-transparent pointer-events-none" />
                      )}
                      
                      <div className="flex items-center gap-4 relative z-10">
                        <div className={`font-black italic text-center shrink-0 w-8 md:w-10 ${
                          index === 0 ? 'text-yellow-500 text-3xl md:text-4xl' : 
                          index === 1 ? 'text-gray-300 text-2xl md:text-3xl' : 
                          index === 2 ? 'text-orange-700 text-2xl md:text-3xl' : 
                          'text-gray-600 text-xl'
                        }`}>
                          #{athlete.rank}
                        </div>
                        <div className="relative">
                          <img src={athlete.avatar} alt={athlete.name} className={`w-12 h-12 rounded-full border-2 ${index < 3 ? 'border-[#C85A17]' : 'border-[#333]'}`} />
                          <div className="absolute -bottom-2 -right-2 bg-black text-[#C85A17] text-[8px] font-bold px-1.5 py-0.5 border border-[#C85A17] rounded-sm uppercase">Lv.{athlete.level}</div>
                        </div>
                        <div>
                          <h4 className="text-white font-bold uppercase tracking-wider">{athlete.name}</h4>
                          {index === 0 && <span className="text-[9px] bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded font-bold uppercase tracking-widest">Campeón Actual</span>}
                        </div>
                      </div>

                      <div className="text-right relative z-10">
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">Promedio General</p>
                        <div className="text-[#C85A17] font-black text-2xl tracking-tighter">
                          {athlete.avg} <span className="text-sm">pts</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: MATCHMAKING */}
          {activeTab === 'matchmaking' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
              <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#222] pb-6 mb-6">
                  <div>
                    <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                      <Search className="text-[#C85A17]" /> Tablón de Búsqueda
                    </h2>
                    <p className="text-gray-400 text-sm">Encuentra a tu profesional ideal o a tu próximo Gymbro.</p>
                  </div>
                  <div className="mt-4 md:mt-0 flex bg-[#1a1a1a] p-1 border border-[#333] rounded">
                    <button 
                      onClick={() => setMatchType('pro')}
                      className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded transition-colors ${matchType === 'pro' ? 'bg-[#C85A17] text-white' : 'text-gray-500 hover:text-white'}`}
                    >
                      Profesional
                    </button>
                    <button 
                      onClick={() => setMatchType('gymbro')}
                      className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded transition-colors ${matchType === 'gymbro' ? 'bg-[#C85A17] text-white' : 'text-gray-500 hover:text-white'}`}
                    >
                      Gymbro
                    </button>
                  </div>
                </div>
                
                <form onSubmit={handleMatchSearch} className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    value={noticeQuery}
                    onChange={(e) => setNoticeQuery(e.target.value)}
                    placeholder="Ej: Busco entrenador de powerlifting para los martes..."
                    className="flex-1 bg-[#1a1a1a] border border-[#333] text-white px-4 py-4 rounded focus:outline-none focus:border-[#C85A17] transition-colors"
                  />
                  <button type="submit" disabled={!noticeQuery.trim()} className="bg-[#C85A17] text-white font-black uppercase tracking-widest px-8 py-4 rounded hover:bg-white hover:text-black transition-colors disabled:opacity-50">
                    Publicar Aviso
                  </button>
                </form>
              </div>

              {showMatches && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#1a1a1a] border border-[#C85A17] p-8 shadow-[0_0_30px_rgba(200,90,23,0.15)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-[#C85A17] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Match Encontrado</div>
                  <h3 className="text-white font-bold uppercase tracking-widest mb-6">Mejores Resultados para tu búsqueda</h3>
                  
                  <div className="flex flex-col gap-4">
                    {matchType === 'pro' && mockMatches.map(match => (
                      <div key={match.id} className="bg-[#111] border border-[#333] p-4 flex items-center justify-between rounded group hover:border-[#C85A17] transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#222] rounded-full flex items-center justify-center font-black text-white border border-[#333] group-hover:border-[#C85A17]">
                            {match.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-white font-bold uppercase tracking-wider text-sm">{match.name}</h4>
                            <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">{match.type} • {match.cert}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="hidden md:flex flex-col items-end">
                            <span className="text-[#C85A17] font-black text-lg">{match.score.toFixed(2)}</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i < Math.floor(match.score) ? '#C85A17' : 'none'} className="text-[#C85A17]" />)}
                            </div>
                          </div>
                          <button className="w-10 h-10 flex items-center justify-center bg-[#222] text-white rounded-full hover:bg-[#C85A17] transition-colors">
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {matchType === 'gymbro' && (
                      <div className="bg-[#111] border border-[#333] p-4 flex items-center justify-between rounded group hover:border-[#C85A17] transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#222] rounded-full flex items-center justify-center font-black text-white border border-[#333] group-hover:border-[#C85A17]">
                            L
                          </div>
                          <div>
                            <h4 className="text-white font-bold uppercase tracking-wider text-sm">Lucas M.</h4>
                            <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">Atleta • Buscando Gymbro (Powerlifting)</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="hidden md:flex flex-col items-end">
                            <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">Nivel 6</span>
                          </div>
                          <button className="px-4 h-10 flex items-center justify-center bg-[#C85A17] text-white font-bold uppercase tracking-widest text-xs rounded hover:bg-white hover:text-black transition-colors">
                            Conectar
                          </button>
                        </div>
                      </div>
                    )}
                      
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* TAB: HISTORY */}
          {activeTab === 'history' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#111] border border-[#222] p-8 shadow-xl">
              <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                <Activity className="text-[#C85A17]" /> Historial de Actividad
              </h2>
              
              <div className="flex flex-col gap-4">
                <div className="bg-[#1a1a1a] border-l-4 border-[#C85A17] p-4 flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-bold text-sm">Reseña enviada</h4>
                    <p className="text-gray-500 text-xs">Calificaste a "Overall Center Gym" con 5 estrellas.</p>
                  </div>
                  <span className="text-[#C85A17] font-bold text-xs">+50 XP</span>
                </div>
                <div className="bg-[#1a1a1a] border-l-4 border-[#333] p-4 flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-bold text-sm">Ticket Reclamado</h4>
                    <p className="text-gray-500 text-xs">Usaste el código WHEY10 en "Suples Tucumán".</p>
                  </div>
                  <span className="text-gray-400 font-bold text-xs">+20 XP</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: PROFILE */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#111] border border-[#222] p-8 shadow-xl">
              <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                <User className="text-[#C85A17]" /> Mi Perfil y Gains
              </h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
                Completa tu perfil para mejorar la precisión del "Match Inteligente" con otros Gymbros o Entrenadores.
              </p>
              
              <form className="flex flex-col gap-6">
                {/* Desafíos Toggle */}
                <div className="bg-[#1a1a1a] p-4 border border-[#333] rounded flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold text-sm flex items-center gap-2">
                      <Swords size={16} className="text-red-500" />
                      Aceptar Desafíos P2P
                    </h3>
                    <p className="text-gray-500 text-xs">Si está activo, otros atletas podrán retarte a duelos.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={challengesVisible}
                      onChange={(e) => setChallengesVisible(e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C85A17]"></div>
                  </label>
                </div>
                {/* DUAL RADAR GAINS */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Físico */}
                  <div className="bg-[#1a1a1a] p-6 border border-[#333] rounded">
                    <h3 className="text-[#C85A17] font-black uppercase tracking-widest text-sm mb-4">Radar Físico (PRs)</h3>
                    <div className="space-y-4">
                      {Object.entries({ squat: 'Sentadilla (kg)', bench: 'Press Banca (kg)', deadlift: 'Peso Muerto (kg)', pullups: 'Dominadas (reps)', dips: 'Paralelas (reps)' }).map(([key, label]) => (
                        <div key={key}>
                          <label className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                            <span>{label}</span>
                            <span className="text-white">{physicalStats[key]}</span>
                          </label>
                          <input type="range" name={key} min="0" max={key.includes('up') || key.includes('dip') ? 50 : 300} value={physicalStats[key]} onChange={handlePhysicalChange} className="w-full accent-[#C85A17]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social */}
                  <div className="bg-[#1a1a1a] p-6 border border-[#333] rounded">
                    <h3 className="text-[#C85A17] font-black uppercase tracking-widest text-sm mb-4">Radar Gymbro (Social)</h3>
                    <div className="space-y-4">
                      {Object.entries({ sociability: 'Sociabilidad', energy: 'Energía Semanal', frustration: 'Tolerancia Frustración', chat: 'Charla Intra-Entreno', focus: 'Foco (Relax vs Hardcore)' }).map(([key, label]) => (
                        <div key={key}>
                          <label className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                            <span>{label}</span>
                            <span className="text-white">{socialStats[key]} / 100</span>
                          </label>
                          <input type="range" name={key} min="0" max="100" value={socialStats[key]} onChange={handleSocialChange} className="w-full accent-[#C85A17]" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PREVIEW RADARS */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-[#1a1a1a] border border-[#333] p-4 rounded h-[250px] relative">
                    <span className="absolute top-2 right-2 text-[#C85A17] text-[10px] uppercase font-bold tracking-widest bg-black/50 px-2 py-1 z-10 rounded">Preview</span>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="65%" data={[
                        { subject: 'Sentadilla', A: (physicalStats.squat / 300) * 100 },
                        { subject: 'Press Banca', A: (physicalStats.bench / 300) * 100 },
                        { subject: 'Peso Muerto', A: (physicalStats.deadlift / 300) * 100 },
                        { subject: 'Dominadas', A: (physicalStats.pullups / 50) * 100 },
                        { subject: 'Paralelas', A: (physicalStats.dips / 50) * 100 }
                      ]}>
                        <PolarGrid stroke="#333" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#eee', fontSize: 9, fontWeight: 'bold' }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Físico" dataKey="A" stroke="#C85A17" strokeWidth={2} fill="#C85A17" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="bg-[#1a1a1a] border border-[#333] p-4 rounded h-[250px] relative">
                    <span className="absolute top-2 right-2 text-[#C85A17] text-[10px] uppercase font-bold tracking-widest bg-black/50 px-2 py-1 z-10 rounded">Preview</span>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="65%" data={[
                        { subject: 'Sociabilidad', A: socialStats.sociability },
                        { subject: 'Energía', A: socialStats.energy },
                        { subject: 'Tolerancia', A: socialStats.frustration },
                        { subject: 'Charla', A: socialStats.chat },
                        { subject: 'Foco', A: socialStats.focus }
                      ]}>
                        <PolarGrid stroke="#333" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#eee', fontSize: 9, fontWeight: 'bold' }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Social" dataKey="A" stroke="#C85A17" strokeWidth={2} fill="#C85A17" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>


                {/* PHOTOS (Max 3) */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">
                    Fotos de Progreso (Máximo 3)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[0, 1, 2].map(index => (
                      <div 
                        key={index} 
                        onClick={() => fileInputRefs[index].current.click()}
                        className="bg-[#1a1a1a] border border-[#333] h-32 rounded flex flex-col items-center justify-center gap-2 text-gray-500 hover:text-white hover:border-[#C85A17] transition-colors cursor-pointer group relative overflow-hidden"
                      >
                        {photos[index] ? (
                          <img src={photos[index]} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={`Foto ${index+1}`} />
                        ) : (
                          <>
                            <span className="text-2xl font-black">+</span>
                            <span className="text-[10px] uppercase font-bold tracking-widest">Subir Foto {index + 1}</span>
                          </>
                        )}
                        <input type="file" accept="image/*" className="hidden" ref={fileInputRefs[index]} onChange={(e) => handlePhotoUpload(index, e)} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* VIDEO (Max 10s) */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">
                    Video de Entrenamiento (Máximo 10 Segundos)
                  </label>
                  <div 
                    onClick={() => videoInputRef.current.click()}
                    className="bg-[#1a1a1a] border border-[#333] h-32 rounded flex flex-col items-center justify-center gap-2 text-gray-500 hover:text-white hover:border-[#C85A17] transition-colors cursor-pointer group relative overflow-hidden"
                  >
                    {video ? (
                      <video src={video} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" controls muted />
                    ) : (
                      <>
                        <span className="text-2xl font-black">▶</span>
                        <span className="text-[10px] uppercase font-bold tracking-widest">Subir Video (10s max)</span>
                      </>
                    )}
                    <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={handleVideoUpload} />
                  </div>
                </div>

                <button type="button" className="bg-[#C85A17] text-white font-black uppercase tracking-widest px-8 py-4 mt-4 hover:bg-white hover:text-black transition-colors w-full md:w-auto self-start">
                  Guardar Perfil
                </button>
              </form>
            </motion.div>
          )}

          {/* TAB: DESAFÍOS P2P */}
          {activeTab === 'challenges' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
              
              <div className="bg-[#1a1a1a] border-2 border-red-500/50 p-8 shadow-[0_0_30px_rgba(239,68,68,0.1)] relative overflow-hidden rounded-xl">
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Combate Pendiente</div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/10 to-transparent pointer-events-none" />
                
                <h3 className="text-white font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Swords className="text-red-500" /> Tienes un nuevo reto
                </h3>
                
                <div className="bg-black/50 border border-[#333] p-6 rounded flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcos" alt="Marcos" className="w-16 h-16 rounded-full border-2 border-red-500" />
                      <div className="absolute -bottom-2 -right-2 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">Nvl 8</div>
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase tracking-wider">Marcos "La Bestia" Ruiz</h4>
                      <p className="text-red-400 text-xs font-bold tracking-widest uppercase">Te retó a: Sentadillas</p>
                      <p className="text-gray-500 text-xs mt-1">Lugar propuesto: Overall Center Gym</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-6 py-3 border border-[#333] text-gray-400 font-bold uppercase tracking-widest text-xs rounded hover:bg-[#333] hover:text-white transition-colors">
                      Declinar
                    </button>
                    <button 
                      onClick={() => {
                        setCurrentChallenge({
                          challenger: { name: 'Marcos Ruiz', level: 8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcos' },
                          challenged: { name: 'Atleta Jon', level: 4, avatar: profilePic },
                          exercise: 'squats',
                          location: 'Overall Center Gym',
                          scheduledTime: new Date().toISOString()
                        });
                        setShowMatchAnimation(true);
                      }}
                      className="flex-1 md:flex-none px-6 py-3 bg-red-600 text-white font-bold uppercase tracking-widest text-xs rounded hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                    >
                      Aceptar Reto
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-concrete-card border border-[#222] p-8 shadow-xl">
                <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-6 border-b border-[#222] pb-4">
                  Retar a un Atleta
                </h2>
                
                <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Atleta a retar</label>
                      <input type="text" placeholder="Buscar por nombre o ID..." className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded focus:outline-none focus:border-[#C85A17] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Ejercicio</label>
                      <select className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded focus:outline-none focus:border-[#C85A17] transition-colors appearance-none">
                        <option value="squats">Sentadillas</option>
                        <option value="bench_press">Press de Banca</option>
                        <option value="deadlift">Peso Muerto</option>
                        <option value="pull_ups">Dominadas</option>
                        <option value="dips">Paralelas</option>
                        <option value="posing">Posing</option>
                        <option value="sparring">Guanteo</option>
                        <option value="wrestling">Lucha</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Gimnasio (Lugar)</label>
                      <input type="text" placeholder="Ej: Suples Gym Centro" className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded focus:outline-none focus:border-[#C85A17] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Fecha sugerida</label>
                      <input type="datetime-local" className="w-full bg-[#1a1a1a] border border-[#333] text-white px-4 py-3 rounded focus:outline-none focus:border-[#C85A17] transition-colors" />
                    </div>
                  </div>

                  <button className="bg-orange-600 text-white font-black uppercase tracking-widest px-8 py-4 rounded hover:bg-white hover:text-black transition-colors w-full md:w-auto self-start flex items-center gap-2">
                    <Swords size={18} />
                    Enviar Desafío
                  </button>
                </form>
              </div>
            </motion.div>
          )}

        </motion.div>
      </main>

      {/* Bottom Nav — Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0a] border-t border-[#222] flex items-stretch">
        {[
          { id: 'wallet',      icon: Ticket, label: 'Tickets' },
          { id: 'leaderboard', icon: Trophy, label: 'Ranking' },
          { id: 'challenges',  icon: Swords, label: 'Retos' },
          { id: 'profile',     icon: User,   label: 'Perfil' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors ${
              activeTab === tab.id ? 'text-[#C85A17]' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <tab.icon size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* OVERLAYS FOR CHALLENGES */}
      {showMatchAnimation && (
        <ChallengeMatchAnimation 
          onComplete={() => {
            setShowMatchAnimation(false);
            setShowChallengeCard(true);
          }} 
        />
      )}
      
      {showChallengeCard && currentChallenge && (
        <ChallengeCard 
          {...currentChallenge}
          onClose={() => setShowChallengeCard(false)}
        />
      )}

    </div>
  );
}
