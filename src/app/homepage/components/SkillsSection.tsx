"use client";

import React, { useEffect, useRef } from "react";


// Skill category groupings for visual variety
const skillGroups = [
  {
    label: "Análisis & BI",
    skills: ["Análisis de datos", "Business Intelligence", "KPIs y Reportería", "Inteligencia comercial"],
    accent: true,
  },
  {
    label: "Herramientas principales",
    skills: ["Power BI", "SQL", "PL/SQL", "Azure", "Excel Avanzado"],
    accent: false,
  },
  {
    label: "Proceso & Datos",
    skills: ["Data Warehouse", "Automatización de procesos", "Preparación de datos", "Conciliación y control de información"],
    accent: false,
  },
  {
    label: "Negocio & Equipos",
    skills: ["Levantamiento de requerimientos", "Presentaciones gerenciales", "Capacitación de equipos"],
    accent: false,
  },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll<HTMLElement>(".skill-item");
            items.forEach((item, i) => {
              setTimeout(() => {
                item.style.opacity = "1";
                item.style.transform = "translateY(0)";
              }, i * 60);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 bg-surface"
      aria-label="Competencias clave"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="section-label">Competencias clave</span>
          <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
            Habilidades que
            <span className="text-accent"> generan valor</span>
          </h2>
          <p className="text-text-secondary text-[16px] leading-relaxed mt-4">
            Un conjunto de competencias técnicas y analíticas construidas a lo largo de más de 12 años trabajando con datos, procesos y equipos de negocio.
          </p>
        </div>

        {/* Asymmetric skill grid */}
        <div className="space-y-8">
          {skillGroups?.map((group, gi) => (
            <div key={gi} className="space-y-3">
              <p className="text-[11px] font-700 text-text-muted uppercase tracking-widest">
                {group?.label}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {group?.skills?.map((skill, si) => (
                  <span
                    key={si}
                    className={`skill-item skill-badge cursor-default ${
                      group?.accent && si === 0
                        ? "!bg-accent !text-white !border-accent hover:!bg-accent-dark" :""
                    }`}
                    style={{
                      opacity: 0,
                      transform: "translateY(12px)",
                      transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom summary bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "12+", label: "Años de experiencia" },
            { value: "5", label: "Empresas corporativas" },
            { value: "3+", label: "Sectores industriales" },
            { value: "16", label: "Competencias técnicas" },
          ]?.map((stat, i) => (
            <div
              key={i}
              className="p-5 bg-white rounded-3xl border border-border text-center shadow-card"
            >
              <p className="font-display text-3xl font-800 text-primary leading-none">
                {stat?.value}
              </p>
              <p className="text-text-muted text-[12px] font-500 mt-1.5">{stat?.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}