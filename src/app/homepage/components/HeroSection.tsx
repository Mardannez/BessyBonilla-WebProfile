"use client";

import React, { useEffect, useRef } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

/* ── Pie chart component ── */
interface PieSlice {
  label: string;
  value: number;
  color: string;
}

function PieChart({ slices }: { slices: PieSlice[] }) {
  const total = slices.reduce((s, d) => s + d.value, 0);
  const cx = 60;
  const cy = 60;
  const r = 48;
  const innerR = 28;

  let cumAngle = -Math.PI / 2;

  const paths = slices.map((slice) => {
    const angle = (slice.value / total) * 2 * Math.PI;
    const startAngle = cumAngle;
    const endAngle = cumAngle + angle;
    cumAngle = endAngle;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const ix1 = cx + innerR * Math.cos(startAngle);
    const iy1 = cy + innerR * Math.sin(startAngle);
    const ix2 = cx + innerR * Math.cos(endAngle);
    const iy2 = cy + innerR * Math.sin(endAngle);
    const largeArc = angle > Math.PI ? 1 : 0;

    const midAngle = startAngle + angle / 2;
    const labelR = r + 10;
    const lx = cx + labelR * Math.cos(midAngle);
    const ly = cy + labelR * Math.sin(midAngle);

    return {
      d: `M ${ix1} ${iy1} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix1} ${iy1} Z`,
      color: slice.color,
      label: slice.label,
      value: slice.value,
      lx,
      ly,
    };
  });

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      {paths.map((p) => (
        <path key={p.label} d={p.d} fill={p.color} opacity={0.9} />
      ))}
      {/* Center label */}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize={9} fontWeight="700" fill="#1e293b">
        12+
      </text>
      <text x={cx} y={cy + 7} textAnchor="middle" fontSize={6} fill="#64748b">
        años
      </text>
    </svg>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const blobs = heroRef.current.querySelectorAll<HTMLElement>(".parallax-blob");
      blobs.forEach((blob, i) => {
        const depth = (i + 1) * 0.3;
        blob.style.transform = `translate(${x * 30 * depth}px, ${y * 20 * depth}px)`;
      });
    };

    const el = heroRef.current;
    el?.addEventListener("mousemove", handleMouseMove);
    return () => el?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const industrySlices: PieSlice[] = [
    { label: "Telecom", value: 8, color: "#0EA5E9" },
    { label: "Medios/TV", value: 2.5, color: "#38BDF8" },
    { label: "Retail", value: 1.5, color: "#7DD3FC" },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen hero-gradient-bg overflow-hidden flex flex-col justify-center noise-overlay"
      aria-label="Hero - Bessy Bonilla Data Analyst"
    >
      {/* Atmospheric blobs */}
      <div
        className="parallax-blob absolute top-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full opacity-10 blur-3xl pointer-events-none transition-transform duration-700"
        style={{ background: "radial-gradient(circle, #0EA5E9 0%, transparent 70%)" }}
      />
      <div
        className="parallax-blob blob-animate absolute bottom-[-5%] left-[-8%] w-[400px] h-[400px] rounded-full opacity-8 blur-3xl pointer-events-none transition-transform duration-700"
        style={{ background: "radial-gradient(circle, #38BDF8 0%, transparent 70%)" }}
      />
      <div
        className="parallax-blob blob-animate-delay absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full opacity-5 blur-2xl pointer-events-none transition-transform duration-700"
        style={{ background: "radial-gradient(circle, #7DD3FC 0%, transparent 70%)" }}
      />

      {/* Grid overlay texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-[1fr_400px] gap-12 xl:gap-20 items-center">
          {/* Left: Main content */}
          <div className="space-y-8">
            {/* Label */}
            <div className="opacity-0 animate-fade-in-up animate-delay-100 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-accent" />
              <span className="section-label text-accent/80">
                Disponible para roles remotos
              </span>
            </div>

            {/* Main headline */}
            <div className="opacity-0 animate-fade-in-up animate-delay-200">
              <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-800 text-white leading-[1.05] tracking-tight">
                {profile.name.split(" ").slice(0, 2).join(" ")}
                <br />
                <span
                  className="text-accent"
                  style={{ textShadow: "0 0 60px rgba(14, 165, 233, 0.4)" }}
                >
                  {profile.name.split(" ").slice(2).join(" ")}
                </span>
              </h1>
            </div>

            {/* Title badges */}
            <div className="opacity-0 animate-fade-in-up animate-delay-300 flex flex-wrap gap-2">
              {["Data Analyst", "Business Intelligence", "Power BI", "SQL", "Azure"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-white/10 border border-white/20 text-white/80 text-[12px] font-600 rounded-full backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            {/* Subtitle */}
            <div className="opacity-0 animate-fade-in-up animate-delay-400">
              <p className="text-white/70 text-[16px] md:text-[17px] font-400 leading-relaxed max-w-xl">
                {profile.subtitle}
              </p>
            </div>

            {/* Value prop line */}
            <div className="opacity-0 animate-fade-in-up animate-delay-500">
              <div className="flex items-start gap-3 p-4 bg-white/8 border border-white/15 rounded-2xl backdrop-blur-sm max-w-xl">
                <div className="w-1 h-full min-h-[36px] bg-accent rounded-full flex-shrink-0" />
                <p className="text-white/80 text-[14px] font-500 leading-relaxed">
                  {profile.valueProposition}
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="opacity-0 animate-fade-in-up animate-delay-600 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("experience")}
                className="flex items-center gap-2 px-6 py-3.5 bg-white text-primary text-[14px] font-700 rounded-full hover:bg-accent hover:text-white transition-all duration-300 shadow-lg hover:shadow-accent group"
              >
                <Icon name="BriefcaseIcon" size={16} variant="outline" />
                Ver experiencia
                <Icon
                  name="ArrowRightIcon"
                  size={14}
                  variant="outline"
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="flex items-center gap-2 px-6 py-3.5 bg-accent text-white text-[14px] font-700 rounded-full hover:bg-accent-dark transition-all duration-300 shadow-lg hover:shadow-accent"
              >
                <Icon name="EnvelopeIcon" size={16} variant="outline" />
                Contactar
              </button>

             {/*  <a
                href="#"
                download
                className="flex items-center gap-2 px-6 py-3.5 bg-transparent border border-white/30 text-white/80 text-[14px] font-600 rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                aria-label="Descargar CV de Bessy Bonilla"
              >
                <Icon name="ArrowDownTrayIcon" size={16} variant="outline" />
                Descargar CV
              </a>
            */}
            </div>
          </div>

          {/* Right: Single pie chart tile */}
          <div className="hidden lg:flex items-center justify-center">
            <div
              className="stat-tile tile-rotate-1 p-6 bg-white/10 border border-white/20 backdrop-blur-md w-full"
              style={{ borderRadius: "24px" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="section-label text-accent/80 text-[11px] uppercase tracking-widest">
                  Experiencia total
                </span>
                <span className="text-white/40 text-[10px] font-500">por industria</span>
              </div>

              {/* Pie chart */}
              <div className="flex items-center gap-6">
                <div className="w-[120px] h-[120px] shrink-0">
                  <PieChart slices={industrySlices} />
                </div>

                {/* Legend */}
                <div className="flex flex-col gap-3 flex-1">
                  {industrySlices.map((slice) => (
                    <div key={slice.label} className="flex items-center gap-2.5">
                      <div
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ background: slice.color }}
                      />
                      <div className="flex-1">
                        <p className="text-[12px] font-600 leading-none" style={{ color: "#1e293b" }}>{slice.label}</p>
                      </div>
                      <span className="text-[12px] font-700" style={{ color: slice.color }}>
                        ~{slice.value} años
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer note */}
              <p className="text-[10px] font-400 mt-4 text-center" style={{ color: "#64748b" }}>
                12+ años en análisis de datos y BI
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}