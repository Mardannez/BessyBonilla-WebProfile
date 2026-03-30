import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Bessy Bonilla — Data Analyst | BI | Power BI | SQL | Azure',
  description: 'Portfolio profesional de Bessy Yadira Bonilla Garcia, Analista de Datos con más de 12 años de experiencia en Business Intelligence, Power BI, SQL y Azure. Disponible para roles remotos.',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}
</body>
    </html>
  );
}