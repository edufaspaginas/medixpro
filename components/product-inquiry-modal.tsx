'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { X, Mail, Phone, User, Building2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Product } from '@/lib/catalog-data';

interface ProductInquiryModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProductInquiryModal({
    product,
    isOpen,
    onClose,
}: ProductInquiryModalProps) {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [isSuccess, setIsSuccess] = React.useState(false);

    React.useEffect(() => {
        if (product && isOpen) {
            setFormData((prev) => ({
                ...prev,
                message: `Estoy interesado en obtener más información sobre: ${product.name}`,
            }));
            setIsSuccess(false);
        }
    }, [product, isOpen]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSuccess(true);

        // Reset form after 2 seconds and close modal
        setTimeout(() => {
            setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                message: '',
            });
            setIsSuccess(false);
            onClose();
        }, 2000);
    };
    const Icon = product ? product.icon : Mail;
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!isOpen) return null;

    const modalContent = (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-800"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 z-10 rounded-full bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:hover:bg-slate-600"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            {/* Header */}
                            <div className="border-b border-slate-200 bg-gradient-to-br from-teal-50 to-cyan-50 p-8 dark:border-slate-700 dark:from-teal-900/20 dark:to-cyan-900/20">
                                <div className="flex items-start space-x-4">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-teal-600 shadow-lg dark:bg-teal-500">
                                        <Icon className="h-8 w-8 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
                                            {product ? 'Solicitar Información' : 'Cotización General'}
                                        </h2>
                                        <p className="text-sm text-slate-600 dark:text-slate-300">
                                            {product ? product.name : 'Cuéntenos qué necesita y le responderemos a la brevedad.'}
                                        </p>
                                        {product && (
                                            <span className="mt-2 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
                                                {product.subcategory}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="max-h-[60vh] overflow-y-auto p-8">
                                {isSuccess ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="py-12 text-center"
                                    >
                                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/30">
                                            <Send className="h-10 w-10 text-teal-600 dark:text-teal-400" />
                                        </div>
                                        <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
                                            ¡Solicitud Enviada!
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400">
                                            Nos pondremos en contacto con usted en las próximas 24
                                            horas.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div className="space-y-2">
                                                <label className="flex items-center text-sm font-medium text-slate-900 dark:text-white">
                                                    <User className="mr-2 h-4 w-4 text-teal-600 dark:text-teal-400" />
                                                    Nombre Completo *
                                                </label>
                                                <Input
                                                    type="text"
                                                    name="name"
                                                    placeholder="Juan Pérez"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="rounded-lg"
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="flex items-center text-sm font-medium text-slate-900 dark:text-white">
                                                    <Mail className="mr-2 h-4 w-4 text-teal-600 dark:text-teal-400" />
                                                    Email *
                                                </label>
                                                <Input
                                                    type="email"
                                                    name="email"
                                                    placeholder="juan@hospital.com"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="rounded-lg"
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="flex items-center text-sm font-medium text-slate-900 dark:text-white">
                                                    <Phone className="mr-2 h-4 w-4 text-teal-600 dark:text-teal-400" />
                                                    Teléfono *
                                                </label>
                                                <Input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="+52 (55) 5555-5555"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="rounded-lg"
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="flex items-center text-sm font-medium text-slate-900 dark:text-white">
                                                    <Building2 className="mr-2 h-4 w-4 text-teal-600 dark:text-teal-400" />
                                                    Institución
                                                </label>
                                                <Input
                                                    type="text"
                                                    name="company"
                                                    placeholder="Hospital General"
                                                    value={formData.company}
                                                    onChange={handleChange}
                                                    className="rounded-lg"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-900 dark:text-white">
                                                Mensaje *
                                            </label>
                                            <Textarea
                                                name="message"
                                                placeholder="Cuéntenos sobre sus necesidades..."
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="min-h-32 rounded-lg"
                                                required
                                            />
                                        </div>

                                        <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                                Al enviar este formulario, acepta que MedixPro S.A. de
                                                C.V. se ponga en contacto con usted para proporcionarle
                                                información sobre nuestros productos y servicios.
                                            </p>
                                        </div>

                                        <div className="flex gap-3">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={onClose}
                                                className="flex-1 rounded-full"
                                                disabled={isSubmitting}
                                            >
                                                Cancelar
                                            </Button>
                                            <Button
                                                type="submit"
                                                className="flex-1 rounded-full bg-teal-600 hover:bg-teal-700"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <motion.div
                                                            animate={{ rotate: 360 }}
                                                            transition={{
                                                                duration: 1,
                                                                repeat: Infinity,
                                                                ease: 'linear',
                                                            }}
                                                            className="mr-2 h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                                                        />
                                                        Enviando...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="mr-2 h-4 w-4" />
                                                        Enviar Solicitud
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );

    if (!mounted) return null;

    // Use createPortal to render the modal at the end of the document body
    // This avoids z-index and overflow issues with parent containers like sticky navbars
    return createPortal(modalContent, document.body);
}
