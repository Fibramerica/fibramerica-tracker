import React, { useState } from 'react';
import { MOCK_USERS } from '../data';
import { User, Role } from '../types';
import { MoreHorizontal, Shield, User as UserIcon, Building2, Plus, Check, X } from 'lucide-react';
import Modal from '../components/Modal';

interface UsersPageProps {
  user: User | null;
}

const UsersPage: React.FC<UsersPageProps> = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'client' as Role, company: '' });

  // Security check
  if (user?.role !== 'admin') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to save user would go here
    setIsModalOpen(false);
    setNewUser({ name: '', email: '', role: 'client', company: '' });
    alert('Usuario creado exitosamente (Simulación)');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Gestión de Usuarios</h2>
          <p className="text-fibra-muted mt-1">Administración de clientes y colaboradores</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-fibra-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus size={16} /> Nuevo Usuario
        </button>
      </div>

      <div className="bg-fibra-card border border-fibra-border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-fibra-dark text-fibra-muted uppercase text-xs font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-4">Usuario</th>
                <th className="px-6 py-4">Rol</th>
                <th className="px-6 py-4">Empresa</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fibra-border/50">
              {MOCK_USERS.map((u) => (
                <tr key={u.id} className="hover:bg-fibra-border/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-fibra-dark border border-fibra-border flex items-center justify-center text-fibra-muted shrink-0">
                        {u.role === 'admin' ? <Shield size={16} /> : <UserIcon size={16} />}
                      </div>
                      <div>
                        <div className="font-medium text-white">{u.name}</div>
                        <div className="text-xs text-fibra-muted">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {u.role === 'admin' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">Administrador</span>}
                    {u.role === 'collaborator' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">Colaborador</span>}
                    {u.role === 'client' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">Cliente</span>}
                  </td>
                  <td className="px-6 py-4 text-fibra-muted">
                    <div className="flex items-center gap-2">
                      <Building2 size={14} className="opacity-50"/> 
                      <span className="truncate max-w-[150px]">{u.company}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-xs text-fibra-muted">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Activo
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-fibra-muted hover:text-white p-2 hover:bg-fibra-border rounded transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Crear Nuevo Usuario">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-fibra-muted mb-1.5">Nombre Completo</label>
            <input 
              type="text" 
              required
              className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-fibra-blue transition-colors"
              placeholder="Ej. Juan Pérez"
              value={newUser.name}
              onChange={e => setNewUser({...newUser, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-fibra-muted mb-1.5">Email Corporativo</label>
            <input 
              type="email" 
              required
              className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-fibra-blue transition-colors"
              placeholder="juan@empresa.com"
              value={newUser.email}
              onChange={e => setNewUser({...newUser, email: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-fibra-muted mb-1.5">Rol del Sistema</label>
              <select 
                className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-fibra-blue transition-colors"
                value={newUser.role}
                onChange={e => setNewUser({...newUser, role: e.target.value as Role})}
              >
                <option value="client">Cliente</option>
                <option value="collaborator">Colaborador</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-fibra-muted mb-1.5">Empresa</label>
              <input 
                type="text" 
                required
                className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-fibra-blue transition-colors"
                placeholder="Nombre S.A."
                value={newUser.company}
                onChange={e => setNewUser({...newUser, company: e.target.value})}
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-fibra-border/50 mt-6">
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-4 py-2 border border-fibra-border rounded-lg text-fibra-muted hover:text-white hover:bg-fibra-border/50 transition-colors text-sm font-medium"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2 bg-fibra-blue hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium shadow-lg shadow-blue-500/20"
            >
              Crear Usuario
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UsersPage;