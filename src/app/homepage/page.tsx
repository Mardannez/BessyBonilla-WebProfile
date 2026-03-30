import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import AchievementsSection from "./components/AchievementsSection";
import TechStackSection from "./components/TechStackSection";
import EducationSection from "./components/EducationSection";
import ReferencesSection from "./components/ReferencesSection";
import ContactSection from "./components/ContactSection";

export const metadata: Metadata = {
  title: "Bessy Bonilla — Data Analyst | BI | Power BI | SQL | Azure",
  description:
    "Portfolio profesional de Bessy Yadira Bonilla Garcia, Analista de Datos con más de 12 años de experiencia en Business Intelligence, Power BI, SQL y Azure. Disponible para roles remotos.",
  openGraph: {
    title: "Bessy Bonilla — Data Analyst | Power BI | SQL | Azure",
    description:
      "Ingeniera en sistemas con más de 12 años en análisis de datos, BI y reportería. Disponible para roles remotos.",
    images: [{ url: "/assets/images/app_logo.png", width: 1200, height: 630 }],
  },
};

export default function Homepage() {
  return (
    <main className="min-h-screen bg-surface">
      {/* Navigation */}
      <Navbar />

      {/* Page sections in narrative order */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <AchievementsSection />
      <TechStackSection />
      <EducationSection />
      <ReferencesSection />
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}