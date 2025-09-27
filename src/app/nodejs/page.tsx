"use client";

import { useState } from "react";
import CodeEditor from "../componets/codeEditor"; // adjust path

const questions = [
  {
    question: "What is the event loop in Node.js?",
    answer: [
      "The event loop allows Node.js to perform non-blocking I/O operations by offloading tasks to the system kernel whenever possible.",
      "It continuously checks the call stack and callback queue to decide what to execute next.",
    ],
    code: `console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");`,
  },
  {
    question: "How to add two numbers in Node.js?",
    answer: [
      "You can declare two variables and add them together.",
      "Use console.log() to print the result.",
    ],
    code: `const a = 5;
const b = 5;
const ans = a + b;
console.log(ans);`,
  },
];

export default function NodeJsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [exampleIndex, setExampleIndex] = useState<number | null>(null);

  const toggleAnswer = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
    setExampleIndex(null); // close example when toggling
  };

  const toggleExample = (index: number) => {
    setExampleIndex(exampleIndex === index ? null : index);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Node.js Interview Questions</h1>
      <ul className="space-y-4">
        {questions.map((q, index) => (
          <li key={index} className="border rounded-lg p-4 shadow">
            {/* Question */}
            <button
              onClick={() => toggleAnswer(index)}
              className="w-full text-left font-semibold"
            >
              {index + 1}. {q.question}
            </button>

            {/* Answers */}
            {openIndex === index && (
              <>
                <ul className="list-disc pl-6 mt-2 text-gray-700">
                  {q.answer.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                {/* Example button */}
                <button
                  onClick={() => toggleExample(index)}
                  className="mt-3 px-3 py-1 bg-green-600 text-white rounded shadow"
                >
                  {exampleIndex === index ? "Hide Example" : "Show Example"}
                </button>

                {/* Code editor */}
                {exampleIndex === index && q.code && (
                  <CodeEditor initialCode={q.code} />
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
