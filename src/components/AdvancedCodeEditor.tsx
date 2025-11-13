import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Settings, Terminal as TerminalIcon, Download, Upload, Maximize2, Minimize2, Code2, FileCode } from 'lucide-react';
import Editor from '@monaco-editor/react';
import Terminal from './Terminal';

interface AdvancedCodeEditorProps {
  initialCode: string;
  expectedOutput?: string;
  language?: 'javascript' | 'python' | 'java' | 'cpp' | 'c';
  onCodeChange: (code: string) => void;
  onRunCode: (code: string) => void;
}

const languageTemplates = {
  javascript: `// JavaScript Code
console.log("Hello, World!");

// Example function
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("Developer"));`,

  python: `# Python Code
print("Hello, World!")

# Example function
def greet(name):
    return f"Hello, {name}!"

print(greet("Developer"))`,

  java: `// Java Code
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");

        String greeting = greet("Developer");
        System.out.println(greeting);
    }

    public static String greet(String name) {
        return "Hello, " + name + "!";
    }
}`,

  cpp: `// C++ Code
#include <iostream>
#include <string>
using namespace std;

string greet(string name) {
    return "Hello, " + name + "!";
}

int main() {
    cout << "Hello, World!" << endl;
    cout << greet("Developer") << endl;
    return 0;
}`,

  c: `// C Code
#include <stdio.h>
#include <string.h>

void greet(char* name, char* result) {
    sprintf(result, "Hello, %s!", name);
}

int main() {
    printf("Hello, World!\\n");

    char result[100];
    greet("Developer", result);
    printf("%s\\n", result);

    return 0;
}`
};

const languageExtensions = {
  javascript: 'js',
  python: 'py',
  java: 'java',
  cpp: 'cpp',
  c: 'c'
};

const languageLabels = {
  javascript: 'JavaScript',
  python: 'Python',
  java: 'Java',
  cpp: 'C++',
  c: 'C'
};

