import React, { useEffect, useRef } from 'react';

interface TerminalProps {
  output: string[];
}

export default function Terminal({ output }: TerminalProps) {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  const parseAnsiColors = (text: string) => {
    const parts: { text: string; color: string }[] = [];
    const ansiRegex = /\x1b\[(\d+)m/g;
    let lastIndex = 0;
    let currentColor = 'text-gray-300';

    const colorMap: { [key: string]: string } = {
      '0': 'text-gray-300',
      '31': 'text-red-400',
      '32': 'text-green-400',
      '33': 'text-yellow-400',
      '34': 'text-blue-400',
      '35': 'text-purple-400',
      '36': 'text-cyan-400',
      '37': 'text-white',
      '90': 'text-gray-500'
    };

    let match;
    while ((match = ansiRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          text: text.substring(lastIndex, match.index),
          color: currentColor
        });
      }

      currentColor = colorMap[match[1]] || currentColor;
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push({
        text: text.substring(lastIndex),
        color: currentColor
      });
    }

    return parts;
  };

  return (
    <div
      ref={terminalRef}
      className="h-full bg-gray-950 p-4 overflow-auto font-mono text-sm"
    >
      {output.length === 0 ? (
        <div className="text-gray-500 italic">
          Terminal output will appear here when you run your code...
        </div>
      ) : (
        <div className="space-y-1">
          {output.map((line, index) => {
            const parts = parseAnsiColors(line);
            return (
              <div key={index} className="leading-relaxed">
                {parts.map((part, partIndex) => (
                  <span key={partIndex} className={part.color}>
                    {part.text}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      )}
      <div className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1 mt-2"></div>
    </div>
  );
}
