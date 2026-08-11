import React from 'react';
import { Terminal as TerminalIcon, Trash2, Copy, Check } from 'lucide-react';

interface TerminalHeaderProps {
  onClear: () => void;
  onCopy: () => void;
  isCopied: boolean;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({
  onClear,
  onCopy,
  isCopied
}) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800/80 rounded-t-2xl select-none">
      {/* Window Dots & Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors inline-block shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors inline-block shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors inline-block shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-medium text-slate-400 pl-2 border-l border-slate-800">
          <TerminalIcon className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-slate-300 font-semibold">sarthak@portfolio: ~</span>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onCopy}
          title="Copy Terminal Text"
          className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-medium text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-slate-700/50 transition-all cursor-pointer"
        >
          {isCopied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>

        <button
          onClick={onClear}
          title="Clear Output (Ctrl+L)"
          className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-medium text-slate-400 hover:text-rose-400 bg-slate-800/50 hover:bg-rose-500/10 hover:border-rose-500/30 rounded-lg border border-slate-700/50 transition-all cursor-pointer"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear</span>
        </button>
      </div>
    </div>
  );
};
