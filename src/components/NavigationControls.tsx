import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationControlsProps {
  showBack?: boolean;
  showNext?: boolean;
  backLabel?: string;
  nextLabel?: string;
  onBack?: () => void;
  onNext?: () => void;
}

export default function NavigationControls({
  showBack = true,
  showNext = true,
  backLabel,
  nextLabel,
  onBack,
  onNext
}: NavigationControlsProps) {
  const { goBack, goNext, t } = useApp();

  return (
    <div className="flex items-center justify-between gap-3 pt-6 border-t border-white/10 mt-8">
      {showBack ? (
        <button
          type="button"
          onClick={onBack || goBack}
          className="bg-slate-800/80 hover:bg-slate-700 border border-white/10 text-slate-200 hover:text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all shadow-sm group"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400 group-hover:-translate-x-0.5 transition-transform" />
          <span>{backLabel || t.backButton}</span>
        </button>
      ) : <div />}

      {showNext ? (
        <button
          type="button"
          onClick={onNext || goNext}
          className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black text-xs py-2.5 px-5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all group"
        >
          <span>{nextLabel || t.nextButton}</span>
          <ArrowRight className="w-4 h-4 text-gray-950 group-hover:translate-x-0.5 transition-transform" />
        </button>
      ) : <div />}
    </div>
  );
}
