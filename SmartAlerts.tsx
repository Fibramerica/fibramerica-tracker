import React from 'react';
import { User, Order, ProductCatalogItem } from '../types';
import { AlertTriangle, Zap, TrendingDown, RefreshCw, ShoppingCart } from 'lucide-react';

interface SmartAlertsProps {
  user: User;
  orders: Order[];
  catalog?: ProductCatalogItem[];
  type: 'client' | 'admin';
  allUsers?: User[];
}

const SmartAlerts: React.FC<SmartAlertsProps> = ({ user, orders, catalog, type, allUsers }) => {
  
  // ------------------- ADMIN LOGIC -------------------
  if (type === 'admin' && allUsers) {
    // Detect Churn Risk (No orders > 4 months)
    const churnRiskUsers = allUsers.filter(u => {
      if (u.role !== 'client') return false;
      if (!u.lastPurchaseDate) return true;
      const lastDate = new Date(u.lastPurchaseDate);
      const diffTime = Math.abs(new Date().getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 120; // 4 months
    });

    if (churnRiskUsers.length === 0) return null;

    return (
      <div className="bg-[#1A1F2E] border-l-4 border-l-red-500 border-y border-r border-fibra-border p-4 rounded-r-xl mb-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
            <TrendingDown size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-1">Riesgo de Abandono Detectado</h3>
            <p className="text-fibra-muted text-sm mb-3">
              Hay {churnRiskUsers.length} clientes clave que no han realizado pedidos en los últimos 4 meses.
            </p>
            <div className="space-y-2">
              {churnRiskUsers.map(riskUser => (
                <div key={riskUser.id} className="flex justify-between items-center bg-[#0B0F19] p-2 rounded border border-fibra-border/50">
                  <span className="text-sm text-fibra-text">{riskUser.company}</span>
                  <span className="text-xs text-red-400 font-medium">Inactivo +120 días</span>
                </div>
              ))}
            </div>
            <button className="mt-3 text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-1.5 rounded transition-colors w-full">
              Contactar Clientes
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ------------------- CLIENT LOGIC -------------------
  
  // 1. Restock Alert Logic
  const checkForRestock = () => {
    // Find products purchased frequently but not recently
    if (!catalog) return null;
    const restockItem = catalog.find(item => {
        const lastPurchased = new Date(item.lastPurchased);
        const diffDays = Math.ceil(Math.abs(new Date().getTime() - lastPurchased.getTime()) / (1000 * 60 * 60 * 24));
        return diffDays > 90 && item.purchaseCount > 2;
    });

    if (restockItem) {
        return (
            <div className="bg-gradient-to-r from-[#1A1F2E] to-[#1A1F2E] border border-l-4 border-l-amber-500 border-fibra-border p-4 rounded-lg shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                <div className="flex gap-4 relative z-10">
                    <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500 h-fit">
                        <RefreshCw size={22} />
                    </div>
                    <div>
                        <h4 className="text-white font-medium text-sm mb-1">Alerta de Reposición Inteligente</h4>
                        <p className="text-xs text-fibra-muted mb-3 leading-relaxed">
                            Notamos que hace 3 meses no repones <span className="text-white font-medium">{restockItem.name}</span>. 
                            Según tu consumo histórico, tu stock podría estar bajo.
                        </p>
                        <button className="bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold px-3 py-1.5 rounded flex items-center gap-2 transition-colors">
                            <ShoppingCart size={12}/> Reponer Ahora
                        </button>
                    </div>
                </div>
            </div>
        );
    }
    return null;
  };

  // 2. Opportunity / Savings Logic
  const checkOpportunity = () => {
    // Fake logic: Opportunity to consolidate
    return (
        <div className="bg-gradient-to-r from-[#1A1F2E] to-[#1A1F2E] border border-l-4 border-l-fibra-aqua border-fibra-border p-4 rounded-lg shadow-lg relative overflow-hidden mt-4">
             <div className="absolute top-0 right-0 w-32 h-32 bg-fibra-aqua/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
             <div className="flex gap-4 relative z-10">
                <div className="p-2 bg-fibra-aqua/10 rounded-lg text-fibra-aqua h-fit">
                    <Zap size={22} />
                </div>
                <div>
                    <h4 className="text-white font-medium text-sm mb-1">Oportunidad de Ahorro</h4>
                    <p className="text-xs text-fibra-muted mb-3 leading-relaxed">
                        El precio del <span className="text-white font-medium">Cable ADSS 24h</span> ha bajado un 2.4% comparado con tu última compra.
                    </p>
                    <button className="bg-fibra-aqua/10 hover:bg-fibra-aqua/20 text-fibra-aqua border border-fibra-aqua/30 text-xs font-medium px-3 py-1.5 rounded transition-colors">
                        Ver Análisis de Precio
                    </button>
                </div>
            </div>
        </div>
    );
  };

  return (
    <div className="mb-8">
      {checkForRestock()}
      {checkOpportunity()}
    </div>
  );
};

export default SmartAlerts;