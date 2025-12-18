import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Catálogo de Productos Médicos | MedixPro S.A. de C.V.',
    description: 'Catálogo completo de equipos médicos, mobiliario e insumos para hospitales y clínicas en México.',
};

export default function CatalogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
