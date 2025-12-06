import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-[#141925] border border-fibra-border w-full max-w-lg rounded-xl shadow-2xl animate-fade-in overflow-hidden transform transition-all">
        <div className="flex items-center justify-between p-6 border-b border-fibra-border/50 bg-[#0B0F19]/50">
          <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>
          <button 
            onClick={onClose} 
            className="text-fibra-muted hover:text-white transition-colors p-1 hover:bg-fibra-border rounded"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;