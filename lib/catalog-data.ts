import {
    Activity,
    Heart,
    Stethoscope,
    Microscope,
    Syringe,
    TestTube,
    Pill,
    Shield,
    type LucideIcon,
} from 'lucide-react';

export interface Product {
    id: string;
    name: string;
    category: 'equipos' | 'insumos';
    subcategory: string;
    description: string;
    features: string[];
    image: string;
    icon: LucideIcon;
    certified: boolean;
}

export const catalogProducts: Product[] = [
    // EQUIPOS MÉDICOS
    {
        id: 'monitor-signos-vitales',
        name: 'Monitor de Signos Vitales',
        category: 'equipos',
        subcategory: 'Monitoreo',
        description:
            'Monitores de última generación para seguimiento continuo de signos vitales con pantallas de alta resolución y alarmas configurables.',
        features: [
            'Pantalla táctil de alta resolución',
            'Monitoreo de ECG, SpO2, NIBP, Temp',
            'Alarmas visuales y sonoras',
            'Conectividad con sistemas hospitalarios',
            'Batería de respaldo de larga duración',
        ],
        image: '/images/catalog/1 (1).jpg',
        icon: Activity,
        certified: true,
    },
    {
        id: 'electrocardiografo',
        name: 'Electrocardiógrafo',
        category: 'equipos',
        subcategory: 'Diagnóstico Cardiovascular',
        description:
            'Equipos de electrocardiografía de 12 derivaciones con interpretación automática y almacenamiento digital de estudios.',
        features: [
            'ECG de 12 derivaciones',
            'Interpretación automática',
            'Impresión térmica de alta calidad',
            'Almacenamiento digital de estudios',
            'Interfaz intuitiva y fácil de usar',
        ],
        image: '/images/catalog/1 (2).jpg',
        icon: Heart,
        certified: true,
    },
    {
        id: 'respirador-mecanico',
        name: 'Respirador Mecánico',
        category: 'equipos',
        subcategory: 'Terapia Respiratoria',
        description:
            'Ventiladores mecánicos de alta precisión para soporte respiratorio en unidades de cuidados intensivos y emergencias.',
        features: [
            'Modos de ventilación invasiva y no invasiva',
            'Monitoreo avanzado de parámetros',
            'Alarmas de seguridad inteligentes',
            'Pantalla táctil a color',
            'Batería interna de emergencia',
        ],
        image: '/images/catalog/1 (3).jpg',
        icon: Stethoscope,
        certified: true,
    },
    {
        id: 'equipo-imagenologia',
        name: 'Equipo de Imagenología',
        category: 'equipos',
        subcategory: 'Diagnóstico por Imagen',
        description:
            'Equipos de ultrasonido y diagnóstico por imagen con tecnología de punta para estudios precisos y detallados.',
        features: [
            'Imágenes de alta resolución',
            'Múltiples modos de escaneo',
            'Sondas intercambiables',
            'Almacenamiento y exportación de estudios',
            'Interfaz ergonómica',
        ],
        image: '/images/catalog/1 (4).jpg',
        icon: Activity,
        certified: true,
    },
    {
        id: 'equipo-laboratorio',
        name: 'Equipo de Laboratorio',
        category: 'equipos',
        subcategory: 'Análisis Clínico',
        description:
            'Microscopios y equipos de laboratorio de alta precisión para análisis clínicos y estudios especializados.',
        features: [
            'Óptica de alta calidad',
            'Iluminación LED de larga duración',
            'Múltiples aumentos',
            'Diseño ergonómico',
            'Fácil mantenimiento',
        ],
        image: '/images/catalog/1 (5).jpg',
        icon: Microscope,
        certified: true,
    },

    // INSUMOS Y LABORATORIO
    {
        id: 'material-quirurgico',
        name: 'Material Quirúrgico',
        category: 'insumos',
        subcategory: 'Instrumental',
        description:
            'Instrumental quirúrgico de acero inoxidable de grado médico para procedimientos generales y especializados.',
        features: [
            'Acero inoxidable quirúrgico',
            'Esterilizable en autoclave',
            'Diseño ergonómico',
            'Alta durabilidad',
            'Certificación sanitaria',
        ],
        image: '/images/catalog/1 (6).jpg',
        icon: Shield,
        certified: true,
    },
    {
        id: 'guantes-proteccion',
        name: 'Guantes y Material de Protección',
        category: 'insumos',
        subcategory: 'Protección Personal',
        description:
            'Guantes de látex, nitrilo y vinilo de alta calidad para protección del personal médico y pacientes.',
        features: [
            'Sin polvo',
            'Hipoalergénicos',
            'Texturizados para mejor agarre',
            'Resistentes a perforaciones',
            'Disponibles en múltiples tallas',
        ],
        image: '/images/catalog/1 (7).jpg',
        icon: Shield,
        certified: true,
    },
    {
        id: 'jeringas-agujas',
        name: 'Jeringas y Agujas',
        category: 'insumos',
        subcategory: 'Material Desechable',
        description:
            'Jeringas y agujas desechables estériles de diferentes capacidades y calibres para uso médico.',
        features: [
            'Estériles y desechables',
            'Múltiples capacidades (1ml - 60ml)',
            'Agujas de diferentes calibres',
            'Graduación clara y precisa',
            'Empaque individual sellado',
        ],
        image: '/images/catalog/1 (8).jpg',
        icon: Syringe,
        certified: true,
    },
    {
        id: 'tubos-ensayo-reactivos',
        name: 'Tubos de Ensayo y Reactivos',
        category: 'insumos',
        subcategory: 'Material de Laboratorio',
        description:
            'Tubos de ensayo, vacutainers y reactivos químicos para análisis clínicos y estudios de laboratorio.',
        features: [
            'Material de alta pureza',
            'Estériles y certificados',
            'Diferentes capacidades',
            'Tapones codificados por color',
            'Trazabilidad completa',
        ],
        image: '/images/catalog/1 (9).jpg',
        icon: TestTube,
        certified: true,
    },
    {
        id: 'material-curacion',
        name: 'Material de Curación',
        category: 'insumos',
        subcategory: 'Cuidado de Heridas',
        description:
            'Gasas, vendas, apósitos y material de curación estéril para el cuidado y tratamiento de heridas.',
        features: [
            'Estériles y absorbentes',
            'Hipoalergénicos',
            'Diferentes tamaños',
            'Fácil aplicación',
            'Empaque individual',
        ],
        image: '/images/catalog/1 (10).jpg',
        icon: Pill,
        certified: true,
    },
];

export const categories = {
    equipos: {
        title: 'Maquinaria y Equipos',
        description:
            'Equipamiento médico de alta tecnología para diagnóstico y tratamiento.',
        icon: Activity,
    },
    insumos: {
        title: 'Insumos y Laboratorio',
        description:
            'Material de consumo y reactivos para laboratorios y procedimientos médicos.',
        icon: Syringe,
    },
};
