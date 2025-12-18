import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Iniciar Sesión | Portal Clientes MedixPro',
    description: 'Acceso al portal de clientes de MedixPro. Gestione pedidos, facturación y soporte técnico.',
};

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
