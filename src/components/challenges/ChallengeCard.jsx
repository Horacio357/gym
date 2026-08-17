import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { Download, Swords, Calendar, MapPin, X, Weight, Repeat, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EXERCISE_LABELS = {
  posing: 'Posing',
  squats: 'Sentadillas',
  bench_press: 'Press de Banca',
  dips: 'Paralelas',
  pull_ups: 'Dominadas',
  deadlift: 'Peso Muerto',
  sparring: 'Guanteo',
  wrestling: 'Lucha'
};

const CONDITIONS = [
  { id: 'max_kg',    label: 'Mayor KG',              icon: Weight, desc: 'Gana quien levante más peso' },
  { id: 'max_reps',  label: 'Mayor Reps',             icon: Repeat, desc: 'Gana quien haga más repeticiones' },
  { id: 'ratio',     label: 'Relación Peso / Corporal', icon: Scale,  desc: 'Gana con mejor ratio kg levantado vs peso corporal' },
];

// SVG icons for social networks (inline, no external dependency)
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const TwitterXIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.264 5.633 5.9-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function ChallengeCard({ 
  challenger, 
  challenged, 
  exercise, 
  scheduledTime, 
  location,
  onClose,
  themeColor1 = '#ef4444',
  themeColor2 = '#f97316'
}) {
  const cardRef = useRef(null);
  const [condition, setCondition] = useState('max_kg');

  const selectedCondition = CONDITIONS.find(c => c.id === condition);

  const handleDownload = async () => {
    if (cardRef.current) {
      try {
        const canvas = await html2canvas(cardRef.current, {
          scale: 3,
          useCORS: true,
          backgroundColor: '#000000',
        });
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = `gymweb-challenge-${challenger.name}-vs-${challenged.name}.png`;
        link.click();
      } catch (err) {
        console.error('Error al generar la imagen', err);
      }
    }
  };

  const shareText = encodeURIComponent(
    `⚔️ ¡NUEVO DESAFÍO en GymWeb!\n${challenger.name} VS ${challenged.name}\nDisciplina: ${EXERCISE_LABELS[exercise] || exercise}\nCondición: ${selectedCondition?.label}\n📍 ${location || 'Gimnasio por confirmar'}\n#GymWeb #Challenge #Fitness`
  );

  const handleShare = (platform) => {
    const urls = {
      whatsapp: `https://api.whatsapp.com/send?text=${shareText}`,
      twitter:  `https://twitter.com/intent/tweet?text=${shareText}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://gymweb.app')}&quote=${shareText}`,
    };
    if (urls[platform]) window.open(urls[platform], '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative max-w-sm w-full"
      >
        {/* X Close button — outside the card export area */}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 z-20 w-10 h-10 bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>

        {/* ── The Card to be exported ── */}
        <div 
          ref={cardRef} 
          className="relative bg-zinc-950 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800"
          style={{ aspectRatio: '9/16' }}
        >
          {/* Background */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{ background: `linear-gradient(to bottom right, ${themeColor1}, black, ${themeColor2})` }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_100%)]" />

          <div className="relative h-full flex flex-col items-center justify-between p-6 text-center">

            {/* Header */}
            <div className="space-y-1 mt-2">
              <h3 className="font-black tracking-widest uppercase text-xs" style={{ color: themeColor1 }}>Official Match</h3>
              <div className="flex items-center justify-center gap-2 text-2xl font-black text-white italic">
                <Swords className="w-6 h-6" style={{ color: themeColor2 }} />
                <h2>{EXERCISE_LABELS[exercise] || exercise}</h2>
                <Swords className="w-6 h-6" style={{ color: themeColor2 }} />
              </div>

              {/* Condition badge */}
              <div 
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-widest mt-1"
                style={{ background: `linear-gradient(to right, ${themeColor1}99, ${themeColor2}99)`, border: `1px solid ${themeColor1}50` }}
              >
                {selectedCondition && <selectedCondition.icon className="w-3 h-3" />}
                {selectedCondition?.label}
              </div>
            </div>

            {/* Fighters */}
            <div className="flex flex-col items-center w-full gap-5">
              {/* Challenger */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <img 
                    src={challenger.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + challenger.name} 
                    alt={challenger.name}
                    className="w-20 h-20 rounded-full border-4 object-cover"
                    style={{ borderColor: themeColor1, boxShadow: `0 0 20px ${themeColor1}80` }}
                  />
                  <div className="absolute -bottom-2 -right-2 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: themeColor1 }}>
                    Nvl {challenger.level || 1}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{challenger.name}</h4>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: themeColor1 }}>Retador</p>
                </div>
              </div>

              {/* VS */}
              <div className="relative flex items-center justify-center w-full">
                <div className="absolute w-full h-[1px] opacity-40" style={{ background: `linear-gradient(to right, transparent, ${themeColor1}, transparent)` }} />
                <div className="relative z-10 bg-black border-2 rounded-full w-10 h-10 flex items-center justify-center font-black italic text-base" style={{ borderColor: themeColor1, color: themeColor1 }}>
                  VS
                </div>
              </div>

              {/* Challenged */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <img 
                    src={challenged.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + challenged.name} 
                    alt={challenged.name}
                    className="w-20 h-20 rounded-full border-4 object-cover"
                    style={{ borderColor: themeColor2, boxShadow: `0 0 20px ${themeColor2}80` }}
                  />
                  <div className="absolute -bottom-2 -left-2 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: themeColor2 }}>
                    Nvl {challenged.level || 1}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{challenged.name}</h4>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: themeColor2 }}>Retado</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="w-full space-y-2 mb-2">
              <div className="bg-zinc-900/80 backdrop-blur-md rounded-2xl p-3 border border-zinc-800 text-xs">
                <div className="flex items-center gap-2 text-zinc-300 mb-1.5">
                  <Calendar className="w-4 h-4 shrink-0" style={{ color: themeColor1 }} />
                  <span className="font-medium">{scheduledTime ? new Date(scheduledTime).toLocaleString() : 'Fecha por confirmar'}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <MapPin className="w-4 h-4 shrink-0" style={{ color: themeColor2 }} />
                  <span className="font-medium">{location || 'Gimnasio por confirmar'}</span>
                </div>
              </div>
              <p className="text-zinc-600 text-[9px] tracking-widest uppercase font-bold">GymWeb App</p>
            </div>
          </div>
        </div>

        {/* ── Controls BELOW the card (not exported) ── */}

        {/* Condition selector */}
        <div className="mt-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-3">
          <p className="text-zinc-400 text-[9px] font-black uppercase tracking-widest mb-2 text-center">Condición del Desafío</p>
          <div className="grid grid-cols-3 gap-2">
            {CONDITIONS.map(c => (
              <button
                key={c.id}
                onClick={() => setCondition(c.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all text-center ${
                  condition === c.id 
                    ? 'text-white border-transparent' 
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500'
                }`}
                style={condition === c.id ? { background: `linear-gradient(135deg, ${themeColor1}cc, ${themeColor2}cc)`, borderColor: themeColor1 } : {}}
                title={c.desc}
              >
                <c.icon className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase leading-tight">{c.label}</span>
              </button>
            ))}
          </div>
          <p className="text-zinc-500 text-[9px] text-center mt-2">{selectedCondition?.desc}</p>
        </div>

        {/* Share + Download row */}
        <div className="mt-3 flex gap-2">
          {/* Social share buttons */}
          <button
            onClick={() => handleShare('whatsapp')}
            className="flex-1 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl flex items-center justify-center gap-1.5 font-bold text-xs transition-all hover:scale-105 active:scale-95"
            title="Compartir por WhatsApp"
          >
            <WhatsAppIcon />
          </button>
          <button
            onClick={() => handleShare('twitter')}
            className="flex-1 py-3 bg-black hover:bg-zinc-800 border border-zinc-700 text-white rounded-xl flex items-center justify-center gap-1.5 font-bold text-xs transition-all hover:scale-105 active:scale-95"
            title="Compartir en X (Twitter)"
          >
            <TwitterXIcon />
          </button>
          <button
            onClick={() => handleShare('facebook')}
            className="flex-1 py-3 bg-[#1877F2] hover:bg-[#166fe0] text-white rounded-xl flex items-center justify-center gap-1.5 font-bold text-xs transition-all hover:scale-105 active:scale-95"
            title="Compartir en Facebook"
          >
            <FacebookIcon />
          </button>
          <button 
            onClick={handleDownload}
            className="flex-1 py-3 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 text-xs shadow-lg transition-all hover:scale-105 active:scale-95 hover:opacity-90"
            style={{ background: `linear-gradient(to right, ${themeColor1}, ${themeColor2})` }}
            title="Descargar imagen"
          >
            <Download className="w-4 h-4" />
            PNG
          </button>
        </div>
      </motion.div>
    </div>
  );
}
