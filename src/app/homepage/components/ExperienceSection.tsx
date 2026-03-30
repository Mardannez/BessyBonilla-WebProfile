"use client";

import React, { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeExp, setActiveExp] = useState<number | null>(null);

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
      { threshold: 0.1 }
    );

    const reveals = sectionRef?.current?.querySelectorAll(".reveal") ?? [];
    reveals?.forEach((el) => {
      el?.classList?.add("hidden-start");
      observer?.observe(el);
    });

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white"
      aria-label="Experiencia profesional"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal max-w-2xl mb-16">
          <span className="section-label">Trayectoria profesional</span>
          <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
            Más de 12 años
            <span className="text-accent"> creando valor con datos</span>
          </h2>
          <p className="text-text-secondary text-[16px] leading-relaxed mt-4">
            Una trayectoria sólida en empresas líderes de Honduras, con progresión desde desarrollo de software hasta arquitectura de datos y Business Intelligence.
          </p>
        </div>

        {/* Experience cards */}
        <div className="space-y-6">
          {profile?.experience?.map((exp, i) => (
            <div
              key={i}
              className="reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className={`card-base p-8 md:p-10 cursor-pointer border-l-4 transition-all duration-300 ${
                  activeExp === i
                    ? "border-l-accent shadow-card-hover"
                    : "border-l-border hover:border-l-accent/50"
                }`}
                onClick={() => setActiveExp(activeExp === i ? null : i)}
                role="button"
                aria-expanded={activeExp === i}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e?.key === "Enter" || e?.key === " ") {
                    setActiveExp(activeExp === i ? null : i);
                  }
                }}
              >
                {/* Card header */}
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                  {/* Company indicator */}
                  <div className="flex-shrink-0">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        activeExp === i ? "bg-accent" : "bg-surface"
                      }`}
                    >
                      <Icon
                        name="BuildingOfficeIcon"
                        size={22}
                        variant="outline"
                        className={activeExp === i ? "text-white" : "text-text-muted"}
                      />
                    </div>
                  </div>

                  {/* Role info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-display text-[19px] font-700 text-primary leading-tight">
                          {exp?.role}
                        </h3>
                        <p className="text-accent text-[14px] font-600 mt-0.5">
                          {exp?.company}
                          <span className="text-text-muted font-400 mx-1.5">·</span>
                          <span className="text-text-muted font-400">{exp?.location}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="px-3 py-1 bg-surface border border-border text-[11px] font-600 text-text-secondary rounded-full whitespace-nowrap">
                          {exp?.period}
                        </span>
                      </div>
                    </div>

                    {/* Type tag */}
                    <p className="text-[12px] font-500 text-text-muted mt-1">{exp?.type}</p>

                    {/* Expand/collapse toggle */}
                    <div className="flex items-center gap-1 mt-3 text-accent text-[13px] font-600">
                      <span>{activeExp === i ? "Ocultar detalles" : "Ver responsabilidades"}</span>
                      <Icon
                        name="ChevronDownIcon"
                        size={14}
                        variant="outline"
                        className={`transition-transform duration-300 ${
                          activeExp === i ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Expandable bullets */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    activeExp === i ? "max-h-[800px] opacity-100 mt-6" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-border pt-6 ml-0 md:ml-20">
                    <ul className="space-y-3">
                      {exp?.bullets?.map((bullet, bi) => (
                        <li key={bi} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                          <p className="text-text-secondary text-[14px] leading-relaxed">
                            {bullet}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total experience note */}
        <div className="reveal mt-10 flex items-center gap-4 p-5 bg-surface border border-border rounded-2xl max-w-xl">
          <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0">
            <Icon name="ClockIcon" size={18} variant="outline" className="text-accent" />
          </div>
          <p className="text-[14px] text-text-secondary font-500">
            <span className="font-700 text-primary">+12 años</span> de experiencia profesional continua en análisis de datos, inteligencia de negocios y sistemas.
          </p>
        </div>
      </div>
    </section>
  );
}