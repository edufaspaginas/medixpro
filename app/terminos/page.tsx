import type { Metadata } from 'next';
import {
    FileText,
    CheckCircle2,
    ShoppingCart,
    ShieldCheck,
    AlertTriangle,
    Copyright,
    Lock,
    Scale
} from 'lucide-react';

export const metadata: Metadata = {
    title: 'Términos y Condiciones | MedixPro S.A. de C.V.',
    description: 'Términos y condiciones de uso del sitio web y servicios de MedixPro S.A. de C.V.',
};

export default function TerminosPage() {
    return (
        <main className="min-h-screen bg-slate-50 py-20 dark:bg-slate-900">
            <div className="container max-w-4xl">
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-slate-800">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-teal-600 to-teal-800 p-8 text-white sm:p-12">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                                <FileText className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold sm:text-3xl">Términos y Condiciones de Uso</h1>
                        </div>
                        <p className="mt-4 text-teal-100">
                            Última actualización: {new Date().getFullYear()}
                        </p>
                    </div>

                    {/* Content */}
                    <div className="space-y-10 p-8 sm:p-12">
                        <div className="rounded-xl bg-slate-50 p-6 dark:bg-slate-900/50">
                            <p className="text-slate-600 dark:text-slate-300">
                                Los presentes Términos y Condiciones regulan el acceso, navegación y uso del sitio web, así como la relación comercial entre <span className="font-semibold text-slate-900 dark:text-white">MedixPro S.A. de C.V.</span> (en adelante “MedixPro”) y sus clientes o usuarios.
                            </p>
                        </div>

                        <div className="grid gap-10">
                            {/* 1. Aceptación */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        1. Aceptación
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        El uso del sitio web o la adquisición de productos implica la aceptación plena de estos Términos y Condiciones. En caso de no estar de acuerdo, el usuario deberá abstenerse de utilizar los servicios o el portal.
                                    </p>
                                </div>
                            </section>

                            {/* 2. Alcance de los servicios */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <ShoppingCart className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        2. Alcance de los servicios
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        MedixPro comercializa maquinaria, aparatos médicos e insumos especializados para hospitales, clínicas y laboratorios. La información publicada en el sitio tiene fines informativos y puede modificarse sin previo aviso.
                                    </p>
                                </div>
                            </section>

                            {/* 3. Pedidos, precios y disponibilidad */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <FileText className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        3. Pedidos, precios y disponibilidad
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        Los precios de los productos pueden variar según disponibilidad, tipo de cambio, características técnicas y requerimientos del cliente. Los pedidos se confirman únicamente al verificarse el pago y la existencia del producto solicitado.
                                    </p>
                                </div>
                            </section>

                            {/* 4. Garantías y soporte técnico */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <ShieldCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        4. Garantías y soporte técnico
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        Todos los equipos cuentan con garantía conforme a las políticas del fabricante. MedixPro ofrece instalación, mantenimiento preventivo, calibración y soporte técnico especializado, siempre dentro de las condiciones establecidas en cada contrato o cotización.
                                    </p>
                                </div>
                            </section>

                            {/* 5. Responsabilidad */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <AlertTriangle className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        5. Responsabilidad
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        MedixPro no se hace responsable por daños derivados del uso inadecuado de los equipos médicos o por manipulación realizada por personal no autorizado. El usuario es responsable de asegurar que los productos sean operados por profesionales capacitados.
                                    </p>
                                </div>
                            </section>

                            {/* 6. Propiedad intelectual */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <Copyright className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        6. Propiedad intelectual
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        El contenido, logotipos, textos, fotografías y materiales disponibles en el sitio web son propiedad exclusiva de MedixPro o de sus socios comerciales. Queda prohibida su reproducción, modificación o distribución sin autorización escrita.
                                    </p>
                                </div>
                            </section>

                            {/* 7. Protección de datos personales */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <Lock className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        7. Protección de datos personales
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        El tratamiento de la información proporcionada por el usuario se realizará conforme a lo establecido en el Aviso de Privacidad disponible en el portal oficial de MedixPro.
                                    </p>
                                </div>
                            </section>

                            {/* 8. Legislación y jurisdicción */}
                            <section className="flex gap-4 sm:gap-6">
                                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                    <Scale className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                                </div>
                                <div>
                                    <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                                        8. Legislación y jurisdicción
                                    </h2>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                        Estos términos se rigen por las leyes aplicables en los Estados Unidos Mexicanos, y cualquier controversia será resuelta ante los tribunales competentes de la Ciudad de México.
                                    </p>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
