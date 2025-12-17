'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import {
  Moon,
  Sun,
  Menu,
  X,
  Stethoscope,
  Syringe,
  Activity,
  Microscope,
  Pill,
  TestTube,
  Heart,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductInquiryModal } from '@/components/product-inquiry-modal';

const catalogItems = {
  equipos: [
    { name: 'Monitores de Signos Vitales', icon: Activity, href: '/catalogo?categoria=equipos&producto=monitor-signos-vitales' },
    { name: 'Electrocardiógrafos', icon: Heart, href: '/catalogo?categoria=equipos&producto=electrocardiografo' },
    { name: 'Respiradores y Ventiladores', icon: Stethoscope, href: '/catalogo?categoria=equipos&producto=respirador-mecanico' },
    { name: 'Equipos de Imagenología', icon: Activity, href: '/catalogo?categoria=equipos&producto=equipo-imagenologia' },
    { name: 'Equipos de Laboratorio', icon: Microscope, href: '/catalogo?categoria=equipos&producto=equipo-laboratorio' },
  ],
  insumos: [
    { name: 'Material Quirúrgico', icon: Syringe, href: '/catalogo?categoria=insumos&producto=material-quirurgico' },
    { name: 'Guantes y Protección', icon: Pill, href: '/catalogo?categoria=insumos&producto=guantes-proteccion' },
    { name: 'Jeringas y Agujas', icon: Syringe, href: '/catalogo?categoria=insumos&producto=jeringas-agujas' },
    { name: 'Reactivos de Laboratorio', icon: TestTube, href: '/catalogo?categoria=insumos&producto=tubos-ensayo-reactivos' },
    { name: 'Tubos de Ensayo', icon: TestTube, href: '/catalogo?categoria=insumos&producto=material-curacion' },
  ],
};

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [showCatalog, setShowCatalog] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const { theme, setTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <img
              src="/images/logo.jpeg"
              alt="MEDIXPRO"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <div className="hidden items-center space-x-8 lg:flex">
            <Link
              href="/"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-teal-600"
            >
              Inicio
            </Link>
            <Link
              href="/#nosotros"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-teal-600"
            >
              Nosotros
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setShowCatalog(true)}
              onMouseLeave={() => setShowCatalog(false)}
            >
              <button className="flex items-center space-x-1 text-sm font-medium text-foreground/80 transition-colors hover:text-teal-600">
                <span>Catálogo</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {showCatalog && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full mt-2 w-[600px] -translate-x-1/2 rounded-lg border bg-background p-6 shadow-xl"
                  >
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <h3 className="mb-4 flex items-center text-sm font-semibold text-teal-600">
                          <Activity className="mr-2 h-5 w-5" />
                          Equipos Médicos
                        </h3>
                        <ul className="space-y-3">
                          {catalogItems.equipos.map((item) => (
                            <li key={item.name}>
                              <Link
                                href={item.href}
                                className="flex items-center space-x-2 text-sm text-foreground/70 transition-colors hover:text-teal-600"
                              >
                                <item.icon className="h-4 w-4" />
                                <span>{item.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="mb-4 flex items-center text-sm font-semibold text-teal-600">
                          <Syringe className="mr-2 h-5 w-5" />
                          Insumos y Laboratorio
                        </h3>
                        <ul className="space-y-3">
                          {catalogItems.insumos.map((item) => (
                            <li key={item.name}>
                              <Link
                                href={item.href}
                                className="flex items-center space-x-2 text-sm text-foreground/70 transition-colors hover:text-teal-600"
                              >
                                <item.icon className="h-4 w-4" />
                                <span>{item.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#servicios"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-teal-600"
            >
              Servicios
            </Link>
            <Link
              href="/#contacto"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-teal-600"
            >
              Contacto
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {null}

            <Button
              onClick={() => setIsModalOpen(true)}
              className="hidden rounded-full bg-teal-600 px-6 hover:bg-teal-700 lg:inline-flex"
            >
              Solicitar Cotización
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="lg:hidden"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="space-y-4 pb-6 pt-4">
                <Link
                  href="/"
                  className="block text-sm font-medium text-foreground/80"
                  onClick={toggleMenu}
                >
                  Inicio
                </Link>
                <Link
                  href="/#nosotros"
                  className="block text-sm font-medium text-foreground/80"
                  onClick={toggleMenu}
                >
                  Nosotros
                </Link>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-teal-600">
                    Catálogo
                  </div>
                  <div className="ml-4 space-y-2">
                    <div className="text-xs font-semibold text-foreground/60">
                      Equipos Médicos
                    </div>
                    {catalogItems.equipos.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="ml-2 flex items-center space-x-2 text-sm text-foreground/70"
                        onClick={toggleMenu}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    ))}
                    <div className="mt-4 text-xs font-semibold text-foreground/60">
                      Insumos y Laboratorio
                    </div>
                    {catalogItems.insumos.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="ml-2 flex items-center space-x-2 text-sm text-foreground/70"
                        onClick={toggleMenu}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/#servicios"
                  className="block text-sm font-medium text-foreground/80"
                  onClick={toggleMenu}
                >
                  Servicios
                </Link>
                <Link
                  href="/#contacto"
                  className="block text-sm font-medium text-foreground/80"
                  onClick={toggleMenu}
                >
                  Contacto
                </Link>

                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full rounded-full bg-teal-600 hover:bg-teal-700"
                >
                  Solicitar Cotización
                </Button>

                {null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProductInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={null}
      />
    </nav>
  );
}
