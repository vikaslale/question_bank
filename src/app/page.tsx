// "use client";

// import { useState, useEffect } from "react";
// import { useRouter, useParams } from "next/navigation";

// const data: Record<string, { question: string; answer: string }[]> = {
//   "node-js": [
//     {
//       question: "What is the event loop in Node.js?",
//       answer:
//         "The event loop allows Node.js to perform non-blocking I/O operations by offloading tasks to the system kernel whenever possible.",
//     },
//     {
//       question: "What is the difference between setImmediate and process.nextTick?",
//       answer:
//         "process.nextTick() runs before the next event loop iteration, while setImmediate() runs after the current event loop cycle completes.",
//     },
//   ],
//   angular: [
//     {
//       question: "What are Angular directives?",
//       answer:
//         "Directives are special markers in Angular templates that extend HTML by adding new behavior to elements.",
//     },
//     {
//       question: "What is the difference between Angular service and factory?",
//       answer:
//         "Services are singletons used for business logic and dependency injection. Factories create objects dynamically and return them.",
//     },
//   ],
// };

// const formatTitle = (slug: string) =>
//   slug.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase());

// export default function InterviewPrep() {
//   const router = useRouter();
//   const params = useParams<{ category?: string }>();

//   const [activeCategory, setActiveCategory] = useState<string>("node-js");
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   useEffect(() => {
//     if (params?.category) {
//       setActiveCategory(params.category);
//     }
//   }, [params?.category]);

//   const toggle = (index: number) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen">
//       {/* Sidebar */}
//       <aside className="w-full md:w-64 bg-gray-800 text-white p-4">
//         <h2 className="text-lg font-bold mb-4">Categories</h2>
//         <ul className="space-y-2">
//           {Object.keys(data).map((category) => (
//             <li key={category}>
//               <button
//                 onClick={() => {
//                   router.push(`/${category}`);
//                   setOpenIndex(null);
//                 }}
//                 className={`w-full text-left px-3 py-2 rounded-md ${
//                   activeCategory === category
//                     ? "bg-gray-600"
//                     : "hover:bg-gray-700"
//                 }`}
//               >
//                 {formatTitle(category)}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-4 md:p-6 bg-gray-50">
//         <h1 className="text-2xl font-bold mb-4">
//           {formatTitle(activeCategory)} Interview Questions
//         </h1>

//         {data[activeCategory]?.map((item, index) => (
//           <div
//             key={index}
//             className="mb-3 border rounded-lg shadow-sm bg-white"
//           >
//             <button
//               onClick={() => toggle(index)}
//               className="w-full text-left p-3 font-semibold bg-gray-100 hover:bg-gray-200 rounded-t-lg"
//             >
//               {`${index + 1}. ${item.question}`}
//             </button>
//             {openIndex === index && (
//               <div className="p-3 text-gray-700">{item.answer}</div>
//             )}
//           </div>
//         ))}
//       </main>
//     </div>
//   );
// }
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/nodejs");
}
