'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CookiePolicyModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CookiePolicyModal({ isOpen, onClose }: CookiePolicyModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
                >
                    {/* Header */}
                    <div className="flex flex-none items-center justify-between border-b border-slate-100 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex items-center space-x-2">
                            <Cookie className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                Política de Cookies
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="rounded-full p-2 hover:bg-slate-200 dark:hover:bg-slate-800"
                        >
                            <X className="h-4 w-4 text-slate-500" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 text-sm text-slate-600 dark:text-slate-300 space-y-4">
                        <p>
                            En <strong>MedixPro S.A. de C.V.</strong> utilizamos cookies propias y de terceros para mejorar la experiencia de navegación, analizar el tráfico del sitio y personalizar el contenido.
                        </p>

                        <div>
                            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">¿Qué son las cookies?</h3>
                            <p>
                                Son pequeños archivos de texto que se almacenan en su dispositivo al visitar nuestro sitio web. No dañan su equipo y nos ayudan a ofrecerle un mejor servicio.
                            </p>
                        </div>

                        <div>
                            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Tipos de cookies que usamos</h3>
                            <ul className="list-disc pl-5 space-y-1">
                                <li><strong>Esenciales:</strong> Necesarias para el funcionamiento básico del sitio (ej. preferencias de navegación, seguridad en formularios).</li>
                                <li><strong>Analíticas:</strong> Nos ayudan a entender cómo los usuarios interactúan con el sitio (Google Analytics).</li>
                                <li><strong>Funcionales:</strong> Recuerdan sus preferencias (idioma, región).</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">Gestión de cookies</h3>
                            <p>
                                Puede configurar su navegador para bloquear o eliminar las cookies en cualquier momento. Tenga en cuenta que deshabilitarlas podría afectar el funcionamiento de algunas secciones del sitio.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-slate-50 p-4 dark:bg-slate-900/50 flex justify-end">
                        <Button onClick={onClose} className="bg-teal-600 hover:bg-teal-700 text-white">
                            Entendido
                        </Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
