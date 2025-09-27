"use client";

import { useState } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism.css";

export default function CodeEditor({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState("");

  const runCode = () => {
    const newLogs: string[] = [];
    try {
      setError("");

      // capture console.log
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        newLogs.push(args.join(" "));
      };

      // eslint-disable-next-line no-eval
      eval(code);

      console.log = originalLog; // restore console.log
      setLogs(newLogs);
    } catch (err: any) {
      setLogs([]);
      setError("❌ Error: " + err.message);
    }
  };

  return (
    <div className="mt-4 border rounded-lg overflow-hidden">
      {/* Controls */}
      <div className="flex justify-end gap-2 p-2 bg-gray-100">
        <button
          onClick={runCode}
          className="px-3 py-1 bg-blue-600 text-white rounded shadow"
        >
          Run
        </button>
        <button
          onClick={() => {
            setCode(initialCode);
            setLogs([]);
            setError("");
          }}
          className="px-3 py-1 bg-gray-600 text-white rounded shadow"
        >
          Reset
        </button>
      </div>

      {/* Editor + Output */}
      <div className="flex flex-col md:flex-row">
        {/* Editor (70%) */}
        <div className="md:w-[70%] w-full border-r">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) =>
              Prism.highlight(code, Prism.languages.javascript, "javascript")
            }
            padding={12}
            className="font-mono text-sm bg-gray-50 min-h-[200px]"
          />
        </div>

        {/* Output (30%) */}
        <div className="md:w-[30%] w-full bg-gray-900 text-sm p-3 overflow-auto min-h-[200px]">
          {logs.length > 0 &&
            logs.map((line, i) => (
              <pre key={i} className="text-green-300 whitespace-pre-wrap">
                {line}
              </pre>
            ))}
          {error && <pre className="text-red-400 whitespace-pre-wrap">{error}</pre>}
          {!logs.length && !error && (
            <span className="text-gray-400">Output will appear here...</span>
          )}
        </div>
      </div>
    </div>
  );
}
