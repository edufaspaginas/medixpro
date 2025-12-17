'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Stethoscope, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
    const [isLoading, setIsLoading] = React.useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simular proceso de login
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsLoading(false);
    };

    return (
        <main className="min-h-screen bg-white dark:bg-slate-900 lg:grid lg:grid-cols-2">
            {/* Columna Izquierda - Formulario */}
            <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link href="/" className="mb-8 flex items-center space-x-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 shadow-lg">
                                <Stethoscope className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-teal-600 dark:text-teal-400">
                                MEDIXPRO
                            </span>
                        </Link>

                        <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Bienvenido de nuevo
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Acceda a su portal de cliente para gestionar pedidos y servicios.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-8"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                                >
                                    Correo Electrónico
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        placeholder="nombre@hospital.com"
                                        className="pl-10"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                                >
                                    Contraseña
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        placeholder="••••••••"
                                        className="pl-10"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-600"
                                    />
                                    <label
                                        htmlFor="remember-me"
                                        className="ml-2 block text-sm text-slate-600 dark:text-slate-400"
                                    >
                                        Recordarme
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a
                                        href="#"
                                        className="font-medium text-teal-600 hover:text-teal-500 hover:underline dark:text-teal-400"
                                    >
                                        ¿Olvidó su contraseña?
                                    </a>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-teal-600 hover:bg-teal-700"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="mr-2 h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                                        />
                                        Iniciando sesión...
                                    </div>
                                ) : (
                                    <span className="flex items-center">
                                        Iniciar Sesión <ArrowRight className="ml-2 h-4 w-4" />
                                    </span>
                                )}
                            </Button>
                        </form>

                        <div className="mt-8 text-center text-sm">
                            <p className="text-slate-600 dark:text-slate-400">
                                ¿Aún no tiene cuenta?{' '}
                                <a
                                    href="#"
                                    className="font-medium text-teal-600 hover:text-teal-500 hover:underline dark:text-teal-400"
                                >
                                    Solicite acceso aquí
                                </a>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Columna Derecha - Imagen/Decoración */}
            <div className="relative hidden w-0 flex-1 lg:block">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-600 to-teal-900">
                    <div className="absolute inset-0 bg-[url('/images/login-bg.jpg')] bg-cover bg-center mix-blend-overlay opacity-40"></div>
                    <div className="flex h-full flex-col justify-center px-12 text-white">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                        >
                            <h2 className="mb-6 text-4xl font-bold">Portal de Clientes MedixPro</h2>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <CheckCircle2 className="h-6 w-6 text-teal-300" />
                                    <span className="text-lg text-teal-50">Seguimiento de pedidos en tiempo real</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <CheckCircle2 className="h-6 w-6 text-teal-300" />
                                    <span className="text-lg text-teal-50">Historial de facturación y cotizaciones</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <CheckCircle2 className="h-6 w-6 text-teal-300" />
                                    <span className="text-lg text-teal-50">Solicitudes de soporte técnico prioritario</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <CheckCircle2 className="h-6 w-6 text-teal-300" />
                                    <span className="text-lg text-teal-50">Gestión de garantías y contratos</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </main>
    );
}
