import React from 'react';
import { STAGES } from '../data';
import { 
  FileText, CheckCircle, Factory, Settings, 
  PackageCheck, ClipboardCheck, Container, Ship 
} from 'lucide-react';

interface TimelineProps {
  currentStageId: number;
}

// Helper to render dynamic icons based on string name
const IconRenderer = ({ name, className }: { name: string; className?: string }) => {
  const icons: any = {
    FileText, CheckCircle, Factory, Settings,
    PackageCheck, ClipboardCheck, Container, Ship
  };
  const Icon = icons[name];
  return Icon ? <Icon className={className} /> : null;
};

const Timeline: React.FC<TimelineProps> = ({ currentStageId }) => {
  return (
    <div className="w-full overflow-x-visible pb-8 pt-2">
      {/* Container ensures minimum width so timeline doesn't crush on mobile */}
      <div className="min-w-[800px] flex items-start justify-between relative px-4 mt-4">
        
        {/* Connection Line Background */}
        <div className="absolute top-5 left-0 w-full h-[2px] bg-fibra-border/50 -z-10 rounded-full" />

        {/* Connection Line Progress (Gradient) */}
        <div 
          className="absolute top-5 left-0 h-[2px] bg-gradient-to-r from-fibra-blue via-fibra-aqua to-fibra-aqua -z-10 transition-all duration-1000 ease-out rounded-full shadow-[0_0_10px_rgba(0,209,209,0.3)]"
          style={{ width: `${((currentStageId - 1) / (STAGES.length - 1)) * 100}%` }}
        />

        {STAGES.map((stage) => {
          const isCompleted = stage.id < currentStageId;
          const isCurrent = stage.id === currentStageId;
          
          let circleClass = "bg-[#0f1219] border-2 border-fibra-border text-fibra-muted";
          let iconClass = "w-4 h-4";
          
          if (isCompleted) {
            circleClass = "bg-fibra-blue border-fibra-blue text-white shadow-[0_0_15px_rgba(0,85,255,0.3)] scale-100";
          } else if (isCurrent) {
            circleClass = "bg-[#0f1219] border-2 border-fibra-aqua text-fibra-aqua shadow-[0_0_20px_rgba(0,209,209,0.4)] scale-110";
          }

          return (
            <div key={stage.id} className="flex flex-col items-center group relative cursor-help">
              {/* Tooltip */}
              <div className="absolute bottom-full mb-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-20 pointer-events-none">
                <div className="bg-[#1A1F2E] border border-fibra-border text-xs px-3 py-2 rounded-lg shadow-xl w-48 text-center relative">
                  <span className="font-semibold text-white block mb-0.5">{stage.name}</span>
                  <span className="text-fibra-muted">{stage.description}</span>
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-8 border-transparent border-t-[#1A1F2E]"></div>
                </div>
              </div>

              {/* Icon Circle */}
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center relative z-10 transition-all duration-500 ease-out ${circleClass}`}
              >
                {/* Pulse Effect for Current Stage */}
                {isCurrent && (
                  <>
                     <div className="absolute w-full h-full rounded-full border border-fibra-aqua opacity-50 animate-ping" />
                     <div className="absolute w-full h-full rounded-full border-2 border-fibra-aqua opacity-20 animate-pulse-glow" />
                  </>
                )}
                
                <IconRenderer name={stage.iconName} className={iconClass} />
              </div>

              {/* Text Label */}
              <div className={`mt-4 text-[11px] font-medium tracking-wide text-center max-w-[100px] uppercase transition-colors duration-300 ${isCurrent ? 'text-fibra-aqua' : isCompleted ? 'text-fibra-text' : 'text-fibra-muted'}`}>
                {stage.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;