import React, { useRef, useEffect } from 'react';
import type { HistoryItem } from '../../types/terminal';
import { TerminalLine } from './TerminalLine';
import { TerminalInput } from './TerminalInput';

interface TerminalBodyProps {
  history: HistoryItem[];
  inputValue: string;
  onInputChange: (val: string) => void;
  onSubmitCommand: (cmd: string) => void;
  onHistoryUp: () => void;
  onHistoryDown: () => void;
  onClear: () => void;
}

export const TerminalBody: React.FC<TerminalBodyProps> = ({
  history,
  inputValue,
  onInputChange,
  onSubmitCommand,
  onHistoryUp,
  onHistoryDown,
  onClear
}) => {
  const bodyRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever output updates
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  // Handle direct mouse wheel scrolling to prevent Lenis global scroll interception
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (bodyRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = bodyRef.current;
      const canScrollUp = scrollTop > 0;
      const canScrollDown = scrollTop + clientHeight < scrollHeight;

      if ((e.deltaY < 0 && canScrollUp) || (e.deltaY > 0 && canScrollDown)) {
        bodyRef.current.scrollTop += e.deltaY;
      }
    }
  };

  return (
    <div
      ref={bodyRef}
      data-lenis-prevent="true"
      data-lenis-prevent-wheel="true"
      data-lenis-prevent-touch="true"
      onWheel={handleWheel}
      className="p-4 md:p-6 overflow-y-auto max-h-[480px] min-h-[380px] font-mono text-slate-200 flex flex-col gap-3 custom-scrollbar overscroll-contain select-text"
      onClick={() => {
        // Clicking inside body focuses input without viewport jumping
        const inputEl = bodyRef.current?.querySelector('input');
        inputEl?.focus({ preventScroll: true });
      }}
    >
      {/* Initial Animated / Styled Banner */}
      <div className="text-cyan-300 text-xs md:text-sm leading-relaxed pb-2 border-b border-slate-800/80">
        <p className="font-bold text-white mb-1 flex items-center gap-2">
          <span>🚀 Welcome to Sarthak's Portfolio Terminal</span>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
            v1.0.0
          </span>
        </p>
        <p className="text-slate-400">
          Type <span className="text-cyan-400 font-semibold">"help"</span> to see available commands.
        </p>
      </div>

      {/* History Output Lines */}
      {history.map((item) => (
        <TerminalLine key={item.id} item={item} />
      ))}

      {/* Active Input Line */}
      <TerminalInput
        value={inputValue}
        onChange={onInputChange}
        onSubmit={onSubmitCommand}
        onHistoryUp={onHistoryUp}
        onHistoryDown={onHistoryDown}
        onClear={onClear}
      />
    </div>
  );
};
