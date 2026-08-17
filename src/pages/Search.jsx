import React from 'react';
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { Search as SearchIcon, MapPin, Star, ArrowRight } from 'lucide-react';

const mockResults = [
  { id: 1, name: 'Iron Forge Gym', type: 'Gimnasio', location: 'Barrio Sur', score: 4.2 },
  { id: 2, name: 'Valeria López', type: 'Nutricionista', location: 'Centro', score: 4.5 },
  { id: 3, name: 'CrossFit Tuc', type: 'Gimnasio', location: 'Yerba Buena', score: 4.8 },
  { id: 4, name: 'Martín Suárez', type: 'Entrenador', location: 'Tafí Viejo', score: 4.1 },
  { id: 5, name: 'Suples Norte', type: 'Tienda', location: 'Barrio Norte', score: 4.6 },
  { id: 6, name: 'Pilates Studio', type: 'Gimnasio', location: 'Yerba Buena', score: 4.9 },
];

export default function Search() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const q = queryParams.get('q') || '';

  return (
    <div className="min-h-screen bg-transparent pt-10 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-2">Directorio Global</h1>
          <p className="text-gray-400 uppercase tracking-widest text-xs font-bold">Encuentra cientos de profesionales fuera del Top 10</p>
        </header>

        <div className="bg-[#1a1a1a] border border-[#333] p-4 flex items-center gap-4 rounded-xl mb-10 shadow-xl focus-within:border-[#C85A17] transition-colors">
          <SearchIcon className="text-[#C85A17]" />
          <input 
            type="text" 
            defaultValue={q}
            placeholder="Buscar por nombre, especialidad o zona..."
            className="bg-transparent border-none text-white w-full focus:outline-none font-bold tracking-wider"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockResults.map((result) => (
            <motion.div 
              key={result.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0a0a0a] border border-[#222] hover:border-[#C85A17] hover:-translate-y-1 p-6 shadow-xl rounded-xl transition-all duration-300 group cursor-pointer flex flex-col shadow-neon-orange-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border-2 border-[#333] group-hover:border-[#C85A17] flex items-center justify-center font-black text-white transition-colors">
                  {result.name.charAt(0)}
                </div>
                <div className="flex items-center gap-1 bg-[#1a1a1a] px-2 py-1 rounded">
                  <Star size={12} className="text-[#C85A17]" fill="#C85A17" />
                  <span className="text-white text-xs font-bold">{result.score}</span>
                </div>
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-wider mb-1">{result.name}</h3>
              <p className="text-[#C85A17] text-xs font-bold uppercase tracking-widest mb-4">{result.type}</p>
              
              <Link 
                to={`/profile/${result.id}`}
                state={{ profile: result }}
                className="mt-auto flex items-center justify-between pt-4 border-t border-[#222]"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase">
                  <MapPin size={14} /> {result.location}
                </div>
                <ArrowRight size={16} className="text-gray-600 group-hover:text-white transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
