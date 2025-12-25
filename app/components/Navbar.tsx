"use client";

import { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { portfolioData } from "../data/portfolio";

export default function Navbar() {
  const { personal } = portfolioData;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      const delta = scrollY - lastScrollY.current;
      const threshold = 8;

      if (scrollY > 100 && delta > threshold) {
        setIsVisible(false);
      } else if (delta < -threshold) {
        setIsVisible(true);
      }

      lastScrollY.current = scrollY <= 0 ? 0 : scrollY;

      const offsets = navItems.map((item) => {
        const id = item.href.replace("#", "");
        const el = document.getElementById(id);
        if (!el) return { id, top: Number.POSITIVE_INFINITY };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top) };
      });

      const current = offsets.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      if (current.id) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      const headerOffset = 120;
      const rect = element.getBoundingClientRect();
      const offsetTop = rect.top + window.pageYOffset - headerOffset;

      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-transform duration-300 ease-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`mt-4 sm:mt-6 flex items-center justify-between rounded-3xl border border-white/10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 sm:px-6 lg:px-10 py-5 shadow-md transition-all duration-300 pointer-events-auto ${
            isScrolled ? "shadow-lg" : "shadow-md"
          }`}
        >
          {/* Logo / Name */}
          <button
            onClick={() => scrollToSection("#home")}
            className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform whitespace-nowrap"
          >
            {personal.name}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative pb-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-blue-700 dark:text-blue-300"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 mx-auto h-0.5 w-6 rounded-full bg-blue-600 dark:bg-blue-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-2xl border border-white/10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md py-3 px-4 pointer-events-auto">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`text-left text-sm font-medium py-2 rounded-lg transition-colors ${
                      isActive
                        ? "text-blue-700 dark:text-blue-300 bg-blue-50/80 dark:bg-blue-900/30"
                        : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
