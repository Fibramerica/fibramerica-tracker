import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Timeline from '../components/Timeline';
import SmartAlerts from '../components/SmartAlerts'; // New Import
import { MOCK_ORDERS, MOCK_CATALOG, MOCK_USERS } from '../data'; // New Import
import { User } from '../types';
import { 
  ArrowRight, Clock, Box, PlusCircle, FileText, Users, 
  BarChart3, AlertTriangle, LayoutGrid, LayoutList, Calendar, PieChart
} from 'lucide-react';

interface DashboardPageProps {
  user: User | null;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user }) => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Filter orders based on role
  const allOrders = [...MOCK_ORDERS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const userOrders = user?.role === 'client' 
    ? allOrders.filter(o => o.userId === user.id) 
    : allOrders;

  const activeOrders = userOrders.filter(o => o.status === 'In Progress');
  const mostRecentOrder = activeOrders[0] || userOrders[0];
  const completedCount = userOrders.filter(o => o.status === 'Completed').length;
  const pendingActions = userOrders.filter(o => o.status === 'Pending').length;
  
  const handleCreateOrder = () => {
    navigate('/orders?action=new');
  };

  // Render Client View
  if (user?.role === 'client') {
    return (
      <div className="space-y-10 animate-fade-in pb-10">
        
        {/* Smart Summary Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-white tracking-tight">Hola, {user.name.split(' ')[0]}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-fibra-blue/20 text-fibra-blue border border-fibra-blue/30 uppercase tracking-wide">Cliente VIP</span>
            </div>
            <p className="text-fibra-muted text-sm max-w-lg">
              Tienes <span className="text-white font-medium">{activeOrders.length} pedidos en producción</span> actualmente. 
              El más reciente se encuentra en la etapa {mostRecentOrder?.currentStageId}/8.
            </p>
          </div>
          
          <div className="flex gap-4">
             <div 
               className="flex flex-col items-end px-4 py-2 bg-fibra-card border border-fibra-border rounded-lg shadow-sm cursor-pointer hover:border-fibra-blue transition-colors"
               onClick={() => navigate('/analytics')}
             >
                <span className="text-[10px] text-fibra-muted uppercase tracking-wider font-semibold flex items-center gap-1"><PieChart size={10}/> Consumo Mensual</span>
                <span className="text-2xl font-mono font-bold text-white">$12.5k</span>
             </div>
             <div className="flex flex-col items-end px-4 py-2 bg-fibra-card border border-fibra-border rounded-lg shadow-sm">
                <span className="text-[10px] text-fibra-muted uppercase tracking-wider font-semibold">Pedidos Activos</span>
                <span className="text-2xl font-mono font-bold text-fibra-aqua">{activeOrders.length}</span>
             </div>
          </div>
        </div>

        {/* SMART ALERTS SECTION (NEW) */}
        <SmartAlerts user={user} orders={userOrders} catalog={MOCK_CATALOG} type="client" />

        {/* Featured Order Card (Most Recent) */}
        {mostRecentOrder ? (
          <div className="glass-panel rounded-2xl p-1 border border-fibra-border/50 shadow-2xl shadow-black/40 relative overflow-hidden group">
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-fibra-blue/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="bg-[#0f1219]/80 backdrop-blur-md rounded-xl p-8 h-full">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative z-10 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-fibra-blue/10 flex items-center justify-center border border-fibra-blue/20 text-fibra-blue shadow-[0_0_15px_rgba(0,85,255,0.15)]">
                    <Box size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">{mostRecentOrder.orderNumber}</h3>
                    <div className="flex items-center gap-3 text-sm mt-1">
                      <span className="text-fibra-muted flex items-center gap-1">
                        <Calendar size={12} /> Entrega: <span className="text-white font-medium">{mostRecentOrder.estimatedDelivery}</span>
                      </span>
                      <span className="w-1 h-1 rounded-full bg-fibra-border" />
                      <span className="text-fibra-aqua font-medium">{mostRecentOrder.percentage}% completado</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => navigate(`/orders/${mostRecentOrder.id}`)}
                  className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 group/btn"
                >
                  Ver Detalles Completos <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="mb-2 relative z-10">
                <Timeline currentStageId={mostRecentOrder.currentStageId} />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-fibra-border rounded-xl bg-fibra-card/50">
            <p className="text-fibra-muted">No tiene pedidos activos en este momento.</p>
          </div>
        )}

        {/* Active Orders Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock size={18} className="text-fibra-aqua" />
              Otros Pedidos en Curso
            </h3>
            
            {/* View Toggles */}
            <div className="flex bg-fibra-card border border-fibra-border rounded-lg p-1 gap-1">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-fibra-border text-white' : 'text-fibra-muted hover:text-white'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-fibra-border text-white' : 'text-fibra-muted hover:text-white'}`}
              >
                <LayoutList size={16} />
              </button>
            </div>
          </div>

          {activeOrders.length > 0 ? (
            <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" : "flex flex-col gap-3"}>
              {activeOrders.map(order => (
                <div 
                  key={order.id} 
                  onClick={() => navigate(`/orders/${order.id}`)}
                  className={`
                    bg-fibra-card border border-fibra-border hover:border-fibra-blue/50 rounded-xl cursor-pointer transition-all duration-200 group
                    ${viewMode === 'grid' ? 'p-6 hover:-translate-y-1' : 'p-4 flex items-center justify-between hover:bg-fibra-border/20'}
                  `}
                >
                  {viewMode === 'grid' ? (
                    <>
                      <div className="flex justify-between items-start mb-4">
                        <div className="px-2 py-1 bg-fibra-border/50 rounded text-[10px] font-mono text-fibra-muted">
                          {order.date}
                        </div>
                        <div className={`w-2 h-2 rounded-full ${order.status === 'Completed' ? 'bg-green-500' : 'bg-fibra-aqua shadow-[0_0_8px_rgba(0,209,209,0.5)]'}`} />
                      </div>
                      
                      <h4 className="text-white font-medium text-lg mb-1 tracking-tight">{order.orderNumber}</h4>
                      <p className="text-xs text-fibra-muted mb-6">Entrega: {order.estimatedDelivery}</p>

                      <div className="flex justify-between items-end">
                        <span className="text-xs font-medium text-fibra-muted">Avance</span>
                        <span className="text-sm font-bold text-white">{order.percentage}%</span>
                      </div>
                      {/* Progress Bar */}
                      <div className="w-full h-1.5 bg-fibra-dark rounded-full overflow-hidden mt-2">
                        <div 
                          className="h-full bg-gradient-to-r from-fibra-blue to-fibra-aqua" 
                          style={{ width: `${order.percentage}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded bg-fibra-dark border border-fibra-border flex items-center justify-center text-fibra-muted font-bold">
                            {order.percentage}%
                         </div>
                         <div>
                            <h4 className="text-white font-medium text-sm">{order.orderNumber}</h4>
                            <div className="flex items-center gap-2 text-xs text-fibra-muted">
                               <span>{order.date}</span>
                               <span className="w-1 h-1 bg-fibra-border rounded-full"></span>
                               <span>Entrega: {order.estimatedDelivery}</span>
                            </div>
                         </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <span className="text-xs px-2 py-1 rounded border border-fibra-border text-fibra-muted bg-fibra-dark">
                            Etapa {order.currentStageId}/8
                         </span>
                         <ArrowRight size={14} className="text-fibra-muted group-hover:text-white transition-colors"/>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-fibra-muted text-sm italic">No hay otros pedidos en curso.</p>
          )}
        </div>
      </div>
    );
  }

  // Render Admin/Collaborator View
  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* ADMIN CHURN ALERTS (NEW) */}
      {user?.role === 'admin' && (
        <SmartAlerts user={user} orders={allOrders} type="admin" allUsers={MOCK_USERS} />
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Panel de Control</h2>
          <p className="text-fibra-muted mt-1">
            {user?.role === 'admin' ? 'Administración Global del Sistema' : 'Gestión Operativa y Seguimiento'}
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleCreateOrder}
            className="flex items-center gap-2 bg-fibra-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/20"
          >
            <PlusCircle size={16} /> Crear Pedido
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-fibra-card border border-fibra-border p-5 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-fibra-aqua/10 rounded-lg text-fibra-aqua"><Box size={20} /></div>
            <span className="text-fibra-muted text-sm font-medium">En Producción</span>
          </div>
          <div className="text-2xl font-bold text-white">{activeOrders.length}</div>
        </div>
        
        {user?.role === 'collaborator' && (
          <div className="bg-fibra-card border border-fibra-border p-5 rounded-xl border-l-4 border-l-amber-500">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500"><AlertTriangle size={20} /></div>
              <span className="text-fibra-muted text-sm font-medium">Por Procesar</span>
            </div>
            <div className="text-2xl font-bold text-white">{pendingActions}</div>
          </div>
        )}

        <div className="bg-fibra-card border border-fibra-border p-5 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-500/10 rounded-lg text-green-400"><FileText size={20} /></div>
            <span className="text-fibra-muted text-sm font-medium">Completados</span>
          </div>
          <div className="text-2xl font-bold text-white">{completedCount}</div>
        </div>

        {user?.role === 'admin' && (
           <div 
             className="bg-fibra-card border border-fibra-border p-5 rounded-xl cursor-pointer hover:border-fibra-blue transition-colors group"
             onClick={() => navigate('/users')}
           >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500/20 transition-colors"><Users size={20} /></div>
              <span className="text-fibra-muted text-sm font-medium">Usuarios</span>
            </div>
            <div className="text-sm text-fibra-blue font-medium mt-1 flex items-center gap-1">
              Gestionar <ArrowRight size={12}/>
            </div>
          </div>
        )}
      </div>

      {/* Recent Activity Table */}
      <div className="bg-fibra-card border border-fibra-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-fibra-border/50 flex justify-between items-center bg-fibra-dark/30">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <BarChart3 size={18} className="text-fibra-muted"/> Actividad Reciente
          </h3>
          <button onClick={() => navigate('/orders')} className="text-xs text-fibra-blue hover:text-white transition-colors">Ver todos</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-fibra-dark/50 text-fibra-muted uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-4">Pedido</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Etapa</th>
                <th className="px-6 py-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fibra-border/50">
              {allOrders.slice(0, 5).map(order => (
                <tr key={order.id} className="hover:bg-fibra-border/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{order.orderNumber}</td>
                  <td className="px-6 py-4 text-fibra-muted">
                    {/* Assuming we can map ID to name, simplified for mock */}
                    {order.userId === 'usr_1' ? 'TeleCom Sur S.A.' : order.userId === 'usr_2' ? 'Redes Globales' : 'Cliente'}
                  </td>
                  <td className="px-6 py-4">
                    {order.status === 'In Progress' ? (
                       <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">En Proceso</span>
                    ) : (
                       <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">Completado</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-fibra-text text-xs">
                     Etapa {order.currentStageId}/8
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => navigate(`/orders/${order.id}`)}
                      className="text-fibra-blue hover:text-white transition-colors font-medium text-xs border border-fibra-border hover:border-fibra-blue px-3 py-1 rounded"
                    >
                      Gestionar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;