// Datos del sitio en un solo lugar: precio, contacto y menú. Solo español.
// No hay registro público: el negocio lo crea el dueño de la plataforma, así que los botones piden acceso por WhatsApp.
export const url = 'https://cobrofacil.co';
export const name = 'Cobro Fácil';
const phone = String(import.meta.env?.PUBLIC_WHATSAPP || '573117952897');
const local = phone.replace(/^57/, '');

export const whatsapp = {
    phone,
    label: `+57 ${local.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3')}`,
    link: (text = 'Hola, quiero registrar mi negocio en Cobro Fácil.') => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
};
export const appUrl = import.meta.env?.PUBLIC_APP_URL || 'https://app.cobrofacil.co';

/** Un solo precio, sin planes. Si cambia, se cambia aquí (textos, datos estructurados e imágenes salen de este valor). */
export const price = { value: 80000, label: '$\u00a080.000', plain: '$ 80.000', currency: 'COP', long: '80.000 pesos colombianos' };

/** "$ 80.000" con espacio duro: el signo nunca queda solo al final de una línea. */
export const keepMoney = (text) => String(text).replace(/\$ (?=\d)/g, '$\u00a0');

export const cta = 'Escribir por WhatsApp';
export const defaultDescription = `Presta, cobra y cuadra caja sin cuaderno. Rutas por cercanía, cobro sin internet, cobradores en vivo y liquidación diaria. Todo incluido por ${price.plain} al mes.`;

export const nav = [
    ['/funciones/', 'Funciones'],
    ['/precio/', 'Precio'],
    ['/paises/', 'Países'],
    ['/calculadora-de-prestamos/', 'Calculadora'],
    ['/guias/', 'Guías'],
    ['/preguntas-frecuentes/', 'Preguntas'],
];

/** Todo lo que incluye el precio. */
export const included = [
    'Cobradores y supervisores sin límite',
    'Rutas, clientes y créditos sin límite',
    'Ruta ordenada por cercanía en el mapa',
    'Cobro y préstamo sin internet',
    'Cobradores en vivo',
    'Caja, bases, gastos y liquidación',
    'Cuotas automáticas sin domingos ni festivos',
    'Recibos por WhatsApp',
    'Pagos en efectivo, Nequi, Yape, Pix y más',
    'Puntaje de cómo paga cada cliente',
    'Roles, permisos y aprobaciones',
    'Bitácora: nada se borra',
];
