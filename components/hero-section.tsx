'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductInquiryModal } from '@/components/product-inquiry-modal';

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900"
    >
      <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50" />

      <div className="container relative py-12 lg:py-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block rounded-full bg-teal-100 px-4 py-1.5 text-sm font-medium text-teal-700 dark:bg-teal-900/30 dark:text-teal-300"
              >
                Certificación Sanitaria Garantizada
              </motion.div>

              <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Tecnología Médica para{' '}
                <span className="text-teal-600 dark:text-teal-400">
                  Salvar Vidas
                </span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
                Más de 12 años equipando hospitales y laboratorios con
                maquinaria certificada y soporte técnico integral.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={() => setIsModalOpen(true)}
                className="rounded-full bg-teal-600 px-8 text-base hover:bg-teal-700"
              >
                Solicitar Cotización
              </Button>
              <Link href="/catalogo">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 px-8 text-base"
                >
                  Ver Catálogo
                </Button>
              </Link>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-start space-x-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                  <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Certificación
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Sanitaria
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-start space-x-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                  <Wrench className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Soporte
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Técnico Integral
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-start space-x-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                  <Shield className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    12+ Años
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    De Experiencia
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-teal-100 to-slate-200 dark:from-teal-900/20 dark:to-slate-800">
                <img
                  src="/images/inicio.jpg"
                  alt="Medical equipment in modern ICU"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute bottom-0 right-0 rounded-tl-2xl bg-white p-6 shadow-xl dark:bg-slate-800">
                <div className="flex items-center space-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/30">
                    <CheckCircle2 className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">
                      500+
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Hospitales Equipados
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <ProductInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={null}
      />
    </section>
  );
}
