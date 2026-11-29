import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SmileCase } from '../types/clinic';
import { ClinicImage } from './ClinicImage';

interface BeforeAfterSliderProps {
  item: SmileCase;
  onInteract?: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ item, onInteract }) => {
  const [position, setPosition] = useState(50);

  const handleChange = (val: number) => {
    setPosition(val);
    if (onInteract) onInteract();
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="relative h-72 sm:h-80 w-full select-none overflow-hidden bg-slate-100">
        {/* After Layer (Full Background) */}
        <ClinicImage
          src={item.imageSrc}
          alt={`${item.title} after dental treatment`}
          className="w-full h-full object-cover"
          style={{ filter: item.afterFilter }}
        />

        {/* Before Layer (Clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ClinicImage
            src={item.imageSrc}
            alt={`${item.title} before dental treatment`}
            className="w-full h-full object-cover"
            style={{ filter: item.beforeFilter }}
          />
        </div>

        {/* Measured Scrim Labels */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0F2942]/85 text-white text-xs font-medium pointer-events-none">
          {item.beforeLabel}
        </div>
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#0D9488]/90 text-white text-xs font-medium pointer-events-none">
          {item.afterLabel}
        </div>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-md pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-[#0F2942]">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        {/* Accessible Range Input Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Compare before and after for ${item.title}`}
          onChange={(e) => handleChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-[#0D9488]">{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>{item.duration}</span>
          <span aria-hidden="true">·</span>
          <span>{item.patientFirstName}</span>
        </div>
        <h3 className="font-display text-lg font-bold text-[#0F2942] mt-1.5">{item.title}</h3>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.clinicalSummary}</p>

        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <span className="font-semibold text-slate-500 block">Initial Presentation</span>
            <span className="text-slate-700 mt-0.5 block">{item.beforeIssueDetail}</span>
          </div>
          <div>
            <span className="font-semibold text-[#0D9488] block">Outcome Achieved</span>
            <span className="text-slate-700 mt-0.5 block">{item.afterResultDetail}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
