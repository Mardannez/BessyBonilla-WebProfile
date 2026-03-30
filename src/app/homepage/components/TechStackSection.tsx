"use client";

import React, { useEffect, useRef } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

const categoryIcons: Record<string, string> = {
  "BI & Visualización": "ChartBarIcon",
  "Bases de Datos": "CircleStackIcon",
  "Cloud & Pipelines": "CloudIcon",
  "Productividad & Automatización": "TableCellsIcon",
  "Desarrollo": "CodeBracketIcon",
};

export default function TechStackSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll<HTMLElement>(".tech-item");
            items.forEach((item, i) => {
              setTimeout(() => {
                item.style.opacity = "1";
                item.style.transform = "translateY(0)";
              }, i * 50);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="techstack"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white"
      aria-label="Herramientas y tecnologías"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="section-label">Stack tecnológico</span>
          <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
            Herramientas de
            <span className="text-accent"> clase profesional</span>
          </h2>
          <p className="text-text-secondary text-[16px] leading-relaxed mt-4">
            Dominio práctico de las herramientas más demandadas en roles de análisis de datos y Business Intelligence.
          </p>
        </div>

        {/* Tech categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.techStack.map((category, ci) => (
            <div
              key={ci}
              className="p-7 bg-surface border border-border rounded-3xl hover:border-accent/30 hover:shadow-card transition-all duration-300 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent-light flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Icon
                    name={(categoryIcons[category.category] || "CpuChipIcon") as "CloudIcon"}
                    size={18}
                    variant="outline"
                    className="text-accent"
                  />
                </div>
                <h3 className="text-[13px] font-700 text-text-secondary uppercase tracking-wider">
                  {category.category}
                </h3>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool, ti) => (
                  <span
                    key={ti}
                    className="tech-item tech-pill"
                    style={{
                      opacity: 0,
                      transform: "translateY(8px)",
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency note */}
        <div className="mt-12 p-6 bg-surface border border-border rounded-3xl flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0">
            <Icon name="InformationCircleIcon" size={18} variant="outline" className="text-accent" />
          </div>
          <p className="text-[14px] text-text-secondary leading-relaxed">
            <span className="font-700 text-primary">Uso profesional comprobado</span> en entornos corporativos reales. Todas las herramientas han sido aplicadas en proyectos de análisis de datos, reportería y automatización durante más de 12 años de carrera.
          </p>
        </div>
      </div>
    </section>
  );
}