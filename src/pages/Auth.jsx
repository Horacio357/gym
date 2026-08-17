import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Dumbbell, Apple, ShoppingBag, Shield } from 'lucide-react';
import { signIn, signUp } from '../services/auth';

const roles = [
  { id: 'client', name: 'Atleta / Cliente', icon: User },
  { id: 'trainer', name: 'Entrenador', icon: Dumbbell },
  { id: 'nutritionist', name: 'Nutricionista', icon: Apple },
  { id: 'business', name: 'Gimnasio / Tienda', icon: ShoppingBag },
  { id: 'admin', name: 'God Mode', icon: Shield },
];

export default function Auth() {
  const [selectedRole, setSelectedRole] = useState('client');
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, { 
          full_name: fullName, 
          role: selectedRole === 'client' ? 'athlete' : selectedRole 
        });
      }

      // Redirección por roles
      if (selectedRole === 'client') {
        navigate('/client-dashboard');
      } else if (selectedRole === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard', { state: { role: selectedRole } });
      }
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-[80vh] flex items-center justify-center p-6"
    >
      <div className="bg-[#111] border border-[#333] p-8 md:p-12 w-full max-w-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        
        {/* Decorator */}
        <div className="absolute top-0 left-0 w-full h-2 bg-[#C85A17]"></div>

        <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-2 text-center">
          {isLogin ? 'Acceso al Ecosistema' : 'Únete a la Red'}
        </h2>
        <p className="text-center text-gray-400 mb-8 uppercase tracking-widest text-xs">
          Selecciona tu perfil operativo
        </p>

        {/* Role Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {roles.map(role => {
            const Icon = role.icon;
            const isActive = selectedRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`flex flex-col items-center justify-center p-4 gap-2 border-2 transition-all duration-300 ${
                  isActive 
                  ? 'border-[#C85A17] bg-[#C85A17]/10 text-white' 
                  : 'border-[#333] bg-transparent text-gray-500 hover:border-[#555] hover:text-gray-300'
                }`}
              >
                <Icon size={28} className={isActive ? 'text-[#C85A17]' : ''} />
                <span className="text-[10px] uppercase font-bold text-center leading-tight tracking-widest">
                  {role.name}
                </span>
              </button>
            )
          })}
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 border border-red-500 bg-red-500/10 text-red-500 text-xs font-bold uppercase tracking-widest text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {!isLogin && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Nombre Completo</label>
              <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} className="w-full bg-[#1a1a1a] border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#C85A17] transition-colors" placeholder="Ej. Juan Pérez" />
            </div>
          )}
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-[#1a1a1a] border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#C85A17] transition-colors" placeholder="tu@email.com" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">Contraseña</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#1a1a1a] border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#C85A17] transition-colors" placeholder="••••••••" />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-[#C85A17] hover:bg-white hover:text-black text-white font-black uppercase tracking-widest py-4 mt-4 transition-colors disabled:opacity-50">
            {loading ? 'Procesando...' : (isLogin ? 'Ingresar' : 'Crear Cuenta')}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[#333] pt-6">
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-gray-400 hover:text-white uppercase tracking-widest transition-colors font-bold"
          >
            {isLogin ? '¿No tienes cuenta? Regístrate aquí' : '¿Ya eres miembro? Inicia sesión'}
          </button>
        </div>

      </div>
    </motion.div>
  );
}
