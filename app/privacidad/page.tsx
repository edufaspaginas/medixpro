import type { Metadata } from 'next';
import { Shield, Lock, FileText, Mail } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Aviso de Privacidad | MedixPro S.A. de C.V.',
    description: 'Aviso de privacidad y protección de datos personales de MedixPro S.A. de C.V.',
};

export default function PrivacidadPage() {
    return (
        <main className="min-h-screen bg-slate-50 py-20 dark:bg-slate-900">
            <div className="container max-w-4xl">
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-slate-800">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-teal-600 to-teal-800 p-8 text-white sm:p-12">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                                <Shield className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold sm:text-3xl">Aviso de Privacidad</h1>
                        </div>
                        <p className="mt-4 text-teal-100">
                            Versión corta
                        </p>
                    </div>

                    {/* Content */}
                    <div className="space-y-12 p-8 sm:p-12">
                        {/* Responsabilidad */}
                        <section className="flex gap-6">
                            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                <Lock className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                            </div>
                            <div>
                                <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                                    Responsable del Tratamiento
                                </h2>
                                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                    <span className="font-semibold text-slate-900 dark:text-white">MedixPro S.A. de C.V.</span>, con domicilio en Ciudad de México, es responsable del tratamiento, uso y protección de los datos personales recabados de clientes, proveedores, personal médico y usuarios de nuestros servicios.
                                </p>
                            </div>
                        </section>

                        {/* Finalidad */}
                        <section className="flex gap-6">
                            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                <FileText className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                            </div>
                            <div>
                                <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                                    Finalidad del Uso de Datos
                                </h2>
                                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                    La información obtenida será utilizada exclusivamente para fines relacionados con:
                                </p>
                                <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600 dark:text-slate-300">
                                    <li>Venta, distribución y soporte técnico de maquinaria, aparatos e insumos médicos.</li>
                                    <li>Atención de solicitudes.</li>
                                    <li>Elaboración de cotizaciones.</li>
                                    <li>Cumplimiento de obligaciones contractuales y legales.</li>
                                </ul>
                            </div>
                        </section>

                        {/* Protección */}
                        <section className="flex gap-6">
                            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/30 sm:flex">
                                <Shield className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                            </div>
                            <div>
                                <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                                    Protección de la Información
                                </h2>
                                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                                    MedixPro garantiza el manejo confidencial de los datos conforme a lo dispuesto por la <span className="font-medium">Ley Federal de Protección de Datos Personales en Posesión de los Particulares</span>, implementando medidas de seguridad administrativas, técnicas y físicas para su resguardo.
                                </p>
                            </div>
                        </section>

                        {/* Derechos ARCO y Contacto */}
                        <div className="rounded-xl bg-slate-50 p-6 dark:bg-slate-900/50">
                            <h2 className="mb-6 flex items-center text-lg font-bold text-slate-900 dark:text-white">
                                <Mail className="mr-3 h-5 w-5 text-teal-600" />
                                Ejercicio de Derechos ARCO y Contacto
                            </h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                                        Solicitudes ARCO
                                    </h3>
                                    <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
                                        Los titulares podrán ejercer sus derechos de acceso, rectificación, cancelación u oposición enviando una solicitud a:
                                    </p>
                                    <a
                                        href="mailto:arco@medixpro.com"
                                        className="font-medium text-teal-600 hover:text-teal-700 hover:underline dark:text-teal-400"
                                    >
                                        arco@medixpro.com
                                    </a>
                                </div>
                                <div>
                                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                                        Aviso Integral
                                    </h3>
                                    <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">
                                        El aviso de privacidad integral puede consultarse contactando a:
                                    </p>
                                    <a
                                        href="mailto:privacidad@medixpro.com"
                                        className="font-medium text-teal-600 hover:text-teal-700 hover:underline dark:text-teal-400"
                                    >
                                        privacidad@medixpro.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
