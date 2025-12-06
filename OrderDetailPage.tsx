import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_ORDERS, STAGES } from '../data';
import { User, Document } from '../types';
import Timeline from '../components/Timeline';
import Modal from '../components/Modal';
import { 
  ArrowLeft, Calendar, Package, AlertCircle, Edit, Upload, 
  MessageSquare, FileText, Download, FolderOpen, Video, Image, FileCheck, 
  ShieldCheck, RefreshCw, ShoppingCart, Send, ExternalLink, Shield, Info, 
  Image as ImageIcon, Archive, Clock, Search
} from 'lucide-react';

interface OrderDetailPageProps {
  user: User | null;
}

const OrderDetailPage: React.FC<OrderDetailPageProps> = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = MOCK_ORDERS.find(o => o.id === id);

  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-fibra-muted">
        <AlertCircle size={48} className="mb-4 text-red-400" />
        <p>Pedido no encontrado</p>
        <button onClick={() => navigate('/orders')} className="mt-4 text-fibra-blue hover:underline">
          Volver al listado
        </button>
      </div>
    );
  }

  // Security check
  if (user?.role === 'client' && order.userId !== user.id) return null;
  const isInternal = user?.role === 'admin' || user?.role === 'collaborator';
  const isAdmin = user?.role === 'admin';

  const handleRepeatOrder = () => {
    alert('Se ha creado un borrador con los mismos productos en su carrito.');
    navigate('/orders?action=draft');
  };

  const handleDownloadAll = () => {
    alert('Generando archivo ZIP con todos los documentos del pedido... La descarga comenzará en breve.');
  };

  // Helper to get icon by file type
  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText size={18} />;
      case 'jpg': case 'png': return <Image size={18} />;
      case 'mp4': return <Video size={18} />;
      case 'zip': return <Archive size={18} />;
      default: return <FileText size={18} />;
    }
  };

  // Split documents
  const commercialDocs = order.documents?.filter(d => d.category === 'commercial') || [];
  const technicalDocs = order.documents?.filter(d => d.category === 'technical') || [];
  const qaDocs = order.documents?.filter(d => d.category === 'qa') || [];
  const otherDocs = order.documents?.filter(d => d.category === 'other') || [];

  const productsWithDatasheets = order.products.filter(p => p.datasheetUrl);

  const renderDocItem = (doc: Document) => (
    <div key={doc.id} className="flex items-center justify-between p-3 bg-fibra-dark rounded-lg border border-fibra-border/50 hover:border-fibra-blue/50 hover:bg-fibra-blue/5 transition-all group cursor-pointer">
       <div className="flex items-center gap-3 overflow-hidden">
          <div className={`p-2 rounded ${
             doc.category === 'commercial' ? 'bg-blue-500/10 text-blue-400' :
             doc.category === 'qa' ? 'bg-amber-500/10 text-amber-400' :
             'bg-fibra-aqua/10 text-fibra-aqua'
          }`}>
             {getFileIcon(doc.fileType)}
          </div>
          <div className="flex flex-col min-w-0">
             <span className="text-sm text-white font-medium truncate">{doc.name}</span>
             <span className="text-[10px] text-fibra-muted flex items-center gap-2">
                {doc.size} • {doc.dateAdded}
                {isInternal && <span className="opacity-70">• Subido por: {doc.uploadedBy || 'Admin'}</span>}
             </span>
          </div>
       </div>
       <div className="flex items-center gap-2">
          <button className="p-1.5 text-fibra-muted hover:text-white transition-colors" title="Descargar">
             <Download size={16} />
          </button>
          {isAdmin && (
             <button className="p-1.5 text-fibra-muted hover:text-red-400 transition-colors" title="Eliminar (Solo Admin)">
                <Shield size={14} />
             </button>
          )}
       </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Navigation & Header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate('/orders')} 
          className="flex items-center gap-2 text-sm text-fibra-muted hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Volver a Pedidos
        </button>

        <div className="flex gap-2">
            <button 
                onClick={handleRepeatOrder}
                className="flex items-center gap-2 text-xs font-bold text-white bg-fibra-blue hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors shadow-lg shadow-blue-500/20"
            >
                <RefreshCw size={14} /> Repetir Pedido
            </button>
        </div>
      </div>

      {/* Main Order Header */}
      <div className="bg-fibra-card border border-fibra-border rounded-xl p-6 shadow-lg relative overflow-hidden">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <h1 className="text-3xl font-bold text-white tracking-tight">{order.orderNumber}</h1>
                 {order.status === 'In Progress' ? (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wide font-bold">En Producción</span>
                 ) : (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 uppercase tracking-wide font-bold">Completado</span>
                 )}
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm mt-3">
                 <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-fibra-dark border border-fibra-border">
                    <Calendar size={14} className="text-fibra-muted"/>
                    <span className="text-fibra-muted text-xs">Fecha:</span>
                    <span className="text-white font-medium">{order.date}</span>
                 </div>
                 <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-fibra-dark border border-fibra-border">
                    <span className="text-fibra-muted text-xs">Total:</span>
                    <span className="text-fibra-aqua font-mono font-bold">${order.total.toLocaleString()}</span>
                 </div>
              </div>
            </div>

            {/* Progress Circle */}
            <div className="hidden md:flex items-center gap-4">
               <div className="text-right">
                  <span className="block text-xs text-fibra-muted uppercase tracking-wider">Avance General</span>
                  <span className="block text-2xl font-bold text-white">{order.percentage}%</span>
               </div>
               <div className="w-16 h-16 rounded-full border-4 border-fibra-border relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-fibra-aqua border-t-transparent animate-spin-slow" style={{ transform: `rotate(${order.percentage * 3.6}deg)` }}></div>
                  <span className="text-xs font-bold text-fibra-aqua">{order.percentage}%</span>
               </div>
            </div>
         </div>
      </div>

      {/* Timeline */}
      <div className="glass-panel p-6 rounded-xl border border-fibra-border overflow-hidden">
        <h3 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-2">Seguimiento Operativo</h3>
        <Timeline currentStageId={order.currentStageId} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Documentation Module & Products */}
        <div className="lg:col-span-2 space-y-8">
           
          {/* ========================================================== */}
          {/* ============== DOCUMENTATION MODULE START ================ */}
          {/* ========================================================== */}
          <div className="bg-fibra-card border border-fibra-border rounded-xl overflow-hidden shadow-2xl" id="documentation-module">
            
            {/* Header */}
            <div className="bg-[#0f1219] p-6 border-b border-fibra-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                     <FolderOpen className="text-fibra-aqua" size={20}/> Documentación del Pedido
                  </h3>
                  <p className="text-xs text-fibra-muted mt-1">Acceso centralizado a todos los archivos y certificados.</p>
               </div>
               <button 
                  onClick={handleDownloadAll}
                  className="bg-fibra-blue hover:bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/10"
               >
                  <Archive size={16} /> Descargar Todo (.ZIP)
               </button>
            </div>

            <div className="p-6 space-y-8">
               
               {/* SECTION 1: Commercial */}
               <div className="animate-fade-in">
                  <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-fibra-border/50 pb-2">
                     <FileCheck size={14}/> Documentos Comerciales y Logísticos
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                     {commercialDocs.length > 0 ? commercialDocs.map(renderDocItem) : (
                        <div className="col-span-2 text-center py-4 text-xs text-fibra-muted italic border border-dashed border-fibra-border rounded-lg">
                           Documentación comercial pendiente de carga.
                        </div>
                     )}
                  </div>
               </div>

               {/* SECTION 2: Technical */}
               <div className="animate-fade-in delay-75">
                  <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-fibra-border/50 pb-2">
                     <ShieldCheck size={14}/> Documentación Técnica
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                     {/* Auto-generated Datasheets */}
                     {productsWithDatasheets.map((prod, idx) => (
                        <div key={`ds-${idx}`} className="flex items-center justify-between p-3 bg-fibra-dark rounded-lg border border-fibra-border/50 hover:border-fibra-aqua/50 hover:bg-fibra-aqua/5 transition-all group cursor-pointer">
                           <div className="flex items-center gap-3 overflow-hidden">
                              <div className="p-2 rounded bg-fibra-aqua/10 text-fibra-aqua">
                                 <FileText size={18} />
                              </div>
                              <div className="flex flex-col min-w-0">
                                 <span className="text-sm text-white font-medium truncate">{prod.name}</span>
                                 <span className="text-[10px] text-fibra-muted">Ficha Técnica Oficial (PDF)</span>
                              </div>
                           </div>
                           <Download size={16} className="text-fibra-muted hover:text-white transition-colors" />
                        </div>
                     ))}
                     
                     {/* Manually Uploaded Technical Docs */}
                     {technicalDocs.map(renderDocItem)}

                     {productsWithDatasheets.length === 0 && technicalDocs.length === 0 && (
                        <div className="col-span-2 text-center py-4 text-xs text-fibra-muted italic border border-dashed border-fibra-border rounded-lg">
                           No hay documentos técnicos disponibles.
                        </div>
                     )}
                  </div>
               </div>

               {/* SECTION 3: QA & Evidence */}
               <div className="animate-fade-in delay-100">
                  <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-fibra-border/50 pb-2">
                     <ImageIcon size={14}/> Evidencias y QA
                  </h4>
                  <div className="space-y-3">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {qaDocs.map(renderDocItem)}
                     </div>
                     
                     {/* Google Drive Link Embedded here as part of Evidence */}
                     {order.googleDriveLink && (
                        <div className="bg-gradient-to-r from-blue-900/20 to-fibra-dark border border-blue-500/30 rounded-lg p-4 flex items-center justify-between">
                           <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                                 <ExternalLink size={20} />
                              </div>
                              <div>
                                 <h5 className="text-sm font-bold text-white">Repositorio de Fotos en Nube</h5>
                                 <p className="text-xs text-fibra-muted">Acceso externo a carpeta de evidencia fotográfica de alta resolución.</p>
                              </div>
                           </div>
                           <a 
                              href={order.googleDriveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded transition-colors"
                           >
                              Abrir Google Drive
                           </a>
                        </div>
                     )}
                  </div>
               </div>
            </div>

            {/* SECTION 4: Document History */}
            <div className="bg-[#0B0F19] p-6 border-t border-fibra-border">
               <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Clock size={14}/> Historial Documental
               </h4>
               <div className="space-y-4 pl-2">
                  {order.documentHistory ? order.documentHistory.map((log, idx) => (
                     <div key={idx} className="relative pl-6 border-l border-fibra-border/50 last:border-0 pb-1">
                        <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-fibra-blue shadow-[0_0_5px_rgba(0,85,255,0.5)]"></div>
                        <p className="text-sm text-fibra-text">{log.text}</p>
                        <p className="text-[10px] text-fibra-muted">{log.date} — Por {log.user}</p>
                     </div>
                  )) : (
                     <p className="text-xs text-fibra-muted italic pl-2">No hay actividad registrada.</p>
                  )}
               </div>
            </div>
          </div>
          {/* ============== DOCUMENTATION MODULE END ================ */}

           {/* Products Table (Moved below documentation as requested priority) */}
          <div className="bg-fibra-card border border-fibra-border rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-fibra-border/50 bg-fibra-dark/30 flex justify-between items-center">
              <h3 className="font-semibold text-white">Detalle de Productos</h3>
              <span className="text-xs text-fibra-muted">{order.products.length} ítems</span>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="bg-fibra-dark/50 text-fibra-muted text-xs uppercase">
                <tr>
                  <th className="px-6 py-3">Producto</th>
                  <th className="px-6 py-3 text-right">Cant.</th>
                  <th className="px-6 py-3 text-right hidden sm:table-cell">Precio Histórico</th>
                  <th className="px-6 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-fibra-border/50">
                {order.products.map((product) => (
                  <tr key={product.id} className="hover:bg-fibra-border/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-white">
                        {product.name}
                    </td>
                    <td className="px-6 py-4 text-right text-fibra-muted">{product.quantity}</td>
                    <td className="px-6 py-4 text-right text-fibra-muted hidden sm:table-cell">
                        ${product.unitPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-right text-white font-mono">
                      ${(product.quantity * product.unitPrice).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Communication, Admin Tools, Policies */}
        <div className="space-y-6">
           
           {/* Internal Tools */}
           {isInternal && (
            <div className="bg-fibra-card border border-fibra-border rounded-xl p-4">
                <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-3">Herramientas Admin</h4>
                <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setIsUpdateModalOpen(true)} className="flex flex-col items-center justify-center p-3 bg-fibra-dark border border-fibra-border hover:border-fibra-blue rounded-lg transition-all text-xs text-fibra-text hover:text-white">
                        <Edit size={18} className="mb-1 text-fibra-blue"/> Actualizar Etapa
                    </button>
                    <button onClick={() => setIsUploadModalOpen(true)} className="flex flex-col items-center justify-center p-3 bg-fibra-dark border border-fibra-border hover:border-fibra-blue rounded-lg transition-all text-xs text-fibra-text hover:text-white">
                        <Upload size={18} className="mb-1 text-fibra-aqua"/> Subir Doc
                    </button>
                </div>
            </div>
           )}

           {/* Messages / Notes */}
           <div className="bg-fibra-card border border-fibra-border rounded-xl p-5 flex flex-col h-[400px]">
                <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                    <MessageSquare size={14}/> Comunicación Directa
                </h4>
                
                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 mb-4 pr-2">
                   {order.messages && order.messages.length > 0 ? (
                      order.messages.map((msg) => (
                         <div key={msg.id} className={`flex flex-col ${msg.isInternal ? 'items-end' : 'items-start'}`}>
                            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${msg.isInternal ? 'bg-fibra-blue/20 text-white border border-fibra-blue/30 rounded-tr-none' : 'bg-fibra-dark text-fibra-text border border-fibra-border rounded-tl-none'}`}>
                               <p className="mb-1">{msg.content}</p>
                            </div>
                            <span className="text-[10px] text-fibra-muted mt-1 px-1">
                               {msg.sender} • {msg.date}
                            </span>
                         </div>
                      ))
                   ) : (
                      <div className="h-full flex flex-col items-center justify-center text-fibra-muted text-sm opacity-50">
                         <MessageSquare size={24} className="mb-2"/>
                         <p>No hay mensajes aún</p>
                      </div>
                   )}
                </div>

                <div className="relative">
                   <input 
                      type="text" 
                      placeholder="Escribir a Fibramérica..." 
                      className="w-full bg-fibra-dark border border-fibra-border rounded-lg pl-4 pr-10 py-3 text-sm text-white focus:outline-none focus:border-fibra-blue transition-colors"
                   />
                   <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-fibra-aqua hover:bg-fibra-aqua/10 rounded-md transition-colors">
                      <Send size={16} />
                   </button>
                </div>
             </div>

            {/* POLICIES SECTION */}
            <div className="bg-fibra-card/50 border border-fibra-border/50 rounded-xl p-4">
              <h4 className="text-xs font-bold text-fibra-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                <Shield size={14}/> Políticas Fibramérica
              </h4>
              <div className="space-y-3">
                 <div className="flex gap-3 items-start">
                    <div className="mt-0.5"><Info size={14} className="text-fibra-aqua"/></div>
                    <div>
                       <p className="text-xs text-white font-medium">Garantía Certificada</p>
                       <p className="text-[10px] text-fibra-muted leading-tight">Todos los productos de fibra óptica cuentan con garantía de 25 años contra defectos de fabricación.</p>
                    </div>
                 </div>
                 <div className="flex gap-3 items-start">
                    <div className="mt-0.5"><Info size={14} className="text-fibra-aqua"/></div>
                    <div>
                       <p className="text-xs text-white font-medium">Soporte Técnico</p>
                       <p className="text-[10px] text-fibra-muted leading-tight">Acceso prioritario a nuestro equipo de ingeniería post-venta para homologaciones.</p>
                    </div>
                 </div>
                 <div className="pt-2 border-t border-fibra-border/30">
                    <a href="#" className="text-[10px] text-fibra-blue hover:text-white transition-colors flex items-center gap-1 justify-end">
                       Ver términos y condiciones completos <ExternalLink size={10}/>
                    </a>
                 </div>
              </div>
            </div>

        </div>
      </div>

      {/* Upload Modal (Simplified) */}
      <Modal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} title="Subir Documentación">
         <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsUploadModalOpen(false); }}>
            <div className="border-2 border-dashed border-fibra-border rounded-xl p-8 text-center hover:border-fibra-blue/50 transition-colors cursor-pointer bg-fibra-dark/50">
               <Upload size={32} className="mx-auto text-fibra-muted mb-2" />
               <p className="text-sm text-fibra-text font-medium">Arrastra archivos aquí</p>
            </div>
            <div>
               <label className="block text-xs font-medium text-fibra-muted mb-1.5">Categoría</label>
               <select className="w-full bg-fibra-dark border border-fibra-border rounded-lg px-3 py-2 text-white">
                  <option value="commercial">Comercial / Logística</option>
                  <option value="technical">Técnica / Calidad</option>
                  <option value="qa">Evidencias QA</option>
               </select>
            </div>
             <div className="pt-4 flex gap-3">
               <button type="button" onClick={() => setIsUploadModalOpen(false)} className="flex-1 py-2 border border-fibra-border rounded-lg text-fibra-muted hover:text-white text-sm">Cancelar</button>
               <button type="submit" className="flex-1 py-2 bg-fibra-aqua text-fibra-dark font-bold rounded-lg hover:bg-[#00e5e5] text-sm">Subir Archivo</button>
            </div>
         </form>
      </Modal>

      {/* Update Stage Modal (Simplified) */}
      <Modal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} title="Actualizar Etapa">
         {/* ... (Existing modal content) ... */}
         <div className="p-4 text-center">
            <p className="text-fibra-muted mb-4">Funcionalidad de actualización de etapa.</p>
            <button onClick={() => setIsUpdateModalOpen(false)} className="bg-fibra-blue px-4 py-2 rounded text-white text-sm">Cerrar</button>
         </div>
      </Modal>
    </div>
  );
};

export default OrderDetailPage;