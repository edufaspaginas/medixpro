'use client';

import * as React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Calendar, MapPin, Target, Award, ArrowDown, ChevronDown } from 'lucide-react';

const milestones = [
  {
    year: '2011',
    title: 'Fundación',
    description: 'Inicio de operaciones en Ciudad de México como distribuidor de equipos médicos.',
  },
  {
    year: '2016',
    title: 'Expansión',
    description: 'Apertura de división de logística especializada y servicios de mantenimiento.',
  },
  {
    year: '2020',
    title: 'Certificación',
    description: 'Obtención de certificaciones sanitarias internacionales ISO 13485.',
  },
  {
    year: '2024',
    title: 'Liderazgo',
    description: 'Más de 500 hospitales y laboratorios equipados en toda la república.',
  },
];

const stats = [
  { value: '500+', label: 'Hospitales Equipados' },
  { value: '12', label: 'Años de Experiencia' },
  { value: '24/7', label: 'Soporte Técnico' },
  { value: '100%', label: 'Certificado' },
];

export function AboutSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scrollHeight = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), {
    stiffness: 500,
    damping: 90,
  });

  return (
    <section id="nosotros" className="bg-white py-24 dark:bg-slate-900">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Sobre Nosotros
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Más de una década de experiencia al servicio de la salud en México.
          </p>
        </motion.div>

        <div className="mb-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-start space-x-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                <Target className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                  Nuestra Misión
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Garantizar calidad, seguridad y soporte confiable en el
                  suministro de tecnología médica, contribuyendo al bienestar y
                  la salud de la población mexicana.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                <MapPin className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                  Ubicación
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Con sede en Ciudad de México, servimos a hospitales,
                  clínicas y laboratorios en toda la República Mexicana con
                  logística especializada.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                <Award className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                  Certificaciones
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Contamos con certificación sanitaria y cumplimos con todos
                  los estándares internacionales de calidad ISO 13485 para
                  equipos médicos.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="images/medix.jpg"
                alt="Medical professionals team"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 rounded-xl bg-white p-6 shadow-xl dark:bg-slate-800">
              <div className="flex items-center space-x-3">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                  12+
                </div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Años de
                  <br />
                  Experiencia
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mb-20 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-xl bg-slate-50 p-6 text-center dark:bg-slate-950"
            >
              <div className="mb-2 text-3xl font-bold text-teal-600 dark:text-teal-400 md:text-4xl">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="mb-12 text-center text-2xl font-bold text-slate-900 dark:text-white">
            Nuestra Historia
          </h3>

          <div className="relative" ref={containerRef}>
            {/* Background Track Line */}
            <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 bg-slate-100 dark:bg-slate-800 lg:block" />

            {/* Animated Progress Line with Arrow */}
            <motion.div
              style={{ height: scrollHeight }}
              className="absolute left-1/2 hidden w-1 -translate-x-1/2 bg-teal-600 lg:block"
            >
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-teal-600">
                <ChevronDown className="h-6 w-6" strokeWidth={4} />
              </div>
            </motion.div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                >
                  <div
                    className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'
                      }`}
                  >
                    <div className="rounded-xl bg-slate-50 p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-950">
                      <h4 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                        {milestone.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Year Node */}
                  <div className="relative z-10 hidden h-16 w-16 items-center justify-center lg:flex">
                    {/* Base blanca/oscura */}
                    <div className="absolute inset-0 rounded-full bg-white shadow-lg ring-4 ring-teal-50 dark:bg-slate-900 dark:ring-slate-900" />

                    {/* SVG para animación circular */}
                    <svg className="absolute inset-0 h-full w-full -rotate-90 transform">
                      {/* Track gris de fondo */}
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeWidth="4"
                        fill="none"
                      />
                      {/* Progreso animado (Teal) */}
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        className="stroke-teal-600 dark:stroke-teal-400"
                        strokeWidth="4"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ margin: '1000px 0px -50% 0px' }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </svg>

                    <span className="relative z-10 text-sm font-bold text-teal-600 dark:text-teal-400">
                      {milestone.year}
                    </span>
                  </div>

                  <div className="hidden flex-1 lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
