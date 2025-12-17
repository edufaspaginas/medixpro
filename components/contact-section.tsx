'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      details: '+52 (55) 5555-5555',
      link: 'tel:+525555555555',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'contacto@medixpro.com',
      link: 'mailto:contacto@medixpro.com',
    },
    {
      icon: MapPin,
      title: 'Ubicación',
      details: 'Ciudad de México, México',
      link: '#',
    },
    {
      icon: Clock,
      title: 'Disponibilidad',
      details: '24 horas, 7 días a la semana',
      link: '#',
    },
  ];

  return (
    <section id="contacto" className="bg-slate-50 py-24 dark:bg-slate-950">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Póngase en Contacto
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Estamos aquí para responder cualquier pregunta sobre nuestros
            productos y servicios.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Información de Contacto
            </h3>

            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-start space-x-4 rounded-lg p-4 transition-all hover:bg-white dark:hover:bg-slate-800"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30">
                  <info.icon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {info.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    {info.details}
                  </p>
                </div>
              </motion.a>
            ))}

            <div className="rounded-xl bg-white p-8 shadow-md dark:bg-slate-800">
              <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">
                Horario de Atención
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>Lunes - Viernes: 8:00 AM - 6:00 PM</li>
                <li>Sábado: 9:00 AM - 2:00 PM</li>
                <li>Domingo: Cerrado</li>
                <li className="pt-2 font-semibold text-teal-600 dark:text-teal-400">
                  Emergencias Médicas: 24/7
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-6 rounded-xl bg-white p-8 shadow-lg dark:bg-slate-800"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Envíenos un Mensaje
            </h3>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-white">
                Nombre
              </label>
              <Input
                type="text"
                name="name"
                placeholder="Su nombre completo"
                value={formData.name}
                onChange={handleChange}
                className="rounded-lg border-slate-200 dark:border-slate-700"
                required
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-white">
                  Email
                </label>
                <Input
                  type="email"
                  name="email"
                  placeholder="su@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="rounded-lg border-slate-200 dark:border-slate-700"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-white">
                  Teléfono
                </label>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="+52 (55) 5555-5555"
                  value={formData.phone}
                  onChange={handleChange}
                  className="rounded-lg border-slate-200 dark:border-slate-700"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-white">
                Mensaje
              </label>
              <Textarea
                name="message"
                placeholder="Cuéntenos sobre su consulta..."
                value={formData.message}
                onChange={handleChange}
                className="min-h-32 rounded-lg border-slate-200 dark:border-slate-700"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full rounded-full bg-teal-600 text-base hover:bg-teal-700"
            >
              Enviar Mensaje
            </Button>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Responderemos a su consulta dentro de 24 horas.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
