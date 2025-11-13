import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import AdvancedCodeEditor from './AdvancedCodeEditor';

interface CodeEditorDemoProps {
  onBack?: () => void;
}

export default function CodeEditorDemo({ onBack }: CodeEditorDemoProps) {
  const [code, setCode] = useState('');

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };

  const handleRunCode = (executedCode: string) => {
    console.log('Code executed:', executedCode);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {onBack && (
              <button
                onClick={onBack}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
            )}
            <div>
              <h1 className="text-2xl font-bold text-white">Advanced Code Editor Demo</h1>
              <p className="text-gray-400 text-sm">
                Multi-language support with integrated terminal
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6 bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-white font-bold text-lg mb-3">Features</h2>
          <ul className="text-gray-300 space-y-2">
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Multi-language support: JavaScript, Python, Java, C++, C</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Monaco Editor with syntax highlighting and IntelliSense</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Integrated terminal for code execution output</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Code formatting, auto-completion, and bracket matching</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Download/Upload code files</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Customizable themes and font sizes</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-2">✓</span>
              <span>Keyboard shortcut: Ctrl/Cmd + Enter to run code</span>
            </li>
          </ul>
        </div>

        <div className="h-[800px]">
          <AdvancedCodeEditor
            initialCode="// Select a language from the dropdown and start coding!"
            onCodeChange={handleCodeChange}
            onRunCode={handleRunCode}
          />
        </div>
      </div>
    </div>
  );
}
