'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Activity, Syringe, Filter, Search } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { ProductInquiryModal } from '@/components/product-inquiry-modal';
import { catalogProducts } from '@/lib/catalog-data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/catalog-data';

function CatalogoContent() {
    const searchParams = useSearchParams();
    const [selectedCategory, setSelectedCategory] = React.useState<
        'all' | 'equipos' | 'insumos'
    >('all');
    const [searchQuery, setSearchQuery] = React.useState('');
    const [highlightedProduct, setHighlightedProduct] = React.useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const handleInquiryClick = (product: Product) => {
        console.log('Product clicked:', product.name);
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    // Read URL parameters and set initial filters
    React.useEffect(() => {
        const categoria = searchParams.get('categoria');
        const producto = searchParams.get('producto');

        if (categoria === 'equipos' || categoria === 'insumos') {
            setSelectedCategory(categoria);
        }

        if (producto) {
            setHighlightedProduct(producto);
            // Scroll to the product after a short delay
            setTimeout(() => {
                const element = document.getElementById(producto);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 500);
        }
    }, [searchParams]);

    const normalizeText = (text: string) => {
        return text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    };

    const filteredProducts = catalogProducts.filter((product) => {
        const matchesCategory =
            selectedCategory === 'all' || product.category === selectedCategory;

        const normalizedSearch = normalizeText(searchQuery);
        const normalizedName = normalizeText(product.name);
        const normalizedDesc = normalizeText(product.description);
        const normalizedSub = normalizeText(product.subcategory);

        const matchesSearch =
            searchQuery === '' ||
            normalizedName.includes(normalizedSearch) ||
            normalizedDesc.includes(normalizedSearch) ||
            normalizedSub.includes(normalizedSearch);

        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-white dark:bg-slate-900">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
                <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50" />

                <div className="container relative py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mx-auto max-w-3xl text-center"
                    >
                        <div className="mb-6 inline-block rounded-full bg-teal-100 px-4 py-1.5 text-sm font-medium text-teal-700 dark:bg-teal-900/30 dark:text-teal-300">
                            Catálogo Completo
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                            Equipos e Insumos{' '}
                            <span className="text-teal-600 dark:text-teal-400">
                                Médicos Certificados
                            </span>
                        </h1>

                        <p className="mb-8 text-lg text-slate-600 dark:text-slate-300">
                            Explore nuestro catálogo completo de equipos médicos y suministros
                            de laboratorio certificados para hospitales y clínicas.
                        </p>

                        {/* Search Bar */}
                        <div className="relative mx-auto max-w-xl">
                            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                            <Input
                                type="text"
                                placeholder="Buscar productos..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-14 rounded-full border-2 pl-12 pr-4 text-base shadow-lg"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="border-b border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-900">
                <div className="container">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center space-x-2">
                            <Filter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                            <span className="text-sm font-medium text-slate-900 dark:text-white">
                                Filtrar por categoría:
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button
                                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                                onClick={() => setSelectedCategory('all')}
                                className={
                                    selectedCategory === 'all'
                                        ? 'rounded-full bg-teal-600 hover:bg-teal-700'
                                        : 'rounded-full'
                                }
                            >
                                Todos los Productos
                            </Button>
                            <Button
                                variant={selectedCategory === 'equipos' ? 'default' : 'outline'}
                                onClick={() => setSelectedCategory('equipos')}
                                className={
                                    selectedCategory === 'equipos'
                                        ? 'rounded-full bg-teal-600 hover:bg-teal-700'
                                        : 'rounded-full'
                                }
                            >
                                <Activity className="mr-2 h-4 w-4" />
                                Equipos Médicos
                            </Button>
                            <Button
                                variant={selectedCategory === 'insumos' ? 'default' : 'outline'}
                                onClick={() => setSelectedCategory('insumos')}
                                className={
                                    selectedCategory === 'insumos'
                                        ? 'rounded-full bg-teal-600 hover:bg-teal-700'
                                        : 'rounded-full'
                                }
                            >
                                <Syringe className="mr-2 h-4 w-4" />
                                Insumos y Laboratorio
                            </Button>
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                        Mostrando{' '}
                        <span className="font-semibold text-teal-600 dark:text-teal-400">
                            {filteredProducts.length}
                        </span>{' '}
                        {filteredProducts.length === 1 ? 'producto' : 'productos'}
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="bg-slate-50 py-16 dark:bg-slate-950">
                <div className="container">
                    {filteredProducts.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-20 text-center"
                        >
                            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800">
                                <Search className="h-10 w-10 text-slate-400" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                                No se encontraron productos
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Intenta ajustar los filtros o la búsqueda
                            </p>
                        </motion.div>
                    ) : (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {filteredProducts.map((product, index) => (
                                <div key={product.id} id={product.id}>
                                    <ProductCard
                                        product={product}
                                        index={index}
                                        onInquiryClick={handleInquiryClick}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-teal-600 to-cyan-600 py-20 dark:from-teal-700 dark:to-cyan-700">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mx-auto max-w-3xl text-center"
                    >
                        <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                            ¿No encuentra lo que busca?
                        </h2>
                        <p className="mb-8 text-lg text-teal-50">
                            Contamos con un catálogo más amplio y podemos conseguir equipos
                            especializados según sus necesidades.
                        </p>
                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button
                                size="lg"
                                onClick={() => setIsModalOpen(true)}
                                className="rounded-full bg-white px-8 text-base text-teal-600 shadow-lg hover:bg-teal-50"
                            >
                                Solicitar Cotización Personalizada
                            </Button>
                            <Link href="/#contacto">
                                <Button
                                    size="lg"
                                    className="rounded-full border-2 border-white bg-transparent px-8 text-base text-white hover:bg-white hover:text-teal-600"
                                >
                                    Contactar a un Asesor
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Product Inquiry Modal */}
            <ProductInquiryModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </main>
    );
}

export default function CatalogoPage() {
    return (
        <React.Suspense fallback={<div>Cargando...</div>}>
            <CatalogoContent />
        </React.Suspense>
    );
}
