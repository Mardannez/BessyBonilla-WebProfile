"use client";

import React, { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/AppIcon";
import { profile } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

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

    const reveals = sectionRef.current?.querySelectorAll(".reveal") ?? [];
    reveals.forEach((el) => {
      el.classList.add("hidden-start");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const validate = (values: FormState): FormErrors => {
    const errs: FormErrors = {};
    if (!values.name.trim()) {
      errs.name = "El nombre es requerido.";
    } else if (values.name.trim().length < 2) {
      errs.name = "El nombre debe tener al menos 2 caracteres.";
    }
    if (!values.email.trim()) {
      errs.email = "El email es requerido.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = "Ingresa un email válido.";
    }
    if (!values.message.trim()) {
      errs.message = "El mensaje es requerido.";
    } else if (values.message.trim().length < 10) {
      errs.message = "El mensaje debe tener al menos 10 caracteres.";
    }
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      const phone = "50497743957"; // Honduras country code 504 + 97743957
      const text = encodeURIComponent(
        `Hola Bessy, te escribo desde tu portafolio.\n\n*Nombre:* ${form.name}\n*Email:* ${form.email}\n\n*Mensaje:*\n${form.message}`
      );
      window.open(`https://wa.me/${phone}?text=${text}`, "_blank", "noopener,noreferrer");
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({ name: "", email: "", message: "" });
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  const contactItems = [
    {
      icon: "MapPinIcon",
      label: "Ubicación",
      value: profile.location,
      href: null,
    },
    {
      icon: "EnvelopeIcon",
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: "PhoneIcon",
      label: "Teléfono",
      value: profile.phone,
      href: `tel:${profile.phone.replace("-", "")}`,
    },
    {
      icon: "LinkIcon",
      label: "LinkedIn",
      value: profile.linkedin || "Agregar URL de LinkedIn",
      href: profile.linkedin || null,
    },
  ];

  const inputBase =
    "w-full bg-white/5 border rounded-2xl px-4 py-3 text-white placeholder-white/30 text-[14px] font-400 outline-none transition-all duration-200 focus:bg-white/10 resize-none";
  const inputNormal = "border-white/20 focus:border-accent/60";
  const inputError = "border-red-400/60 focus:border-red-400";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      aria-label="Contacto"
    >
      {/* Background */}
      <div className="absolute inset-0 hero-gradient-bg" />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Blobs */}
      <div
        className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #0EA5E9 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-10%] left-[-5%] w-[350px] h-[350px] rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #38BDF8 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* CTA headline */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <span className="section-label text-accent/80">Hablemos</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-800 text-white tracking-tight leading-[1.1] mt-3">
            {profile.ctaTagline.split("?")[0]}?
          </h2>
          <p className="text-white/60 text-[16px] mt-4 leading-relaxed">
            Estoy disponible para oportunidades remotas en análisis de datos, BI y reportería. Respondo en menos de 24 horas.
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contactItems.map((item, i) => (
            <div key={i}>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.icon === "LinkIcon" ? "_blank" : undefined}
                  rel={item.icon === "LinkIcon" ? "noopener noreferrer" : undefined}
                  className="block p-6 bg-white/10 border border-white/20 rounded-3xl backdrop-blur-sm hover:bg-white/15 hover:border-white/30 transition-all duration-200 group"
                  aria-label={`${item.label}: ${item.value}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                    <Icon
                      name={item.icon as "EnvelopeIcon"}
                      size={18}
                      variant="outline"
                      className="text-accent"
                    />
                  </div>
                  <p className="text-white/50 text-[11px] font-700 uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-white text-[14px] font-600 leading-tight break-all">
                    {item.value}
                  </p>
                </a>
              ) : (
                <div className="p-6 bg-white/10 border border-white/20 rounded-3xl backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                    <Icon
                      name={item.icon as "MapPinIcon"}
                      size={18}
                      variant="outline"
                      className="text-accent"
                    />
                  </div>
                  <p className="text-white/50 text-[11px] font-700 uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-white text-[14px] font-600 leading-tight">{item.value}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="reveal max-w-2xl mx-auto mb-12">
          <div className="p-8 md:p-10 bg-white/5 border border-white/15 rounded-3xl backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Icon name="PaperAirplaneIcon" size={18} variant="outline" className="text-accent" />
              </div>
              <div>
                <h3 className="text-white text-[18px] font-700 leading-tight">Enviar mensaje</h3>
                <p className="text-white/50 text-[13px]">Te respondo en menos de 24 horas</p>
              </div>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-green-400/20 flex items-center justify-center">
                  <Icon name="CheckCircleIcon" size={32} variant="outline" className="text-green-400" />
                </div>
                <h4 className="text-white text-[20px] font-700">¡Mensaje enviado por WhatsApp!</h4>
                <p className="text-white/60 text-[14px] max-w-sm leading-relaxed">
                  Se abrió WhatsApp con tu mensaje listo para enviar. ¡Gracias por contactarme!
                </p>
                <button
                  onClick={handleReset}
                  className="mt-2 px-6 py-2.5 bg-white/10 border border-white/20 text-white text-[13px] font-600 rounded-full hover:bg-white/15 transition-all duration-200"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-white/70 text-[12px] font-600 uppercase tracking-wider mb-2">
                    Nombre completo <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. María García"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-red-400 text-[12px] flex items-center gap-1">
                      <Icon name="ExclamationCircleIcon" size={12} variant="outline" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-white/70 text-[12px] font-600 uppercase tracking-wider mb-2">
                    Correo electrónico <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-red-400 text-[12px] flex items-center gap-1">
                      <Icon name="ExclamationCircleIcon" size={12} variant="outline" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-white/70 text-[12px] font-600 uppercase tracking-wider mb-2">
                    Mensaje <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Cuéntame sobre tu proyecto o consulta..."
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputBase} ${errors.message ? inputError : inputNormal}`}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    aria-invalid={!!errors.message}
                  />
                  <div className="flex items-start justify-between mt-1.5">
                    {errors.message ? (
                      <p id="message-error" className="text-red-400 text-[12px] flex items-center gap-1">
                        <Icon name="ExclamationCircleIcon" size={12} variant="outline" />
                        {errors.message}
                      </p>
                    ) : (
                      <span />
                    )}
                    <span className={`text-[11px] ml-auto ${form.message.length > 0 ? "text-white/40" : "text-white/20"}`}>
                      {form.message.length} / 500
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2.5 w-full px-8 py-4 bg-white text-primary text-[15px] font-700 rounded-full hover:bg-accent hover:text-white transition-all duration-300 shadow-lg hover:shadow-accent group mt-1"
                >
                  <Icon name="PaperAirplaneIcon" size={16} variant="outline" />
                  Enviar mensaje
                  <Icon
                    name="ArrowRightIcon"
                    size={14}
                    variant="outline"
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Primary CTA buttons */}
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2.5 px-8 py-4 bg-white/10 border border-white/20 text-white text-[15px] font-700 rounded-full hover:bg-white/15 hover:border-white/30 transition-all duration-300 group"
            aria-label="Enviar email a Bessy Bonilla"
          >
            <Icon name="EnvelopeIcon" size={18} variant="outline" />
            Enviar email directo
          </a>

        {/*   <a
            href="#"
            download
            className="flex items-center gap-2.5 px-8 py-4 bg-accent text-white text-[15px] font-700 rounded-full hover:bg-accent-dark transition-all duration-300 shadow-lg hover:shadow-accent"
            aria-label="Descargar CV de Bessy Bonilla"
          >
            <Icon name="ArrowDownTrayIcon" size={18} variant="outline" />
            Descargar CV
          </a>*/}
        </div>

        {/* Remote work badge */}
        <div className="reveal flex justify-center mt-10">
          <div className="flex items-center gap-2.5 px-5 py-2.5 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/70 text-[13px] font-500">
              Disponible para trabajo remoto · Full-time o Part-time
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}