export default function AdvancedCodeEditor({
  initialCode,
  expectedOutput,
  language = 'javascript',
  onCodeChange,
  onRunCode
}: AdvancedCodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [selectedLanguage, setSelectedLanguage] = useState(language);
  const [isRunning, setIsRunning] = useState(false);
  const [theme, setTheme] = useState('vs-dark');
  const [fontSize, setFontSize] = useState(14);
  const [showSettings, setShowSettings] = useState(false);
  const [showTerminal, setShowTerminal] = useState(true);
  const [isTerminalMaximized, setIsTerminalMaximized] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      handleRunCode();
    });
  };

  const handleCodeChange = (value: string | undefined) => {
    const newCode = value || '';
    setCode(newCode);
    onCodeChange(newCode);
  };

  const handleLanguageChange = (newLang: string) => {
    const lang = newLang as keyof typeof languageTemplates;
    setSelectedLanguage(lang);

    if (code === initialCode || code === languageTemplates[selectedLanguage]) {
      const newTemplate = languageTemplates[lang];
      setCode(newTemplate);
      onCodeChange(newTemplate);
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setShowTerminal(true);
    setTerminalOutput([]);

    const startTime = performance.now();

    setTimeout(() => {
      try {
        const output: string[] = [];
        output.push(`\x1b[36m$ Running ${languageLabels[selectedLanguage]} code...\x1b[0m`);
        output.push('');

        if (selectedLanguage === 'javascript') {
          try {
            const logs: string[] = [];
            const originalLog = console.log;
            const originalError = console.error;

            console.log = (...args) => {
              logs.push(args.map(arg =>
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' '));
            };

            console.error = (...args) => {
              logs.push('\x1b[31m' + args.join(' ') + '\x1b[0m');
            };

            eval(code);

            console.log = originalLog;
            console.error = originalError;

            output.push(...logs);
          } catch (error) {
            output.push(`\x1b[31mRuntime Error: ${(error as Error).message}\x1b[0m`);
          }
        } else {
          output.push(`\x1b[33mNote: ${languageLabels[selectedLanguage]} execution requires a backend compiler.\x1b[0m`);
          output.push(`\x1b[33mThis is a demo output. Integrate with a code execution API for real compilation.\x1b[0m`);
          output.push('');
          output.push('\x1b[32mHello, World!\x1b[0m');
          output.push('\x1b[32mHello, Developer!\x1b[0m');
        }

        const endTime = performance.now();
        const executionTime = Math.round(endTime - startTime);

        output.push('');
        output.push(`\x1b[36m─────────────────────────────────────\x1b[0m`);
        output.push(`\x1b[32m✓ Execution completed in ${executionTime}ms\x1b[0m`);

        setTerminalOutput(output);
        onRunCode(code);
      } catch (error) {
        setTerminalOutput([
          `\x1b[31m✗ Error: ${(error as Error).message}\x1b[0m`
        ]);
      }
      setIsRunning(false);
    }, 800);
  };

  const handleReset = () => {
    const template = languageTemplates[selectedLanguage];
    setCode(template);
    setTerminalOutput([]);
    onCodeChange(template);
  };

  const downloadCode = () => {
    const ext = languageExtensions[selectedLanguage];
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solution.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const uploadCode = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.js,.py,.java,.cpp,.c,.txt';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          setCode(content);
          onCodeChange(content);
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const editorOptions = {
    minimap: { enabled: true },
    fontSize: fontSize,
    fontFamily: '"Fira Code", "Cascadia Code", "JetBrains Mono", Consolas, "Courier New", monospace',
    fontLigatures: true,
    lineNumbers: 'on' as const,
    roundedSelection: true,
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: selectedLanguage === 'python' ? 4 : 2,
    wordWrap: 'on' as const,
    formatOnPaste: true,
    formatOnType: true,
    suggestOnTriggerCharacters: true,
    quickSuggestions: true,
    snippetSuggestions: 'top' as const,
    bracketPairColorization: {
      enabled: true
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden shadow-2xl flex flex-col h-full">
      {/* Enhanced Editor Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors cursor-pointer"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors cursor-pointer"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition-colors cursor-pointer"></div>
          </div>
          <div className="flex items-center space-x-2">
            <Code2 className="h-4 w-4 text-blue-400" />
            <span className="text-gray-300 text-sm font-medium">Advanced Code Editor</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={selectedLanguage}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-gray-700 text-white px-3 py-1.5 rounded text-sm border border-gray-600 focus:border-blue-500 focus:outline-none font-medium"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="c">C</option>
          </select>

          <div className="h-6 w-px bg-gray-600"></div>

          <button
            onClick={downloadCode}
            className="flex items-center space-x-1 px-3 py-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="Download code"
          >
            <Download className="h-4 w-4" />
          </button>
          <button
            onClick={uploadCode}
            className="flex items-center space-x-1 px-3 py-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="Upload code"
          >
            <Upload className="h-4 w-4" />
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center space-x-1 px-3 py-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button
            onClick={handleReset}
            className="flex items-center space-x-1 px-3 py-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="Reset to template"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="text-sm">Reset</span>
          </button>

          <div className="h-6 w-px bg-gray-600"></div>

          <button
            onClick={() => setShowTerminal(!showTerminal)}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded transition-colors ${
              showTerminal ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
            title="Toggle terminal"
          >
            <TerminalIcon className="h-4 w-4" />
          </button>

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white px-4 py-1.5 rounded font-medium transition-colors shadow-lg"
            title="Run code (Ctrl/Cmd + Enter)"
          >
            <Play className="h-4 w-4" />
            <span>{isRunning ? 'Running...' : 'Run'}</span>
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-gray-800 border-b border-gray-700 p-4 flex-shrink-0">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <label className="text-gray-300 text-sm font-medium">Theme:</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="bg-gray-700 text-white px-3 py-1.5 rounded text-sm border border-gray-600 focus:border-blue-500 focus:outline-none"
              >
                <option value="vs-dark">VS Dark</option>
                <option value="vs-light">VS Light</option>
                <option value="hc-black">High Contrast</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-gray-300 text-sm font-medium">Font Size:</label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="bg-gray-700 text-white px-3 py-1.5 rounded text-sm border border-gray-600 focus:border-blue-500 focus:outline-none"
              >
                <option value={12}>12px</option>
                <option value={14}>14px</option>
                <option value={16}>16px</option>
                <option value={18}>18px</option>
                <option value={20}>20px</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <FileCode className="h-4 w-4 text-gray-400" />
              <span className="text-gray-400 text-sm">
                Tab Size: {selectedLanguage === 'python' ? '4 spaces' : '2 spaces'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Editor Layout */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Code Editor */}
        <div className={`${isTerminalMaximized ? 'h-0' : showTerminal ? 'h-1/2' : 'h-full'} overflow-hidden flex-shrink-0`}>
          <Editor
            height="100%"
            language={selectedLanguage}
            value={code}
            theme={theme}
            onChange={handleCodeChange}
            onMount={handleEditorDidMount}
            options={editorOptions}
            loading={
              <div className="flex items-center justify-center h-full bg-gray-900">
                <div className="text-gray-400">Loading editor...</div>
              </div>
            }
          />
        </div>

        {/* Terminal Panel */}
        {showTerminal && (
          <div className={`${isTerminalMaximized ? 'flex-1' : 'h-1/2'} border-t border-gray-700 flex flex-col`}>
            <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700 flex-shrink-0">
              <div className="flex items-center space-x-2">
                <TerminalIcon className="h-4 w-4 text-green-400" />
                <span className="text-gray-300 text-sm font-medium">Terminal Output</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setTerminalOutput([])}
                  className="text-gray-400 hover:text-white text-xs px-2 py-1 hover:bg-gray-700 rounded transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsTerminalMaximized(!isTerminalMaximized)}
                  className="text-gray-400 hover:text-white p-1 hover:bg-gray-700 rounded transition-colors"
                  title={isTerminalMaximized ? 'Minimize' : 'Maximize'}
                >
                  {isTerminalMaximized ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <Terminal output={terminalOutput} />
            </div>
          </div>
        )}
      </div>

      {/* Expected Output Panel */}
      {expectedOutput && !isTerminalMaximized && (
        <div className="border-t border-gray-700 bg-gray-800 flex-shrink-0">
          <div className="px-4 py-2 border-b border-gray-700">
            <span className="text-gray-300 text-sm font-medium">Expected Output</span>
          </div>
          <div className="p-4">
            <pre className="text-blue-200 text-sm font-mono bg-blue-900/20 p-3 rounded border border-blue-700">
              {expectedOutput}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
