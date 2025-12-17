'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Settings, Wrench, GraduationCap, HeadphonesIcon, Package, Shield } from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'Instalación y Calibración',
    description:
      'Instalación profesional y calibración precisa de todos los equipos médicos según normas internacionales.',
  },
  {
    icon: Wrench,
    title: 'Mantenimiento Preventivo',
    description:
      'Programas de mantenimiento periódico para garantizar el funcionamiento óptimo de su equipamiento.',
  },
  {
    icon: Shield,
    title: 'Mantenimiento Correctivo',
    description:
      'Respuesta rápida y eficiente ante cualquier falla o desperfecto en sus equipos médicos.',
  },
  {
    icon: GraduationCap,
    title: 'Capacitación al Personal',
    description:
      'Formación técnica especializada para el personal médico y de enfermería en el uso correcto de equipos.',
  },
  {
    icon: Package,
    title: 'Logística Especializada',
    description:
      'Transporte y almacenamiento con protocolos especiales para equipos e insumos médicos delicados.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Soporte Técnico 24/7',
    description:
      'Línea directa de atención técnica disponible las 24 horas para emergencias y consultas urgentes.',
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Servicios Integrales
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            No solo vendemos equipos, brindamos un servicio completo de soporte
            técnico y mantenimiento para garantizar la operación continua de su
            institución.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-md transition-all duration-300 hover:shadow-xl dark:bg-slate-900"
            >
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-teal-50 transition-transform duration-300 group-hover:scale-150 dark:bg-teal-900/20" />

              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 dark:bg-teal-900/30">
                  <service.icon className="h-7 w-7 text-teal-600 dark:text-teal-400" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                  {service.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-600 p-8 text-center shadow-xl dark:from-teal-700 dark:to-cyan-700 md:p-12"
        >
          <h3 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            ¿Necesita soporte técnico inmediato?
          </h3>
          <p className="mb-6 text-lg text-teal-50">
            Nuestro equipo de especialistas está disponible 24/7 para atender
            cualquier emergencia.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:+525555555555"
              className="inline-flex items-center rounded-full bg-white px-8 py-3 font-semibold text-teal-600 shadow-lg transition-all hover:bg-teal-50 hover:shadow-xl"
            >
              <HeadphonesIcon className="mr-2 h-5 w-5" />
              Llamar Ahora
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition-all hover:bg-white/10"
            >
              Enviar Mensaje
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
