"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo / Title */}
        <h2 className="text-xl font-bold">Interview Preparation AI</h2>

        {/* Desktop menu */}
        <nav className="hidden md:flex space-x-6">
             <Link
            href="/angular"
            className={`px-3 py-2 rounded-lg transition ${
              pathname === "/angular" ? "bg-gray-700" : "hover:bg-gray-700"
            }`}
          >
            Angular
          </Link>
          <Link
            href="/nodejs"
            className={`px-3 py-2 rounded-lg transition ${
              pathname === "/nodejs" ? "bg-gray-700" : "hover:bg-gray-700"
            }`}
          >
            Node.js
          </Link>
          <Link
            href="/postgresql"
            className={`px-3 py-2 rounded-lg transition ${
              pathname === "/postgresql" ? "bg-gray-700" : "hover:bg-gray-700"
            }`}
          >
            PostgreSQL
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <nav className="md:hidden bg-gray-800 px-4 pb-4">
          <ul className="space-y-2">
             <li>
              <Link
                href="/angular"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg transition ${
                  pathname === "/angular" ? "bg-gray-700" : "hover:bg-gray-700"
                }`}
              >
                Angular
              </Link>
            </li>
            <li>
              <Link
                href="/nodejs"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg transition ${
                  pathname === "/nodejs" ? "bg-gray-700" : "hover:bg-gray-700"
                }`}
              >
                Node.js
              </Link>
            </li>
            <li>
              <Link
                href="/postgresql"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg transition ${
                  pathname === "/postgresql" ? "bg-gray-700" : "hover:bg-gray-700"
                }`}
              >
              PostgreSQL
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
