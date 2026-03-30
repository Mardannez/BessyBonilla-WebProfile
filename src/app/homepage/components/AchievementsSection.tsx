"use client";

import React, { useEffect, useRef } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

const iconMap: Record<string, string> = {
  CircleStackIcon: "CircleStackIcon",
  BoltIcon: "BoltIcon",
  ChartBarIcon: "ChartBarIcon",
  StarIcon: "StarIcon",
  ArrowsRightLeftIcon: "ArrowsRightLeftIcon",
  UsersIcon: "UsersIcon",
};

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll<HTMLElement>(".achievement-card");
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0) rotate(0deg)";
              }, i * 100);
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
      id="achievements"
      ref={sectionRef}
      className="py-24 md:py-32 bg-surface"
      aria-label="Logros destacados"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="section-label">Logros destacados</span>
          <h2 className="font-display text-4xl md:text-5xl font-800 text-primary tracking-tight leading-[1.1] mt-3">
            Resultados que
            <span className="text-accent"> hablan por sí solos</span>
          </h2>
          <p className="text-text-secondary text-[16px] leading-relaxed mt-4">
            Hitos profesionales que demuestran capacidad para generar impacto real con datos y soluciones analíticas.
          </p>
        </div>

        {/* Bento achievement grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.achievements.map((achievement, i) => {
            const isWide = achievement.span === "wide";
            const isDark = i === 0 || i === 5;

            return (
              <div
                key={i}
                className={`achievement-card card-base p-8 transition-all duration-300 ${
                  isWide ? "lg:col-span-2" : ""
                } ${
                  isDark
                    ? "!bg-primary border-primary text-white" :"bg-white"
                }`}
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease",
                }}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                    isDark ? "bg-white/10" : "bg-accent-light"
                  }`}
                >
                  <Icon
                    name={iconMap[achievement.icon] as "BoltIcon"}
                    size={22}
                    variant="outline"
                    className={isDark ? "text-accent" : "text-accent"}
                  />
                </div>

                {/* Content */}
                <h3
                  className={`font-display text-[18px] font-700 leading-tight mb-3 ${
                    isDark ? "text-white" : "text-primary"
                  }`}
                >
                  {achievement.title}
                </h3>
                <p
                  className={`text-[14px] leading-relaxed ${
                    isDark ? "text-white/60" : "text-text-secondary"
                  }`}
                >
                  {achievement.description}
                </p>

                {/* Accent line bottom */}
                <div
                  className={`mt-6 h-[2px] w-12 rounded-full ${
                    isDark ? "bg-accent" : "bg-accent/30"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}