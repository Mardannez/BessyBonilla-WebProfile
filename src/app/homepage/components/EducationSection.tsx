"use client";

import React, { useEffect, useRef } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

export default function EducationSection() {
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
      id="education"
      ref={sectionRef}
      className="py-24 md:py-32 bg-surface"
      aria-label="Formación académica y cursos"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal max-w-2xl mb-16">
          <span className="section-label">Formación y cursos</span>
          <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
            Fundamentos sólidos,
            <span className="text-accent"> aprendizaje continuo</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Academic education */}
          <div className="reveal space-y-5">
            <h3 className="text-[13px] font-700 text-text-muted uppercase tracking-widest mb-6">
              Educación académica
            </h3>

            {profile?.education?.map((edu, i) => (
              <div
                key={i}
                className="card-base p-7 flex gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
                  <Icon
                    name="AcademicCapIcon"
                    size={22}
                    variant="outline"
                    className="text-white"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-700 text-accent uppercase tracking-wider">
                    {edu?.type}
                  </span>
                  <h4 className="font-display text-[17px] font-700 text-primary mt-1 leading-tight">
                    {edu?.degree}
                  </h4>
                  <p className="text-text-secondary text-[14px] font-500 mt-1">
                    {edu?.institution}
                  </p>
                  <p className="text-text-muted text-[13px] font-500 mt-1">{edu?.period}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Courses */}
          <div className="reveal space-y-5">
            <h3 className="text-[13px] font-700 text-text-muted uppercase tracking-widest mb-6">
              Cursos y diplomados
            </h3>

            {profile?.courses?.map((course, i) => (
              <div
                key={i}
                className="card-base p-7 flex items-start gap-5 group hover:border-accent/30 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent-light flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Icon
                    name="BookOpenIcon"
                    size={20}
                    variant="outline"
                    className="text-accent"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-display text-[16px] font-700 text-primary leading-tight">
                    {course?.name}
                  </h4>
                  <p className="text-text-secondary text-[14px] font-500 mt-1">
                    {course?.institution}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Icon
                      name="CalendarIcon"
                      size={13}
                      variant="outline"
                      className="text-text-muted"
                    />
                    <span className="text-text-muted text-[12px] font-500">{course?.date}</span>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}

            {/* Continuous learning note */}
            <div className="p-5 bg-accent/5 border border-accent/20 rounded-2xl flex items-start gap-3">
              <Icon
                name="LightBulbIcon"
                size={18}
                variant="outline"
                className="text-accent flex-shrink-0 mt-0.5"
              />
              <p className="text-[13px] text-text-secondary leading-relaxed">
                Comprometida con el aprendizaje continuo en análisis de datos, BI y tecnologías cloud para mantenerse actualizada en las mejores prácticas del sector.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}