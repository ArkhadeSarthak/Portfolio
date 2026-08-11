import React from 'react';
import type { HistoryItem } from '../../types/terminal';

interface TerminalLineProps {
  item: HistoryItem;
}

export const TerminalLine: React.FC<TerminalLineProps> = ({ item }) => {
  const { command, output } = item;

  // Format content text with basic highlight styles or link conversion if string
  const renderFormattedText = (text: string) => {
    // Split into lines
    const lines = text.split('\n');

    return lines.map((line, idx) => {
      // Heading styling
      if (line.startsWith('## ') || line.startsWith('AVAILABLE COMMANDS:') || line.startsWith('PORTFOLIO PROJECTS:') || line.startsWith('TECHNICAL SKILLS:') || line.startsWith('ABOUT SARTHAK') || line.startsWith('PERSONAL INFORMATION:') || line.startsWith('CONTACT INFORMATION:') || line.startsWith('WORK EXPERIENCE:') || line.startsWith('EDUCATION:') || line.startsWith('SOCIAL PROFILES:')) {
        return (
          <div key={idx} className="text-cyan-400 font-bold tracking-wide my-1">
            {line}
          </div>
        );
      }

      // Project headings
      if (/^\d+\.\s/.test(line)) {
        return (
          <div key={idx} className="text-blue-300 font-semibold mt-2">
            {line}
          </div>
        );
      }

      // Check for URLs and render clickable links
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      if (urlRegex.test(line)) {
        const parts = line.split(urlRegex);
        return (
          <div key={idx} className="leading-relaxed">
            {parts.map((part, pIdx) =>
              urlRegex.test(part) ? (
                <a
                  key={pIdx}
                  href={part}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline hover:text-blue-300 transition-colors"
                >
                  {part}
                </a>
              ) : (
                <span key={pIdx}>{part}</span>
              )
            )}
          </div>
        );
      }

      return (
        <div key={idx} className="leading-relaxed min-h-[1.25rem]">
          {line}
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col gap-1.5 font-mono text-xs md:text-sm">
      {/* Executed Prompt Line */}
      {command && (
        <div className="flex items-center gap-2 text-slate-300">
          <span className="text-emerald-400 font-bold">sarthak@portfolio</span>
          <span className="text-slate-500">:</span>
          <span className="text-blue-400 font-bold">~$</span>
          <span className="text-slate-100 font-semibold">{command}</span>
        </div>
      )}

      {/* Command Output Result */}
      {output && (
        <div
          className={`pl-2 border-l-2 ${
            output.type === 'error'
              ? 'border-rose-500/60 text-rose-300 bg-rose-500/5 p-2 rounded-r-lg'
              : output.type === 'success'
              ? 'border-emerald-500/60 text-emerald-300 bg-emerald-500/5 p-2 rounded-r-lg'
              : output.type === 'info'
              ? 'border-cyan-500/60 text-cyan-200 bg-cyan-500/5 p-2 rounded-r-lg'
              : 'border-blue-500/30 text-slate-300'
          }`}
        >
          {typeof output.content === 'string' ? renderFormattedText(output.content) : output.content}
        </div>
      )}
    </div>
  );
};
