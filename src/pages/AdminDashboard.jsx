import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Users, Megaphone, Activity, LogOut, CheckCircle, XCircle, Star, Edit3, Image as ImageIcon, TrendingUp, DollarSign, MousePointerClick, Swords, Upload } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import ChallengeMatchAnimation from '../components/challenges/ChallengeMatchAnimation';
import ChallengeCard from '../components/challenges/ChallengeCard';

const mockAccounts = [
  { id: 1, name: 'Overall Center Gym', type: 'Gimnasio', status: 'active', isTop: true },
  { id: 2, name: 'Marcos Ruiz', type: 'Entrenador', status: 'active', isTop: true },
  { id: 3, name: 'Suples Norte', type: 'Tienda', status: 'pending', isTop: false },
  { id: 4, name: 'Valeria López', type: 'Nutricionista', status: 'suspended', isTop: false },
  { id: 4, name: 'Valeria López', type: 'Nutricionista', status: 'suspended', isTop: false },
  { id: 5, name: 'CrossFit Tuc', type: 'Gimnasio', status: 'active', isTop: false },
];

const trafficData = [
  { name: 'Ene', usuarios: 400 },
  { name: 'Feb', usuarios: 600 },
  { name: 'Mar', usuarios: 850 },
  { name: 'Abr', usuarios: 1200 },
  { name: 'May', usuarios: 2100 },
  { name: 'Jun', usuarios: 3500 },
];

