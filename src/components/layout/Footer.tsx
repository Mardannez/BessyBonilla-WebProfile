import React from "react";
import AppLogo from "@/components/ui/AppLogo";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-white py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo + name */}
        <div className="flex items-center gap-2">
          <AppLogo size={28} />
          <span className="font-display text-[14px] font-600 text-primary tracking-tight">
            Bessy Bonilla
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href="#about"
            className="text-[13px] font-500 text-text-muted hover:text-primary transition-colors"
          >
            Sobre mí
          </a>
          <a
            href="#experience"
            className="text-[13px] font-500 text-text-muted hover:text-primary transition-colors"
          >
            Experiencia
          </a>
          <a
            href="#contact"
            className="text-[13px] font-500 text-text-muted hover:text-primary transition-colors"
          >
            Contacto
          </a>
        </div>

        {/* Copyright */}
        <p className="text-[12px] font-500 text-text-muted">
          © {year} Bessy Yadira Bonilla Garcia
        </p>
      </div>
    </footer>
  );
}