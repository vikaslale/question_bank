"use client";

import { useState } from "react";

const questions = [
  {
    question: "What is the event loop in Postgresql?",
    answer: [
      "The event loop allows Node.js to perform non-blocking I/O operations by offloading tasks to the system kernel whenever possible.",
      "It continuously checks the call stack and callback queue to decide what to execute next."
    ],
  },
  {
    question: "What are streams in Node.js?",
    answer: [
      "Streams are objects that let you read data from a source or write data to a destination in a continuous manner.",
      "There are four types of streams: Readable, Writable, Duplex, and Transform."
    ],
  },
  {
    question: "What is middleware in Express.js?",
    answer: [
      "Middleware are functions that have access to the request and response objects.",
      "They can modify request/response objects, execute code, or end the request-response cycle.",
       "Middleware are functions that have access to the request and response objects.",
    ],
  },
];

export default function PostgreSqlPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAnswer = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Postgresql Interview Questions</h1>
      <ul className="space-y-4">
        {questions.map((q, index) => (
          <li key={index} className="border rounded-lg p-4 shadow">
            <button
              onClick={() => toggleAnswer(index)}
              className="w-full text-left font-semibold"
            >
              {index + 1}. {q.question}
            </button>
            {openIndex === index && (
              <ul className="list-disc pl-6 mt-2 text-gray-700">
                {q.answer.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
