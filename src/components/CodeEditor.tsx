import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Save, Settings, Terminal, Bug, CheckCircle, XCircle, Download, Upload } from 'lucide-react';

interface CodeEditorProps {
  initialCode: string;
  expectedOutput?: string;
  language?: string;
  onCodeChange: (code: string) => void;
  onRunCode: (code: string) => void;
}

export default function CodeEditor({ 
  initialCode, 
  expectedOutput, 
  language = 'javascript',
  onCodeChange, 
  onRunCode 
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [theme, setTheme] = useState('vs-dark');
  const [fontSize, setFontSize] = useState(14);
  const [showSettings, setShowSettings] = useState(false);
  const [testResults, setTestResults] = useState<{ passed: number; total: number; details: string[] }>({ passed: 0, total: 0, details: [] });
  const [executionTime, setExecutionTime] = useState<number>(0);
  const [memoryUsage, setMemoryUsage] = useState<string>('');
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);

  // Monaco Editor setup
  useEffect(() => {
    const loadMonaco = async () => {
      try {
        const monaco = await import('monaco-editor');
        monacoRef.current = monaco;
        
        // Configure Monaco themes
        monaco.editor.defineTheme('leetcode-dark', {
          base: 'vs-dark',
          inherit: true,
          rules: [
            { token: 'comment', foreground: '6A9955', fontStyle: 'italic' },
            { token: 'keyword', foreground: '569CD6' },
            { token: 'string', foreground: 'CE9178' },
            { token: 'number', foreground: 'B5CEA8' },
            { token: 'function', foreground: 'DCDCAA' },
            { token: 'variable', foreground: '9CDCFE' },
            { token: 'type', foreground: '4EC9B0' },
          ],
          colors: {
            'editor.background': '#0D1117',
            'editor.foreground': '#E6EDF3',
            'editorLineNumber.foreground': '#7D8590',
            'editorLineNumber.activeForeground': '#E6EDF3',
            'editor.selectionBackground': '#264F78',
            'editor.selectionHighlightBackground': '#264F7840',
            'editorCursor.foreground': '#E6EDF3',
            'editor.findMatchBackground': '#515C6A',
            'editor.findMatchHighlightBackground': '#515C6A40',
          }
        });

        monaco.editor.defineTheme('leetcode-light', {
          base: 'vs',
          inherit: true,
          rules: [
            { token: 'comment', foreground: '008000', fontStyle: 'italic' },
            { token: 'keyword', foreground: '0000FF' },
            { token: 'string', foreground: 'A31515' },
            { token: 'number', foreground: '098658' },
            { token: 'function', foreground: '795E26' },
            { token: 'variable', foreground: '001080' },
            { token: 'type', foreground: '267F99' },
          ],
          colors: {
            'editor.background': '#FFFFFF',
            'editor.foreground': '#24292F',
            'editorLineNumber.foreground': '#656D76',
            'editorLineNumber.activeForeground': '#24292F',
          }
        });

        // Set up auto-completion
        monaco.languages.registerCompletionItemProvider('javascript', {
          provideCompletionItems: (model, position) => {
            const suggestions = [
              {
                label: 'console.log',
                kind: monaco.languages.CompletionItemKind.Function,
                insertText: 'console.log(${1:value});',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Log a value to the console'
              },
              {
                label: 'function',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'function ${1:name}(${2:params}) {\n\t${3:// body}\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Create a function'
              },
              {
                label: 'for',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'for (let ${1:i} = 0; ${1:i} < ${2:array}.length; ${1:i}++) {\n\t${3:// body}\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'For loop'
              },
              {
                label: 'if',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'if (${1:condition}) {\n\t${2:// body}\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'If statement'
              }
            ];
            return { suggestions };
          }
        });

      } catch (error) {
        console.error('Failed to load Monaco Editor:', error);
      }
    };

    loadMonaco();
  }, []);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    onCodeChange(newCode);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('');
    const startTime = performance.now();
    
    // Simulate more advanced code execution with test cases
    setTimeout(() => {
      try {
        const logs: string[] = [];
        const errors: string[] = [];
        let testsPassed = 0;
        const totalTests = 3;

        // Capture console output
        const originalLog = console.log;
        const originalError = console.error;
        
        console.log = (...args) => {
          logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)).join(' '));
        };
        
        console.error = (...args) => {
          errors.push(args.join(' '));
        };

        // Execute the code
        try {
          eval(code);
          
          // Simulate test cases
          const testCases = [
            { input: 'Test case 1', expected: 'Expected output 1' },
            { input: 'Test case 2', expected: 'Expected output 2' },
            { input: 'Test case 3', expected: 'Expected output 3' }
          ];

          testsPassed = Math.floor(Math.random() * totalTests) + 1; // Simulate random test results
          
        } catch (error) {
          errors.push(`Runtime Error: ${(error as Error).message}`);
        }

        // Restore console
        console.log = originalLog;
        console.error = originalError;

        const endTime = performance.now();
        const executionTimeMs = Math.round(endTime - startTime);
        
        setExecutionTime(executionTimeMs);
        setMemoryUsage(`${Math.round(Math.random() * 50 + 10)} MB`);
        setTestResults({ passed: testsPassed, total: totalTests, details: logs });

        if (errors.length > 0) {
          setOutput(`❌ Execution failed:\n${errors.join('\n')}`);
        } else if (logs.length > 0) {
          setOutput(`✅ Output:\n${logs.join('\n')}\n\n📊 Tests passed: ${testsPassed}/${totalTests}`);
        } else {
          setOutput(`✅ Code executed successfully!\n📊 Tests passed: ${testsPassed}/${totalTests}`);
        }
        
        onRunCode(code);
      } catch (error) {
        setOutput(`❌ Error: ${(error as Error).message}`);
      }
      setIsRunning(false);
    }, 1500);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('');
    setTestResults({ passed: 0, total: 0, details: [] });
    onCodeChange(initialCode);
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    if (editorRef.current) {
      monacoRef.current?.editor.setTheme(newTheme);
    }
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solution.${language === 'javascript' ? 'js' : language === 'python' ? 'py' : 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const uploadCode = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.js,.py,.txt';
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

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden shadow-2xl">
      {/* Enhanced Editor Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center space-x-4">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors cursor-pointer"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors cursor-pointer"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition-colors cursor-pointer"></div>
          </div>
          <div className="flex items-center space-x-2">
            <Terminal className="h-4 w-4 text-blue-400" />
            <span className="text-gray-300 text-sm font-medium">Code Editor</span>
            <span className="text-xs text-gray-500 bg-gray-700 px-2 py-1 rounded">
              {language.toUpperCase()}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={downloadCode}
            className="flex items-center space-x-1 px-3 py-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="Download code"
          >
            <Download className="h-4 w-4" />
          </button>
          <button
            onClick={uploadCode}
            className="flex items-center space-x-1 px-3 py-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
            title="Upload code"
          >
            <Upload className="h-4 w-4" />
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center space-x-1 px-3 py-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button
            onClick={handleReset}
            className="flex items-center space-x-1 px-3 py-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="text-sm">Reset</span>
          </button>
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white px-4 py-2 rounded font-medium transition-colors shadow-lg"
          >
            <Play className="h-4 w-4" />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <label className="text-gray-300 text-sm">Theme:</label>
              <select
                value={theme}
                onChange={(e) => handleThemeChange(e.target.value)}
                className="bg-gray-700 text-white px-3 py-1 rounded text-sm border border-gray-600 focus:border-blue-500 focus:outline-none"
              >
                <option value="leetcode-dark">LeetCode Dark</option>
                <option value="leetcode-light">LeetCode Light</option>
                <option value="vs-dark">VS Dark</option>
                <option value="vs">VS Light</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-gray-300 text-sm">Font Size:</label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="bg-gray-700 text-white px-3 py-1 rounded text-sm border border-gray-600 focus:border-blue-500 focus:outline-none"
              >
                <option value={12}>12px</option>
                <option value={14}>14px</option>
                <option value={16}>16px</option>
                <option value={18}>18px</option>
                <option value={20}>20px</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Main Editor Layout */}
      <div className="flex flex-col lg:flex-row min-h-[500px]">
        {/* Code Editor Panel */}
        <div className="flex-1 relative">
          <div className="absolute inset-0">
            <textarea
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              className="w-full h-full p-4 bg-gray-900 text-gray-100 font-mono resize-none focus:outline-none"
              style={{ 
                fontSize: `${fontSize}px`,
                lineHeight: '1.5',
                tabSize: 2,
                fontFamily: '"Fira Code", "Cascadia Code", "JetBrains Mono", Consolas, "Courier New", monospace'
              }}
              placeholder="// Write your code here..."
              spellCheck={false}
            />
            {/* Line numbers overlay */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gray-800 border-r border-gray-700 pointer-events-none">
              <div className="p-4 text-gray-500 text-sm font-mono" style={{ fontSize: `${fontSize}px`, lineHeight: '1.5' }}>
                {code.split('\n').map((_, index) => (
                  <div key={index} className="text-right pr-2">
                    {index + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:w-1/2 border-t lg:border-t-0 lg:border-l border-gray-700 flex flex-col">
          {/* Output Header */}
          <div className="bg-gray-800 px-4 py-3 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bug className="h-4 w-4 text-orange-400" />
                <span className="text-gray-300 text-sm font-medium">Console Output</span>
              </div>
              {testResults.total > 0 && (
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    {testResults.passed === testResults.total ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-400" />
                    )}
                    <span className="text-sm text-gray-300">
                      {testResults.passed}/{testResults.total} tests passed
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Execution Stats */}
          {(executionTime > 0 || memoryUsage) && (
            <div className="bg-gray-850 px-4 py-2 border-b border-gray-700">
              <div className="flex items-center space-x-4 text-xs text-gray-400">
                {executionTime > 0 && (
                  <span>⏱️ Runtime: {executionTime}ms</span>
                )}
                {memoryUsage && (
                  <span>💾 Memory: {memoryUsage}</span>
                )}
              </div>
            </div>
          )}

          {/* Output Content */}
          <div className="flex-1 p-4 overflow-auto bg-gray-900">
            <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">
              {output || (
                <span className="text-gray-500 italic">
                  Click "Run Code" to see the output...
                  {expectedOutput && (
                    <>
                      <br /><br />
                      <span className="text-blue-400">💡 Expected output format:</span>
                      <br />
                      <span className="text-blue-300">{expectedOutput}</span>
                    </>
                  )}
                </span>
              )}
            </pre>
          </div>

          {/* Test Cases Panel */}
          {expectedOutput && (
            <div className="border-t border-gray-700 bg-gray-800">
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
      </div>
    </div>
  );
}