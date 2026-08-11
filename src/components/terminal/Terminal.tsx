import React, { useState, useRef } from 'react';
import type { HistoryItem, TerminalOutput } from '../../types/terminal';
import { parseInput } from '../../terminal/commandParser';
import { findCommand } from '../../terminal/commands';
import { CommandHistory } from '../../terminal/commandHistory';
import { TerminalHeader } from './TerminalHeader';
import { TerminalBody } from './TerminalBody';

export const Terminal: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const commandHistoryRef = useRef<CommandHistory>(new CommandHistory());

  const handleExecuteCommand = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    commandHistoryRef.current.add(trimmed);

    const parsed = parseInput(trimmed);
    const cmdObj = findCommand(parsed.commandName);

    let output: TerminalOutput;

    if (cmdObj) {
      try {
        output = await cmdObj.execute(parsed.args);
      } catch (err) {
        output = {
          type: 'error',
          content: `Error executing command: ${err instanceof Error ? err.message : String(err)}`
        };
      }
    } else {
      output = {
        type: 'error',
        content: `Command not found: ${parsed.commandName}\nType "help" to see available commands.`
      };
    }

    if (output.type === 'clear') {
      setHistory([]);
      setInputValue('');
      return;
    }

    const newItem: HistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      command: trimmed,
      output,
      timestamp: new Date()
    };

    setHistory((prev) => [...prev, newItem]);
    setInputValue('');
  };

  const handleHistoryUp = () => {
    const prevCmd = commandHistoryRef.current.getPrevious();
    if (prevCmd !== null) {
      setInputValue(prevCmd);
    }
  };

  const handleHistoryDown = () => {
    const nextCmd = commandHistoryRef.current.getNext();
    if (nextCmd !== null) {
      setInputValue(nextCmd);
    }
  };

  const handleClear = () => {
    setHistory([]);
    setInputValue('');
    commandHistoryRef.current.clear();
  };

  const handleCopy = () => {
    const fullText = history
      .map((item) => `sarthak@portfolio:~$ ${item.command}\n${typeof item.output.content === 'string' ? item.output.content : ''}`)
      .join('\n\n');

    navigator.clipboard.writeText(fullText || 'sarthak@portfolio:~$');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div
      data-lenis-prevent="true"
      className="w-full max-w-4xl mx-auto rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-slate-800/90 shadow-[0_0_50px_rgba(37,99,235,0.15)] overflow-hidden transition-all duration-300 hover:border-blue-500/30"
    >
      <TerminalHeader
        onClear={handleClear}
        onCopy={handleCopy}
        isCopied={isCopied}
      />
      <TerminalBody
        history={history}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSubmitCommand={handleExecuteCommand}
        onHistoryUp={handleHistoryUp}
        onHistoryDown={handleHistoryDown}
        onClear={handleClear}
      />
    </div>
  );
};
