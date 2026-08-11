import type { TerminalCommand } from '../types/terminal';

export interface ParsedCommand {
  raw: string;
  commandName: string;
  args: string[];
}

export function parseInput(rawInput: string): ParsedCommand {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { raw: rawInput, commandName: '', args: [] };
  }

  // Split by whitespace handling multiple spaces properly
  const parts = trimmed.split(/\s+/);
  const commandName = parts[0].toLowerCase();
  const args = parts.slice(1);

  return {
    raw: rawInput,
    commandName,
    args
  };
}

export function autocompleteCommand(
  input: string,
  commands: TerminalCommand[]
): { match: string | null; suggestions: string[] } {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return { match: null, suggestions: [] };

  const allNames: string[] = [];
  commands.forEach((cmd) => {
    allNames.push(cmd.name);
    if (cmd.aliases) {
      allNames.push(...cmd.aliases);
    }
  });

  const matches = Array.from(new Set(allNames.filter((name) => name.startsWith(trimmed))));

  if (matches.length === 1) {
    return { match: matches[0], suggestions: matches };
  }

  return { match: null, suggestions: matches };
}
