"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wallet, Sparkles, Shield } from "lucide-react";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Calendar", href: "/events" },
    { name: "Salon", href: "/salon" },
    { name: "Incubator", href: "/incubator" },
    { name: "Journal", href: "/library" },
    { name: "Library", href: "/library" },
    { name: "Concierge", href: "/intelligence", icon: true },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Determine if we should show the solid background
  const showSolidBackground = pathname !== "/" || scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${showSolidBackground
          ? "bg-sym-dark/95 backdrop-blur-md py-4 border-white/5 shadow-lg"
          : "bg-transparent py-6 border-transparent"
          }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center relative">
          {/* Left: Logo */}
          <div className="flex items-center z-[60] gap-4">
            <Link
              href="/"
              className="font-serif text-xl md:text-2xl tracking-widest text-sym-cream uppercase font-bold hover:text-sym-gold transition-colors relative"
            >
              Crimson
            </Link>
          </div>

          {/* Center: Desktop Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 font-medium whitespace-nowrap flex items-center gap-1 group relative ${link.icon
                  ? "text-sym-gold hover:text-white"
                  : "text-sym-cream/80 hover:text-sym-gold"
                  }`}
              >
                {link.icon && (
                  <Sparkles size={12} className="group-hover:animate-pulse" />
                )}
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Right: Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/grandmaster"
              className="text-white/20 hover:text-red-500 transition-colors transform hover:scale-110"
              title="Grandmaster Console"
            >
              <Shield size={16} />
            </Link>

            <Link
              href="/wallet"
              className="text-sym-cream/60 hover:text-sym-gold transition-colors transform hover:scale-110"
              title="Member Pass"
            >
              <Wallet size={20} />
            </Link>

            <Link
              href="/directory"
              className="text-xs uppercase tracking-widest text-sym-cream/60 hover:text-sym-gold transition-colors"
            >
              Login
            </Link>
            <Link
              href="/apply"
              className="btn-shine bg-sym-gold text-sym-dark px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-sym-cream transition-colors duration-300 shadow-[0_0_15px_rgba(197,160,89,0.2)]"
            >
              Request Candidacy
            </Link>
          </div>

          {/* Mobile Toggle Button (Highest Z-Index) */}
          <button
            className="md:hidden text-sym-cream z-[60] focus:outline-none relative w-8 h-8 flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <div className="relative w-6 h-6">
              <span
                className={`absolute left-0 w-full h-px bg-current transform transition-all duration-300 ${mobileMenuOpen ? "top-3 rotate-45" : "top-2"
                  }`}
              />
              <span
                className={`absolute left-0 w-full h-px bg-current transform transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : "top-3"
                  }`}
              />
              <span
                className={`absolute left-0 w-full h-px bg-current transform transition-all duration-300 ${mobileMenuOpen ? "top-3 -rotate-45" : "top-4"
                  }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-sym-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${mobileMenuOpen
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible translate-y-4"
          }`}
      >
        <div className="flex flex-col items-center gap-6 w-full">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMobileMenu}
              className={`font-serif text-3xl transition-all duration-500 italic flex items-center gap-2 transform ${mobileMenuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
                } ${link.icon ? "text-sym-gold" : "text-sym-cream hover:text-sym-gold"}`}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {link.icon && <Sparkles size={24} />}
              {link.name}
            </Link>
          ))}

          <Link
            href="/wallet"
            onClick={closeMobileMenu}
            className={`font-serif text-3xl text-sym-cream hover:text-sym-gold transition-all duration-500 italic flex items-center gap-2 transform ${mobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
            style={{ transitionDelay: `${navLinks.length * 50}ms` }}
          >
            Member Pass <Wallet size={24} />
          </Link>

          <Link
            href="/grandmaster"
            onClick={closeMobileMenu}
            className={`font-serif text-xl text-red-900 hover:text-red-500 transition-all duration-500 italic flex items-center gap-2 transform ${mobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
            style={{ transitionDelay: `${(navLinks.length + 1) * 50}ms` }}
          >
            <Shield size={20} /> Admin Console
          </Link>

          <div
            className={`h-px w-12 bg-sym-gold/50 my-4 transform transition-all duration-500 ${mobileMenuOpen ? "scale-100" : "scale-0"
              }`}
            style={{ transitionDelay: "400ms" }}
          ></div>

          <div
            className={`flex flex-col gap-4 transform transition-all duration-500 ${mobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
            style={{ transitionDelay: "500ms" }}
          >
            <Link
              href="/directory"
              onClick={closeMobileMenu}
              className="text-sm uppercase tracking-widest text-sym-cream/60 hover:text-sym-gold text-center"
            >
              Login
            </Link>
            <Link
              href="/apply"
              onClick={closeMobileMenu}
              className="btn-shine bg-sym-gold text-sym-dark px-10 py-4 text-sm uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(197,160,89,0.3)] hover:scale-105 transition-transform duration-300"
            >
              Request Candidacy
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
