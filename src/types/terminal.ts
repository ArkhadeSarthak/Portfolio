import React from 'react';

export type OutputType = 'text' | 'html' | 'error' | 'info' | 'success' | 'system' | 'clear' | 'custom';

export interface TerminalOutput {
  type: OutputType;
  content: string | React.ReactNode;
  isRawHtml?: boolean;
}

export interface TerminalCommand {
  name: string;
  aliases?: string[];
  description: string;
  usage?: string;
  execute: (args: string[]) => TerminalOutput | Promise<TerminalOutput>;
}

export interface HistoryItem {
  id: string;
  command: string;
  output: TerminalOutput;
  timestamp: Date;
}
