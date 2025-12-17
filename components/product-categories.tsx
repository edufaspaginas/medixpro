'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Activity, Syringe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [
  {
    title: 'Maquinaria y Equipos',
    description:
      'Equipamiento médico de alta tecnología para diagnóstico y tratamiento.',
    icon: Activity,
    items: [
      'Monitores de Signos Vitales',
      'Respiradores y Ventiladores',
      'Electrocardiógrafos',
      'Equipos de Imagenología',
    ],
    image:
      '/images/maquinaria-equipos.jpg',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    title: 'Insumos y Laboratorio',
    description:
      'Material de consumo y reactivos para laboratorios y procedimientos médicos.',
    icon: Syringe,
    items: [
      'Material Quirúrgico',
      'Guantes y Protección',
      'Jeringas y Agujas',
      'Reactivos y Tubos de Ensayo',
    ],
    image:
      'images/insumos.jpg',
    gradient: 'from-blue-500 to-teal-600',
  },
];

export function ProductCategories() {
  return (
    <section className="bg-white py-24 dark:bg-slate-900">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Nuestro Catálogo
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Ofrecemos dos líneas principales de productos para satisfacer todas
            las necesidades de su institución médica.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl dark:bg-slate-800"
            >
              <div className="relative h-64 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-30`}
                />
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover mix-blend-overlay"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-lg dark:bg-slate-800/90">
                    <category.icon className="h-10 w-10 text-teal-600 dark:text-teal-400" />
                  </div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <p className="mb-6 text-slate-600 dark:text-slate-300">
                  {category.description}
                </p>

                <ul className="mb-6 space-y-3">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center text-sm text-slate-600 dark:text-slate-400"
                    >
                      <div className="mr-3 h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link href="/catalogo" className="block">
                  <Button
                    variant="ghost"
                    className="group/btn w-full justify-between rounded-full text-teal-600 transition-colors hover:bg-teal-50 hover:text-teal-700 dark:text-teal-400 dark:hover:bg-teal-900/20"
                  >
                    Ver Productos
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>

              <div className="absolute right-4 top-4">
                <div className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-600 shadow-md dark:bg-slate-800/90 dark:text-teal-400">
                  Certificados
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