const revenueData = [
  { name: 'Ads Premium', value: 450000 },
  { name: 'Ads Cinta', value: 150000 },
  { name: 'Tickets (Fee)', value: 300000 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('accounts');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: 'accounts', icon: Users, label: 'Gestión de Cuentas' },
    { id: 'ads', icon: Megaphone, label: 'Ad Manager (Zonas)' },
    { id: 'stats', icon: Activity, label: 'Métricas de Red' },
    { id: 'p2p_config', icon: Swords, label: 'Configuración P2P' },
  ];

  // Zona 3 (Footer Premium) State
  const [footerSlots, setFooterSlots] = useState([
    { id: 1, name: 'Energy Drink PRO', link: 'https://energypro.com', image: null },
    { id: 2, name: '', link: '', image: null },
    { id: 3, name: '', link: '', image: null },
  ]);

  const handleFooterImageUpload = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const newSlots = [...footerSlots];
      newSlots[index].image = URL.createObjectURL(file);
      setFooterSlots(newSlots);
    }
  };

  // P2P Challenge Preview State
  const [p2pColor1, setP2pColor1] = useState('#ef4444');
  const [p2pColor2, setP2pColor2] = useState('#f97316');
  const [showMatchAnimation, setShowMatchAnimation] = useState(false);
  const [showChallengeCard, setShowChallengeCard] = useState(false);
  
  const sampleChallenge = {
    challenger: { name: 'Atleta Patrocinado', level: 99, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pro' },
    challenged: { name: 'Usuario Regular', level: 5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User' },
    exercise: 'squats',
    location: 'Gimnasio Oficial',
    scheduledTime: new Date().toISOString()
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar - GOD MODE */}
      <aside className="w-64 bg-black border-r border-[#222] hidden lg:flex flex-col relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#C85A17]"></div>
        <div className="p-6 border-b border-[#222]">
          <h2 className="text-xl font-black text-white tracking-widest uppercase flex items-center gap-2">
            <Shield className="text-[#C85A17]" /> GOD MODE
          </h2>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-1">Super Administrador</p>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2">
          {tabs.map((tab) => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-between p-3 rounded transition-colors ${activeTab === tab.id ? 'bg-[#1a1a1a] text-white border-l-2 border-[#C85A17]' : 'text-gray-400 hover:bg-concrete-card hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <tab.icon size={18} />
                <span className="font-bold text-xs uppercase tracking-wider">{tab.label}</span>
              </div>
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-[#222]">
          <Link to="/" className="flex items-center gap-3 text-gray-500 hover:text-red-500 p-3 transition-colors">
            <LogOut size={18} />
            <span className="font-bold text-xs uppercase tracking-wider">Salir del Sistema</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-10 h-screen overflow-y-auto scrollbar-hide pb-24 lg:pb-0">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          <header className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-xl md:text-3xl font-black text-white uppercase tracking-tight mb-2">Centro de Comando</h1>
              <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">Control total sobre el ecosistema Tucumán Connect</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#333] px-6 py-3 rounded flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-white text-xs font-bold tracking-wider uppercase">Sistemas Online</span>
            </div>
          </header>

          {/* TAB: ACCOUNTS */}
          {activeTab === 'accounts' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-concrete-card border border-[#222] shadow-xl overflow-hidden rounded-lg">
              <div className="p-6 border-b border-[#222] flex justify-between items-center bg-[#1a1a1a]">
                <h2 className="text-lg text-white font-black uppercase tracking-widest flex items-center gap-2">
                  <Users className="text-[#C85A17]" /> Alta y Baja de Perfiles
                </h2>
                <div className="bg-black px-4 py-2 border border-[#333] rounded text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Total Registros: 1,245
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0a0a0a] text-gray-500 text-[10px] uppercase tracking-widest border-b border-[#222]">
                      <th className="p-4 font-bold">Profesional / Negocio</th>
                      <th className="p-4 font-bold">Tipo</th>
                      <th className="p-4 font-bold">Estado</th>
                      <th className="p-4 font-bold text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockAccounts.map(acc => (
                      <tr key={acc.id} className="border-b border-[#222] hover:bg-[#1a1a1a] transition-colors group">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-[#222] flex items-center justify-center font-black text-white border border-[#333]">
                              {acc.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm">{acc.name}</p>
                              {acc.isTop && <span className="text-[#C85A17] text-[9px] uppercase font-black tracking-widest flex items-center gap-1 mt-0.5"><Star size={8} fill="#C85A17" /> Top 10</span>}
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">{acc.type}</span>
                        </td>
                        <td className="p-4">
                          {acc.status === 'active' && <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">Activo</span>}
                          {acc.status === 'pending' && <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">En Revisión</span>}
                          {acc.status === 'suspended' && <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">Baja (Suspendido)</span>}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 bg-[#222] text-green-500 rounded hover:bg-green-500 hover:text-black transition-colors" title="Aprobar / Dar Alta">
                              <CheckCircle size={16} />
                            </button>
                            <button className="p-2 bg-[#222] text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors" title="Suspender / Dar Baja">
                              <XCircle size={16} />
                            </button>
                            <button className={`p-2 bg-[#222] rounded transition-colors ${acc.isTop ? 'text-[#C85A17]' : 'text-gray-400 hover:text-[#C85A17]'}`} title="Forzar al Top 10">
                              <Star size={16} fill={acc.isTop ? '#C85A17' : 'none'} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* TAB: AD MANAGER */}
          {activeTab === 'ads' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              
              {/* Zona 1: Ticker (Cinta) */}
              <div className="bg-concrete-card border border-[#222] p-8 shadow-xl rounded-lg flex flex-col">
                <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                  <Megaphone className="text-[#C85A17]" /> Zona 1: Cinta Animada
                </h2>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-6">Barra superior (Todas las vistas)</p>
                
                <div className="space-y-4 flex-1">
                  <div className="bg-[#1a1a1a] p-4 rounded border border-[#333]">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[#C85A17] text-[10px] font-black uppercase tracking-widest">Slot 1 (Activo)</span>
                      <button className="text-gray-500 hover:text-white"><Edit3 size={14} /></button>
                    </div>
                    <input type="text" defaultValue="⚡ SUPLES TUCUMÁN: 20% OFF EN CREATINAS CON CÓDIGO TUCU20 ⚡" className="w-full bg-black border border-[#222] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[#C85A17] mb-2" />
                    <input type="text" defaultValue="https://instagram.com/suplestuc" placeholder="Enlace URL" className="w-full bg-black border border-[#222] text-[#C85A17] text-xs px-3 py-2 rounded focus:outline-none focus:border-[#C85A17] font-mono" />
                  </div>
                  
                  <div className="bg-[#1a1a1a] p-4 rounded border border-[#333]">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[#C85A17] text-[10px] font-black uppercase tracking-widest">Slot 2 (Activo)</span>
                      <button className="text-gray-500 hover:text-white"><Edit3 size={14} /></button>
                    </div>
                    <input type="text" defaultValue="🔥 MEGA GYM: PASE LIBRE ANUAL A MITAD DE PRECIO 🔥" className="w-full bg-black border border-[#222] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[#C85A17] mb-2" />
                    <input type="text" defaultValue="https://megagym.com" placeholder="Enlace URL" className="w-full bg-black border border-[#222] text-[#C85A17] text-xs px-3 py-2 rounded focus:outline-none focus:border-[#C85A17] font-mono" />
                  </div>
                </div>
                <button className="w-full bg-[#222] text-white hover:bg-[#C85A17] text-xs font-bold uppercase tracking-widest py-3 mt-4 rounded transition-colors">
                  Guardar Cinta
                </button>
              </div>

              {/* Zona 3: Premium Footer */}
              <div className="bg-concrete-card border border-[#222] p-8 shadow-xl rounded-lg flex flex-col">
                <h2 className="text-xl text-white font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                  <Star className="text-[#C85A17]" /> Zona 3: Footer Premium (3 Slots)
                </h2>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-6">El anuncio más caro de la red. Soporta 3 espacios.</p>
                
                <div className="space-y-6 flex-1">
                  {footerSlots.map((slot, index) => (
                    <div key={slot.id} className="bg-[#1a1a1a] p-4 rounded border border-[#333]">
                      <h4 className="text-[#C85A17] text-[10px] font-black uppercase tracking-widest mb-3">Ranura Premium {index + 1}</h4>
                      
                      <div className="flex gap-4">
                        {/* Image Upload */}
                        <div className="w-24 h-24 shrink-0 bg-black border-2 border-dashed border-[#444] hover:border-[#C85A17] rounded-lg overflow-hidden relative cursor-pointer group flex flex-col items-center justify-center transition-colors">
                          {slot.image ? (
                            <img src={slot.image} alt="Ad Preview" className="absolute inset-0 w-full h-full object-cover" />
                          ) : (
                            <>
                              <Upload size={20} className="text-gray-500 mb-1 group-hover:text-[#C85A17] transition-colors" />
                              <span className="text-[8px] text-gray-500 font-bold uppercase tracking-widest text-center px-1">Subir Banner</span>
                            </>
                          )}
                          <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFooterImageUpload(index, e)} />
                        </div>
                        
                        {/* Form */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <input type="text" placeholder="Nombre de la Marca" value={slot.name} onChange={(e) => { const n = [...footerSlots]; n[index].name = e.target.value; setFooterSlots(n); }} className="w-full bg-black border border-[#222] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[#C85A17]" />
                          </div>
                          <div>
                            <input type="text" placeholder="Enlace de Destino (https://...)" value={slot.link} onChange={(e) => { const n = [...footerSlots]; n[index].link = e.target.value; setFooterSlots(n); }} className="w-full bg-black border border-[#222] text-[#C85A17] text-xs px-3 py-2 rounded focus:outline-none focus:border-[#C85A17] font-mono" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-[#C85A17] text-white font-black uppercase tracking-widest py-4 mt-6 rounded shadow-[0_0_20px_rgba(200,90,23,0.3)] hover:bg-white hover:text-black transition-colors">
                  Actualizar Footer Premium
                </button>
              </div>

            </motion.div>
          )}

          {/* TAB: STATS */}
          {activeTab === 'stats' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
              
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Ingresos Mensuales', value: '$900.000', icon: DollarSign, color: 'text-green-500' },
                  { title: 'Usuarios Activos', value: '3,500', icon: Users, color: 'text-blue-500' },
                  { title: 'Gimnasios Afiliados', value: '124', icon: Shield, color: 'text-purple-500' },
                  { title: 'Matches Generados', value: '8,402', icon: MousePointerClick, color: 'text-[#C85A17]' },
                ].map((kpi, idx) => (
                  <div key={idx} className="bg-concrete-card border border-[#222] p-6 rounded-lg shadow-xl relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <kpi.icon size={100} />
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 bg-[#1a1a1a] rounded-lg ${kpi.color}`}>
                        <kpi.icon size={24} />
                      </div>
                      <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{kpi.title}</h3>
                    </div>
                    <p className="text-3xl font-black text-white tracking-tighter">{kpi.value}</p>
                    <p className="text-green-500 text-[10px] font-bold tracking-widest flex items-center gap-1 mt-2">
                      <TrendingUp size={12} /> +12% este mes
                    </p>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Traffic Chart */}
                <div className="bg-[#111] border border-[#222] p-6 rounded-lg shadow-xl">
                  <h3 className="text-white font-black uppercase tracking-widest text-sm mb-6 border-b border-[#222] pb-2 flex items-center gap-2">
                    <Activity className="text-[#C85A17]" size={18} /> Crecimiento de Usuarios
                  </h3>
                  <div className="w-full h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C85A17" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#C85A17" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                        <XAxis dataKey="name" stroke="#555" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#555" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <RechartsTooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '4px' }} itemStyle={{ color: '#C85A17', fontWeight: 'bold' }} />
                        <Area type="monotone" dataKey="usuarios" stroke="#C85A17" strokeWidth={3} fillOpacity={1} fill="url(#colorUv)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Revenue Chart */}
                <div className="bg-[#111] border border-[#222] p-6 rounded-lg shadow-xl">
                  <h3 className="text-white font-black uppercase tracking-widest text-sm mb-6 border-b border-[#222] pb-2 flex items-center gap-2">
                    <DollarSign className="text-green-500" size={18} /> Distribución de Ingresos (ARS)
                  </h3>
                  <div className="w-full h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                        <XAxis dataKey="name" stroke="#555" tick={{ fill: '#888', fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#555" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <RechartsTooltip cursor={{ fill: '#1a1a1a' }} contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '4px' }} itemStyle={{ color: '#22c55e', fontWeight: 'bold' }} />
                        <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

          {/* TAB: P2P CONFIGURATION */}
          {activeTab === 'p2p_config' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl">
              <div className="bg-concrete-card border border-[#222] p-8 shadow-xl rounded-lg">
                <div className="border-b border-[#222] pb-6 mb-8">
                  <h2 className="text-2xl text-white font-black uppercase tracking-widest flex items-center gap-3">
                    <Swords className="text-[#C85A17]" size={28} /> Configuración de Retos P2P
                  </h2>
                  <p className="text-gray-400 text-sm mt-2">
                    Personaliza los colores globales de las animaciones y tarjetas de combate para que coincidan con campañas publicitarias o eventos especiales.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-4">
                    <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest">Color Primario (Retador / Énfasis)</label>
                    <div className="flex items-center gap-4">
                      <input 
                        type="color" 
                        value={p2pColor1}
                        onChange={(e) => setP2pColor1(e.target.value)}
                        className="w-16 h-16 rounded cursor-pointer border-0"
                      />
                      <input 
                        type="text" 
                        value={p2pColor1}
                        onChange={(e) => setP2pColor1(e.target.value)}
                        className="flex-1 bg-[#1a1a1a] border border-[#333] text-white font-mono px-4 py-3 rounded uppercase focus:outline-none focus:border-[#C85A17]"
                      />
                    </div>
                    <div className="h-4 rounded-full" style={{ background: p2pColor1 }} />
                  </div>

                  <div className="space-y-4">
                    <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest">Color Secundario (Retado / Detalles)</label>
                    <div className="flex items-center gap-4">
                      <input 
                        type="color" 
                        value={p2pColor2}
                        onChange={(e) => setP2pColor2(e.target.value)}
                        className="w-16 h-16 rounded cursor-pointer border-0"
                      />
                      <input 
                        type="text" 
                        value={p2pColor2}
                        onChange={(e) => setP2pColor2(e.target.value)}
                        className="flex-1 bg-[#1a1a1a] border border-[#333] text-white font-mono px-4 py-3 rounded uppercase focus:outline-none focus:border-[#C85A17]"
                      />
                    </div>
                    <div className="h-4 rounded-full" style={{ background: p2pColor2 }} />
                  </div>
                </div>

                {/* Gradient Preview */}
                <div className="h-3 rounded-full mb-10" style={{ background: `linear-gradient(to right, ${p2pColor1}, ${p2pColor2})` }} />

                {/* Live Preview Button */}
                <div className="flex flex-col items-center p-8 bg-[#0a0a0a] border border-[#222] rounded-xl text-center">
                  <h3 className="text-white font-bold uppercase tracking-widest mb-2">Preview en Vivo</h3>
                  <p className="text-gray-500 text-xs mb-6">Simula exactamente lo que verán los atletas cuando acepten un desafío.</p>
                  <button 
                    onClick={() => setShowMatchAnimation(true)}
                    className="px-10 py-5 text-white font-black text-xl uppercase tracking-widest rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 active:scale-95"
                    style={{ background: `linear-gradient(to right, ${p2pColor1}, ${p2pColor2})` }}
                  >
                    Probar Animación de Match
                  </button>
                  <p className="text-gray-600 text-xs mt-4">Al finalizar la animación, se mostrará la tarjeta de combate con estos colores.</p>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => { setP2pColor1('#ef4444'); setP2pColor2('#f97316'); }}
                    className="flex-1 py-3 bg-[#1a1a1a] border border-[#333] text-gray-400 font-bold uppercase tracking-widest text-xs rounded hover:border-[#C85A17] hover:text-white transition-colors"
                  >
                    Resetear Defaults
                  </button>
                  <button className="flex-1 py-3 bg-[#C85A17] text-white font-black uppercase tracking-widest text-xs rounded hover:bg-white hover:text-black transition-colors">
                    Guardar Configuración
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </motion.div>
      </main>

      {/* Bottom Nav — Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0a] border-t border-[#222] flex items-stretch">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors ${
              activeTab === tab.id ? 'text-[#C85A17]' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <tab.icon size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider leading-tight text-center px-1">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* OVERLAYS FOR CHALLENGES PREVIEW */}
      {showMatchAnimation && (
        <ChallengeMatchAnimation 
          onComplete={() => {
            setShowMatchAnimation(false);
            setShowChallengeCard(true);
          }} 
          themeColor1={p2pColor1}
          themeColor2={p2pColor2}
        />
      )}
      
      {showChallengeCard && (
        <ChallengeCard 
          {...sampleChallenge}
          themeColor1={p2pColor1}
          themeColor2={p2pColor2}
          onClose={() => setShowChallengeCard(false)}
        />
      )}

    </div>
  );
}
