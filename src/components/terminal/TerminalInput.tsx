import React, { useRef, useEffect, useState } from 'react';
import { autocompleteCommand } from '../../terminal/commandParser';
import { COMMAND_REGISTRY } from '../../terminal/commands';

interface TerminalInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (command: string) => void;
  onHistoryUp: () => void;
  onHistoryDown: () => void;
  onClear: () => void;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({
  value,
  onChange,
  onSubmit,
  onHistoryUp,
  onHistoryDown,
  onClear
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [suggestionHint, setSuggestionHint] = useState<string>('');

  // Focus input without forcing viewport scroll
  const focusInput = () => {
    inputRef.current?.focus({ preventScroll: true });
  };

  // Update inline tab suggestion hint
  useEffect(() => {
    if (!value.trim()) {
      setSuggestionHint('');
      return;
    }

    const { match } = autocompleteCommand(value, COMMAND_REGISTRY);
    if (match && match !== value.toLowerCase()) {
      setSuggestionHint(match);
    } else {
      setSuggestionHint('');
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSubmit(value);
      setSuggestionHint('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      onHistoryUp();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      onHistoryDown();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestionHint) {
        onChange(suggestionHint);
        setSuggestionHint('');
      } else {
        const { match } = autocompleteCommand(value, COMMAND_REGISTRY);
        if (match) {
          onChange(match);
        }
      }
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      onClear();
    }
  };

  return (
    <div
      className="flex items-center gap-2 font-mono text-xs md:text-sm mt-2 relative cursor-text group"
      onClick={() => focusInput()}
    >
      {/* Terminal Prompt Prefix */}
      <div className="flex items-center gap-1 select-none shrink-0">
        <span className="text-emerald-400 font-bold">sarthak@portfolio</span>
        <span className="text-slate-500">:</span>
        <span className="text-blue-400 font-bold">~$</span>
      </div>

      {/* Input Field + Custom Blinking Cursor */}
      <div className="relative flex-1 flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal Command Input"
          spellCheck={false}
          autoComplete="off"
          className="w-full bg-transparent text-slate-100 font-mono text-xs md:text-sm outline-none border-none caret-cyan-400 p-0 focus:outline-none focus:ring-0"
        />

        {/* Tab Autocomplete Gray Ghost Hint */}
        {suggestionHint && (
          <span className="absolute left-0 pointer-events-none text-slate-600 font-mono text-xs md:text-sm opacity-60 pl-0">
            <span className="opacity-0">{value}</span>
            {suggestionHint.slice(value.length)}
            <span className="text-[10px] ml-2 text-cyan-500/70 border border-cyan-500/30 px-1 rounded">
              Tab ↹
            </span>
          </span>
        )}
      </div>
    </div>
  );
};
