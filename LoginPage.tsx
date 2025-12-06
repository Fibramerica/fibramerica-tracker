import React, { useState } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../data';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Check against mock users
    const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
      // In a real app we would check password hash
      onLogin(user);
    } else {
      setError('Credenciales inválidas. Intente nuevamente.');
    }
  };

  const handleDemoLogin = (roleEmail: string) => {
    const user = MOCK_USERS.find(u => u.email === roleEmail);
    if (user) onLogin(user);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-fibra-blue/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-fibra-aqua/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            FIBRA<span className="text-fibra-aqua">MÉRICA</span>
          </h1>
          <p className="text-fibra-muted text-sm">Tracking & Logistics Portal</p>
        </div>

        <div className="glass-panel p-8 rounded-2xl shadow-2xl border border-fibra-border/50">
          <h2 className="text-xl font-semibold text-white mb-6 text-center">Acceso al Sistema</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-xs text-center">
                {error}
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-fibra-muted mb-1.5 uppercase tracking-wide">
                Email Corporativo
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-4 py-3 text-fibra-text focus:outline-none focus:border-fibra-blue focus:ring-1 focus:ring-fibra-blue transition-all"
                placeholder="nombre@empresa.com"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-fibra-muted mb-1.5 uppercase tracking-wide">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-4 py-3 text-fibra-text focus:outline-none focus:border-fibra-blue focus:ring-1 focus:ring-fibra-blue transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-fibra-blue hover:bg-blue-600 text-white font-medium py-3 rounded-lg shadow-lg shadow-blue-500/20 transition-all duration-200 transform hover:scale-[1.02]"
            >
              Ingresar al Portal
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-fibra-border/50">
             <p className="text-xs text-center text-fibra-muted mb-3">Accesos rápidos (Demo):</p>
             <div className="flex justify-center gap-2">
                <button onClick={() => handleDemoLogin('admin@fibramerica.com')} className="text-[10px] px-2 py-1 bg-fibra-border rounded hover:bg-fibra-blue/20 text-fibra-text">Admin</button>
                <button onClick={() => handleDemoLogin('operaciones@fibramerica.com')} className="text-[10px] px-2 py-1 bg-fibra-border rounded hover:bg-fibra-blue/20 text-fibra-text">Colaborador</button>
                <button onClick={() => handleDemoLogin('cliente@telecom.com')} className="text-[10px] px-2 py-1 bg-fibra-border rounded hover:bg-fibra-blue/20 text-fibra-text">Cliente</button>
             </div>
          </div>

          <div className="mt-6 pt-4 border-t border-fibra-border/50 text-center">
            <p className="text-xs text-fibra-muted leading-relaxed">
              Acceso exclusivo para clientes y colaboradores de Fibramérica.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;