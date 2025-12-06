import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MOCK_ORDERS, MOCK_USERS } from '../data';
import { User, Order } from '../types';
import { Search, Filter, Inbox, ArrowUp, ArrowDown, Plus, Calendar, ChevronDown, ChevronRight } from 'lucide-react';
import Modal from '../components/Modal';

interface OrdersPageProps {
  user: User | null;
}

const OrdersPage: React.FC<OrdersPageProps> = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // State for expanded years (default all open)
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({});

  // Check for query param to open modal automatically
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('action') === 'new' && user?.role !== 'client') {
      setIsCreateModalOpen(true);
    }
  }, [location, user]);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Pedido creado exitosamente (Simulación)');
    setIsCreateModalOpen(false);
    navigate('/orders'); 
  };

  // 1. Filter based on role & search
  const allowedOrders = user?.role === 'client'
    ? MOCK_ORDERS.filter(o => o.userId === user.id)
    : MOCK_ORDERS;

  const filteredOrders = allowedOrders
    .filter(order => 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // 2. Group by Year
  const ordersByYear: Record<string, Order[]> = filteredOrders.reduce((acc, order) => {
    const year = new Date(order.date).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(order);
    return acc;
  }, {} as Record<string, Order[]>);

  // Sort years descending (newest first)
  const sortedYears = Object.keys(ordersByYear).sort((a, b) => Number(b) - Number(a));

  // Initialize expanded state once
  useEffect(() => {
    const initialExpanded: Record<string, boolean> = {};
    sortedYears.forEach(y => initialExpanded[y] = true);
    setExpandedYears(prev => Object.keys(prev).length === 0 ? initialExpanded : prev);
  }, [sortedYears.length]); // Only run if years change

  const toggleYear = (year: string) => {
    setExpandedYears(prev => ({ ...prev, [year]: !prev[year] }));
  };

  const clients = MOCK_USERS.filter(u => u.role === 'client');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {user?.role === 'client' ? 'Historial de Pedidos' : 'Gestión de Pedidos'}
          </h2>
          <p className="text-fibra-muted mt-1">
            {user?.role === 'client' ? 'Accede a toda la documentación y estado de tus compras.' : 'Listado global de operaciones'}
          </p>
        </div>
        
        <div className="flex gap-2 w-full sm:w-auto">
          {user?.role !== 'client' && (
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-fibra-blue hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/20"
            >
              <Plus size={16} /> <span className="hidden sm:inline">Nuevo Pedido</span>
            </button>
          )}

          <div className="relative flex-1 sm:w-64">
            <Search 
              className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200 ${searchQuery ? 'text-fibra-aqua' : 'text-fibra-muted'}`} 
              size={16} 
            />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar PO..." 
              className={`w-full bg-fibra-card border rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none transition-all duration-200 ${
                searchQuery 
                  ? 'border-fibra-aqua/50 ring-1 ring-fibra-aqua/20 shadow-[0_0_10px_rgba(0,209,209,0.1)]' 
                  : 'border-fibra-border focus:border-fibra-blue focus:ring-1 focus:ring-fibra-blue'
              }`}
            />
          </div>
        </div>
      </div>

      {sortedYears.length > 0 ? (
        <div className="space-y-6">
          {sortedYears.map(year => (
            <div key={year} className="animate-fade-in">
              <button 
                onClick={() => toggleYear(year)}
                className="flex items-center gap-2 text-fibra-muted hover:text-white mb-3 transition-colors group"
              >
                {expandedYears[year] ? <ChevronDown size={20} className="text-fibra-aqua"/> : <ChevronRight size={20}/>}
                <span className="text-lg font-bold tracking-tight">{year}</span>
                <span className="text-xs bg-fibra-border px-2 py-0.5 rounded-full">{ordersByYear[year].length} pedidos</span>
                <div className="h-[1px] flex-1 bg-fibra-border/50 group-hover:bg-fibra-border transition-colors ml-2"></div>
              </button>
              
              {expandedYears[year] && (
                <div className="bg-fibra-card border border-fibra-border rounded-xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-fibra-dark text-fibra-muted uppercase text-xs font-semibold tracking-wider">
                        <tr>
                          <th className="px-6 py-4">Nº Pedido</th>
                          <th className="px-6 py-4">Fecha</th>
                          <th className="px-6 py-4">Estado</th>
                          <th className="px-6 py-4">Total</th>
                          <th className="px-6 py-4">Avance</th>
                          <th className="px-6 py-4 text-right"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-fibra-border/50">
                        {ordersByYear[year].map(order => (
                          <tr 
                            key={order.id} 
                            onClick={() => navigate(`/orders/${order.id}`)}
                            className="hover:bg-fibra-blue/5 hover:border-l-2 hover:border-l-fibra-blue border-l-2 border-l-transparent transition-all duration-200 cursor-pointer group"
                          >
                            <td className="px-6 py-4 font-medium text-white group-hover:text-fibra-aqua transition-colors">
                              {order.orderNumber}
                            </td>
                            <td className="px-6 py-4 text-fibra-muted">{order.date}</td>
                            <td className="px-6 py-4">
                              {order.status === 'In Progress' && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                  En Proceso
                                </span>
                              )}
                              {order.status === 'Completed' && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                  Entregado
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-white font-mono">
                              ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex-1 h-1.5 bg-fibra-dark rounded-full overflow-hidden w-24">
                                  <div 
                                    className={`h-full rounded-full ${order.status === 'Completed' ? 'bg-green-500' : 'bg-fibra-aqua'}`}
                                    style={{ width: `${order.percentage}%` }}
                                  />
                                </div>
                                <span className="text-xs text-fibra-muted">{order.percentage}%</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-fibra-muted hover:text-white font-medium text-xs border border-fibra-border hover:border-fibra-muted rounded px-3 py-1 transition-all">
                                Ver Detalle
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center animate-fade-in">
          <div className="w-16 h-16 bg-fibra-dark rounded-full flex items-center justify-center mb-4 border border-fibra-border">
            <Inbox size={24} className="text-fibra-muted" />
          </div>
          <h3 className="text-lg font-medium text-white mb-1">No se encontraron pedidos</h3>
          <p className="text-fibra-muted text-sm max-w-xs mx-auto mb-6">
            No hay coincidencias para "<span className="text-fibra-aqua">{searchQuery}</span>".
          </p>
          <button 
            onClick={() => setSearchQuery('')}
            className="text-sm font-medium text-fibra-blue hover:text-white transition-colors border border-fibra-blue/20 hover:border-fibra-blue hover:bg-fibra-blue/10 px-4 py-2 rounded-lg"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Simplified Modal for Create Order */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Crear Nuevo Pedido">
        <form onSubmit={handleCreateOrder} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-fibra-muted mb-1.5">Número de Pedido (PO)</label>
            <input 
              type="text" 
              required
              className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-fibra-blue transition-colors"
              placeholder="FB-202X-XXXX"
            />
          </div>
          <div className="flex gap-3 pt-4 border-t border-fibra-border/50 mt-6">
            <button 
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="flex-1 px-4 py-2 border border-fibra-border rounded-lg text-fibra-muted hover:text-white hover:bg-fibra-border/50 transition-colors text-sm font-medium"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2 bg-fibra-blue hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium shadow-lg shadow-blue-500/20"
            >
              Generar Orden
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default OrdersPage;