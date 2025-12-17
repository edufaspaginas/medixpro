'use client';

import * as React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CookiePolicyModal } from '@/components/cookie-policy-modal';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [isCookieModalOpen, setIsCookieModalOpen] = React.useState(false);

  type FooterLink = {
    name: string;
    href: string;
    onClick?: () => void;
  };

  const footerLinks: Record<string, FooterLink[]> = {
    Producto: [
      { name: 'Equipos Médicos', href: '/catalogo?categoria=equipos' },
      { name: 'Insumos y Laboratorio', href: '/catalogo?categoria=insumos' },
      { name: 'Servicios', href: '/#servicios' },
      { name: 'Catálogo', href: '/catalogo' },
    ],
    Compañía: [
      { name: 'Sobre Nosotros', href: '/#nosotros' },
      { name: 'Nuestra Misión', href: '/#nosotros' },
    ],
    Legal: [
      { name: 'Aviso de Privacidad', href: '/privacidad' },
      { name: 'Términos y Condiciones', href: '/terminos' },
      { name: 'Política de Cookies', href: '#', onClick: () => setIsCookieModalOpen(true) },
    ],
    Soporte: [
      { name: 'Centro de Ayuda', href: '/login' },
      { name: 'Contacto', href: '/#contacto' },
      { name: 'Soporte Técnico', href: '/login' },
    ],
  };

  return (
    <footer className="border-t border-border/40 bg-white dark:bg-slate-900">
      <div className="container py-16">
        <div className="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="mb-6 flex items-center space-x-2">
              <img
                src="/images/logo.jpeg"
                alt="MEDIXPRO"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
              Tecnología médica confiable para hospitales y laboratorios desde
              2011.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-slate-600 dark:text-slate-400">
                <Phone className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <a href="tel:+525555555555">+52 (55) 5555-5555</a>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-600 dark:text-slate-400">
                <Mail className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <a href="mailto:contacto@medixpro.com">contacto@medixpro.com</a>
              </div>
              <div className="flex items-start space-x-3 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>Ciudad de México, México</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.onClick ? (
                      <button
                        onClick={link.onClick}
                        className="text-sm text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 text-left"
                      >
                        {link.name}
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/40 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Copyright {currentYear} MedixPro S.A. de C.V. Todos los derechos
              reservados.
            </p>
            <div className="flex space-x-8 text-sm">
              <Link
                href="/privacidad"
                className="text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
              >
                Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
              >
                Términos
              </Link>
              <button
                onClick={() => setIsCookieModalOpen(true)}
                className="text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>

      <CookiePolicyModal
        isOpen={isCookieModalOpen}
        onClose={() => setIsCookieModalOpen(false)}
      />
    </footer>
  );
}
