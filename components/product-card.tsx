'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/catalog-data';

interface ProductCardProps {
    product: Product;
    index: number;
    onInquiryClick?: (product: Product) => void;
}

export function ProductCard({ product, index, onInquiryClick }: ProductCardProps) {
    const Icon = product.icon;

    return (
        <motion.div
            id={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-2xl dark:bg-slate-800"
        >
            {/* Certified Badge */}
            {product.certified && (
                <div className="absolute right-4 top-4 z-10">
                    <div className="flex items-center space-x-1 rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Certificado</span>
                    </div>
                </div>
            )}

            {/* Image Section */}
            <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />

                {/* Icon Overlay */}
                <div className="absolute bottom-4 left-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/90 shadow-lg backdrop-blur-sm dark:bg-slate-800/90">
                        <Icon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6">
                {/* Category Badge */}
                <div className="mb-3">
                    <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
                        {product.subcategory}
                    </span>
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                    {product.name}
                </h3>

                {/* Description */}
                <p className="mb-4 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                    {product.description}
                </p>

                {/* Features List */}
                <ul className="mb-6 space-y-2">
                    {product.features.slice(0, 3).map((feature, idx) => (
                        <li
                            key={idx}
                            className="flex items-start text-xs text-slate-600 dark:text-slate-400"
                        >
                            <div className="mr-2 mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* CTA Button */}
                <Button
                    variant="outline"
                    onClick={() => onInquiryClick?.(product)}
                    className="group/btn w-full justify-between rounded-full border-2 border-teal-600 text-teal-600 transition-all hover:bg-teal-600 hover:text-white dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-600"
                >
                    <span>Solicitar Información</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
            </div>

            {/* Hover Effect Border */}
            <div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-transparent transition-colors group-hover:border-teal-600/20" />
        </motion.div>
    );
}
