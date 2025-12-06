import React from 'react';
import { User } from '../types';
import { MOCK_CATALOG } from '../data';
import { TrendingUp, TrendingDown, Minus, ShoppingCart, Search, ArrowRight } from 'lucide-react';

interface ProductAnalyticsPageProps {
  user: User | null;
}

const ProductAnalyticsPage: React.FC<ProductAnalyticsPageProps> = ({ user }) => {
  if (user?.role !== 'client') return null;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white">Productos y Precios Históricos</h2>
          <p className="text-fibra-muted mt-1">Analiza tus compras pasadas y detecta oportunidades de ahorro.</p>
        </div>
      </div>

      <div className="bg-fibra-card border border-fibra-border rounded-xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-fibra-border/50 flex items-center justify-between gap-4 bg-fibra-dark/30">
           <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-fibra-muted" size={16}/>
              <input 
                 type="text" 
                 placeholder="Buscar en tu historial..." 
                 className="w-full bg-fibra-dark border border-fibra-border rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-fibra-blue transition-colors"
              />
           </div>
           <span className="text-xs text-fibra-muted">Mostrando {MOCK_CATALOG.length} productos comprados</span>
        </div>

        <table className="w-full text-left text-sm">
          <thead className="bg-fibra-dark/50 text-fibra-muted uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Producto / Categoría</th>
              <th className="px-6 py-4">Última Compra</th>
              <th className="px-6 py-4 text-right">Último Precio</th>
              <th className="px-6 py-4 text-right">Variación</th>
              <th className="px-6 py-4 text-center">Frecuencia</th>
              <th className="px-6 py-4 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-fibra-border/50">
            {MOCK_CATALOG.map((item) => {
              const priceDiff = item.lastPrice - item.previousPrice;
              const percentDiff = ((priceDiff / item.previousPrice) * 100).toFixed(1);
              const isCheaper = priceDiff < 0;
              const isMoreExpensive = priceDiff > 0;

              return (
                <tr key={item.id} className="hover:bg-fibra-border/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{item.name}</div>
                    <div className="inline-block px-2 py-0.5 mt-1 rounded bg-fibra-border text-[10px] text-fibra-muted uppercase tracking-wide">
                        {item.category}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-fibra-muted">
                    {item.lastPurchased}
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-white">
                    ${item.lastPrice.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={`flex items-center justify-end gap-1 font-medium text-xs ${isCheaper ? 'text-green-400' : isMoreExpensive ? 'text-red-400' : 'text-fibra-muted'}`}>
                       {isCheaper && <TrendingDown size={14}/>}
                       {isMoreExpensive && <TrendingUp size={14}/>}
                       {!isCheaper && !isMoreExpensive && <Minus size={14}/>}
                       {percentDiff}%
                    </div>
                    {isCheaper && <span className="text-[10px] text-green-400/70 block">Buen momento para comprar</span>}
                  </td>
                  <td className="px-6 py-4 text-center text-fibra-muted">
                    {item.purchaseCount} veces
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="bg-fibra-blue hover:bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2 ml-auto opacity-90 group-hover:opacity-100">
                       <ShoppingCart size={14}/> Reponer
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Insight Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-[#1A1F2E] p-6 rounded-xl border border-fibra-border">
            <h3 className="text-white font-semibold mb-4">Categorías más consumidas</h3>
            <div className="space-y-4">
               {/* Mock Bars */}
               <div>
                  <div className="flex justify-between text-xs text-fibra-muted mb-1">
                     <span>Conectividad (Cajas, Patchcords)</span>
                     <span>45%</span>
                  </div>
                  <div className="w-full h-2 bg-fibra-dark rounded-full overflow-hidden">
                     <div className="h-full bg-fibra-aqua w-[45%]"></div>
                  </div>
               </div>
               <div>
                  <div className="flex justify-between text-xs text-fibra-muted mb-1">
                     <span>Cables Fibra Óptica</span>
                     <span>30%</span>
                  </div>
                  <div className="w-full h-2 bg-fibra-dark rounded-full overflow-hidden">
                     <div className="h-full bg-fibra-blue w-[30%]"></div>
                  </div>
               </div>
               <div>
                  <div className="flex justify-between text-xs text-fibra-muted mb-1">
                     <span>Equipos (Splitters, OLTs)</span>
                     <span>25%</span>
                  </div>
                  <div className="w-full h-2 bg-fibra-dark rounded-full overflow-hidden">
                     <div className="h-full bg-purple-500 w-[25%]"></div>
                  </div>
               </div>
            </div>
         </div>

         <div className="bg-[#1A1F2E] p-6 rounded-xl border border-fibra-border relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <ShoppingCart size={100} className="text-fibra-aqua"/>
             </div>
             <h3 className="text-white font-semibold mb-2">¿Necesitas algo específico?</h3>
             <p className="text-sm text-fibra-muted mb-6 max-w-[80%]">
                Nuestro catálogo completo de más de 500 productos está disponible para consulta inmediata.
             </p>
             <button className="border border-fibra-border hover:border-fibra-text text-fibra-text hover:text-white px-4 py-2 rounded-lg text-sm transition-colors">
                Ver Catálogo Completo
             </button>
         </div>
      </div>
    </div>
  );
};

export default ProductAnalyticsPage;