"use client";

import React, { useEffect, useRef } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

export default function ReferencesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll<HTMLElement>(".ref-card");
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="references"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white"
      aria-label="Referencias profesionales"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="section-label">Referencias profesionales</span>
          <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
            Respaldo de
            <span className="text-accent"> líderes del sector</span>
          </h2>
          <p className="text-text-secondary text-[16px] leading-relaxed mt-4">
            Profesionales de alto nivel que pueden validar la trayectoria, capacidades y resultados de trabajo de Bessy.
          </p>
        </div>

        {/* Reference cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {profile?.references?.map((ref, i) => (
            <div
              key={i}
              className="ref-card bg-primary rounded-3xl p-8 relative overflow-hidden group"
              style={{
                opacity: 0,
                transform: "translateY(24px)",
                transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {/* Decorative blob */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity"
                style={{ background: "radial-gradient(circle, #0EA5E9 0%, transparent 70%)" }}
              />

              <div className="relative z-10">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-6">
                  <Icon
                    name="UserIcon"
                    size={26}
                    variant="outline"
                    className="text-white/70"
                  />
                </div>

                {/* Info */}
                <h3 className="font-display text-[18px] font-700 text-white leading-tight">
                  {ref?.name}
                </h3>
                <p className="text-accent text-[13px] font-600 mt-1">{ref?.role}</p>
                <p className="text-white/50 text-[13px] font-500 mt-0.5">{ref?.company}</p>

                {/* Divider */}
                <div className="w-8 h-[2px] bg-accent/40 my-5" />

                {/* Contact note */}
                <p className="text-white/40 text-[12px] font-500 leading-snug">
                  Contacto disponible a solicitud del empleador
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy note */}
        <div className="flex items-start gap-3 p-5 bg-surface border border-border rounded-2xl max-w-2xl">
          <Icon
            name="ShieldCheckIcon"
            size={18}
            variant="outline"
            className="text-accent flex-shrink-0 mt-0.5"
          />
          <p className="text-[13px] text-text-secondary leading-relaxed">
            <span className="font-700 text-primary">Privacidad garantizada.</span> Por motivos de privacidad, los datos de contacto de las referencias no se publican en esta web. Están disponibles a solicitud durante el proceso de selección.
          </p>
        </div>
      </div>
    </section>
  );
}