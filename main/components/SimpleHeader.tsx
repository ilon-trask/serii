"use client";
import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

export function SimpleHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative top-0 w-full z-50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl text-gray-900">Logo</span>
          </div>

          <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            {[
              { href: "#features", text: "Features" },
              { href: "#testimonials", text: "Testimonials" },
              { href: "#download", text: "Download" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                {item.text}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4"></div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a
              href="#features"
              className="block text-gray-700 hover:text-gray-900"
            >
              Features
            </a>
            <a
              href="#use-cases"
              className="block text-gray-700 hover:text-gray-900"
            >
              Use Cases
            </a>
            <a
              href="#pricing"
              className="block text-gray-700 hover:text-gray-900"
            >
              Pricing
            </a>
            <a
              href="#resources"
              className="block text-gray-700 hover:text-gray-900"
            >
              Resources
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
