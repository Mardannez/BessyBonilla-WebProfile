"use client";

import React, { useEffect, useRef } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.classList.remove("hidden-start");
          }
        });
      },
      { threshold: 0.15 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal") ?? [];
    reveals.forEach((el) => {
      el.classList.add("hidden-start");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white"
      aria-label="Sobre mí"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 xl:gap-24 items-center">
          {/* Left: Visual card */}
          <div className="reveal space-y-6">
            {/* Profile card */}
            <div className="relative bg-primary rounded-4xl p-10 overflow-hidden">
              {/* Decorative gradient */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
                style={{ background: "radial-gradient(circle, #0EA5E9 0%, transparent 70%)" }}
              />

              <div className="relative z-10 space-y-8">
                {/* Avatar placeholder */}
                <div className="w-20 h-20 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center">
                  <Icon name="UserCircleIcon" size={40} variant="outline" className="text-accent" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-700 text-white leading-tight">
                    {profile.name}
                  </h3>
                  <p className="text-accent text-[13px] font-600 mt-1">
                    Analista de Datos · BI · Power BI
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {profile.about.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="bg-white/8 border border-white/10 rounded-2xl p-4"
                    >
                      <p className="font-display text-3xl font-800 text-white leading-none">
                        {h.value}
                      </p>
                      <p className="text-white/50 text-[11px] font-500 mt-1 leading-tight">
                        {h.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Remoto-ready", "Honduras", "Inglés B2"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 border border-white/15 text-white/70 text-[11px] font-600 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability badge */}
            <div className="flex items-center gap-3 p-4 bg-surface border border-border rounded-2xl">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
              <p className="text-[13px] font-600 text-text-secondary">
                Disponible para roles remotos a tiempo completo
              </p>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="space-y-8">
            <div className="reveal">
              <span className="section-label">Perfil profesional</span>
              <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
                Datos que cuentan historias.{" "}
                <span className="text-accent">Decisiones que generan impacto.</span>
              </h2>
            </div>

            <div className="reveal space-y-5">
              {profile.about.paragraphs.map((p, i) => (
                <p key={i} className="text-text-secondary text-[16px] leading-relaxed font-400">
                  {p}
                </p>
              ))}
            </div>

            {/* Key attributes */}
            <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  icon: "MagnifyingGlassIcon",
                  label: "Pensamiento analítico",
                  desc: "Transformo datos complejos en insights accionables",
                },
                {
                  icon: "PresentationChartBarIcon",
                  label: "Comunicación ejecutiva",
                  desc: "Presento resultados a audiencias técnicas y directivas",
                },
                {
                  icon: "CogIcon",
                  label: "Automatización",
                  desc: "Optimizo procesos para reducir trabajo manual repetitivo",
                },
                {
                  icon: "GlobeAltIcon",
                  label: "Trabajo remoto",
                  desc: "Experiencia en colaboración asíncrona y multifuncional",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 bg-surface rounded-2xl border border-border hover:border-accent/30 transition-all duration-200 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Icon
                      name={item.icon as "CogIcon"}
                      size={18}
                      variant="outline"
                      className="text-accent"
                    />
                  </div>
                  <div>
                    <p className="text-[13px] font-700 text-primary">{item.label}</p>
                    <p className="text-[12px] font-400 text-text-muted mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}