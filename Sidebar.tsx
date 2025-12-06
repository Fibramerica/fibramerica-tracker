import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, LogOut, User as UserIcon, Users, Settings, BarChart2 } from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-1 ${
      isActive 
        ? 'bg-gradient-to-r from-fibra-blue/20 to-transparent text-fibra-aqua border-l-2 border-fibra-aqua' 
        : 'text-fibra-muted hover:text-fibra-text hover:bg-fibra-border/30'
    }`;

  const getRoleLabel = () => {
    if (user?.role === 'admin') return 'ADMINISTRADOR';
    if (user?.role === 'collaborator') return 'COLABORADOR';
    return 'CLIENTE';
  };

  return (
    <div className="w-64 h-screen fixed left-0 top-0 bg-fibra-dark border-r border-fibra-border flex flex-col z-50">
      {/* Brand */}
      <div className="p-6 border-b border-fibra-border/50">
        <h1 className="text-xl font-bold tracking-tight text-white">
          FIBRA<span className="text-fibra-aqua">MÉRICA</span>
        </h1>
        <p className="text-xs text-fibra-muted mt-1 uppercase tracking-wider">Tracking Portal</p>
      </div>

      {/* User Info Badge */}
      <div className="px-4 mt-4">
        <div className="bg-fibra-card border border-fibra-border rounded-lg p-3">
          <div className="text-xs font-bold text-fibra-blue mb-1">{getRoleLabel()}</div>
          <div className="text-sm text-white truncate">{user?.name}</div>
          <div className="text-xs text-fibra-muted truncate">{user?.company}</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 mt-2">
        <NavLink to="/dashboard" className={navItemClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>
        
        <NavLink to="/orders" className={navItemClass}>
          <Package size={18} />
          {user?.role === 'client' ? 'Mis Pedidos' : 'Gestión de Pedidos'}
        </NavLink>

        {user?.role === 'client' && (
          <NavLink to="/analytics" className={navItemClass}>
            <BarChart2 size={18} />
            Productos y Precios
          </NavLink>
        )}

        {user?.role === 'admin' && (
          <NavLink to="/users" className={navItemClass}>
            <Users size={18} />
            Usuarios
          </NavLink>
        )}

        {(user?.role === 'admin') && (
          <div className="px-4 py-3 text-fibra-muted flex items-center gap-3 opacity-50 cursor-not-allowed">
            <Settings size={18} />
            Configuración
          </div>
        )}

        {user?.role === 'client' && (
          <div className="px-4 py-3 text-fibra-muted flex items-center gap-3 opacity-50 cursor-not-allowed">
            <UserIcon size={18} />
            Mi Perfil
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-fibra-border/50">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={18} />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;