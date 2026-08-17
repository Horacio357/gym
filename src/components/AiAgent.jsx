import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

const MOCK_RESPONSES = {
  powerlifting: "Para Powerlifting, te recomiendo encarecidamente contactar a Carlos 'Toro' Albornoz. Está rankeado #4 y su dominio en Fuerza es del 100%. Otro excelente candidato es Marcos 'La Bestia' Ruiz, el #1 del ranking general.",
  artistica: "Si buscas Gimnasia Artística o calistenia, Gastón Silva (Rank #9) es especialista profesional en esas áreas y tiene un dominio del 100% en ejercicios funcionales y de peso corporal.",
  default: "¡Hola! Soy TucuBot, la IA de Tucumán Connect. Puedo analizar todo el ranking y recomendarte al profesional perfecto para tus objetivos. ¿Buscas hipertrofia, powerlifting, descender de peso, o un gimnasio con buen equipamiento?"
};

export default function AiAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: MOCK_RESPONSES.default, sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    
    const query = input.toLowerCase();
    setInput('');

    // Simulate AI thinking delay
    setTimeout(() => {
      let botText = MOCK_RESPONSES.default;
      if (query.includes('powerlifting') || query.includes('fuerza')) {
        botText = MOCK_RESPONSES.powerlifting;
      } else if (query.includes('artistica') || query.includes('calistenia') || query.includes('gimnasia')) {
        botText = MOCK_RESPONSES.artistica;
      } else {
        botText = "Interesante. Basado en los datos de nuestra Torre de Ranking, te sugiero explorar el Top 3 de Entrenadores. ¡Tienen las mejores calificaciones en ambiente y atención! ¿Hay algo más específico que estés buscando?";
      }

      setMessages(prev => [...prev, { id: Date.now(), text: botText, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute bottom-16 right-0 w-[350px] sm:w-[400px] h-[500px] bg-[#121212] border border-[#333] shadow-[0_20px_50px_rgba(200,90,23,0.2)] rounded-t-xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#1a1a1a] border-b border-[#333] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C85A17]/20 border border-[#C85A17] flex items-center justify-center">
                  <Bot className="text-[#C85A17]" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold tracking-widest uppercase text-sm">TucuBot AI</h3>
                  <p className="text-[#C85A17] text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#C85A17] animate-pulse"></span>
                    En línea
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-hide bg-concrete-dark">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex items-end gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-[#333]' : 'bg-[#C85A17]/20 border border-[#C85A17]'}`}>
                    {msg.sender === 'user' ? <User size={14} className="text-white" /> : <Bot size={14} className="text-[#C85A17]" />}
                  </div>
                  <div className={`max-w-[80%] p-3 text-sm ${msg.sender === 'user' ? 'bg-[#333] text-white rounded-t-xl rounded-l-xl' : 'bg-[#1a1a1a] border border-[#333] text-gray-200 rounded-t-xl rounded-r-xl'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-[#1a1a1a] border-t border-[#333]">
              <form onSubmit={handleSend} className="flex items-center gap-2 relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregúntale a la IA..."
                  className="w-full bg-[#121212] border border-[#333] text-white text-sm rounded-full py-3 pl-4 pr-12 focus:outline-none focus:border-[#C85A17] transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-2 w-8 h-8 flex items-center justify-center bg-[#C85A17] text-white rounded-full hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:hover:bg-[#C85A17] disabled:hover:text-white"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-[#C85A17] text-white flex items-center justify-center shadow-[0_0_30px_rgba(200,90,23,0.5)] border-2 border-white/10 relative"
      >
        <Bot size={28} />
        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-[#121212] rounded-full"></span>
        )}
      </motion.button>
    </div>
  );
}
