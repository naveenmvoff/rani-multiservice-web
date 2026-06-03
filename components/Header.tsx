"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP_LINKS } from "@/lib/constants";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/study-abroad", label: "Study Abroad", disabledOn: ["/work-abroad", "/jobs", "/visa-consultancy"] },
  { href: "/work-abroad", label: "Work Abroad", disabledOn: ["/study-abroad"] },
  { href: "/visa-consultancy", label: "Visa Consultancy", disabledOn: ["/", "/study-abroad", "/contact", "/about"] },
  { href: "/jobs", label: "Jobs", disabledOn: ["/", "/study-abroad", "/contact"] },
  { href: "/about", label: "About Us", disabledOn: ["/study-abroad", "/work-abroad", "/jobs", "/visa-consultancy"] },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-navy/10 ${scrolled ? "bg-cream/95 backdrop-blur-md shadow-[0_4px_24px_rgba(6,78,59,0.08)] py-4" : "bg-cream py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center z-50 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/Rani Logo.png"
            alt="Rani Multi Services Logo"
            width={64}
            height={64}
            className="object-contain w-16 h-16"
            style={{
              mixBlendMode: "multiply",
              filter: "brightness(1.15) contrast(1.05)",
            }}
          />
        </Link>

        {/* Right side: Nav + Consult Now */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {LINKS.map(link => {
              const isActive = pathname === link.href;
              const isDisabled = Array.isArray(link.disabledOn)
                ? link.disabledOn.includes(pathname)
                : link.disabledOn === pathname;
              if (isDisabled) return null;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm uppercase tracking-widest font-medium transition-colors hover:text-gold ${isActive ? "text-gold" : "text-gray-700"}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Consult Now CTA — only on service pages */}
          {(pathname === "/study-abroad" || pathname === "/work-abroad" || pathname ==="/jobs" || pathname === "/visa-consultancy") && (
            <a
              href={
                pathname === "/study-abroad"
                  ? WHATSAPP_LINKS.studyAbroadConsult
                  : WHATSAPP_LINKS.workAbroadConsult
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-white text-sm font-bold uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-yellow-600 transition-colors duration-200 shadow-md"
            >
              Consult Now
            </a>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-700 z-50 relative p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-cream border-t border-navy/10 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col py-6 px-6 gap-6">
              {LINKS.map(link => {
                const isDisabled = Array.isArray(link.disabledOn)
                  ? link.disabledOn.includes(pathname)
                  : link.disabledOn === pathname;
                if (isDisabled) return null;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg uppercase tracking-wider font-medium ${pathname === link.href ? "text-gold" : "text-gray-700"} hover:text-gold transition-colors`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              {(pathname === "/study-abroad" || pathname === "/work-abroad" || pathname ==="/jobs" || pathname === "/visa-consultancy") && (
                <a
                  href={
                    pathname === "/study-abroad"
                      ? WHATSAPP_LINKS.studyAbroadConsult
                      : WHATSAPP_LINKS.workAbroadConsult
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-gold text-white text-base font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-yellow-600 transition-colors duration-200 shadow-md"
                >
                  Consult Now
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
