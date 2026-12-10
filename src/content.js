// Textos de la landing. Solo español (Colombia).
// No hay registro público: el negocio lo crea el dueño de la plataforma, así que los botones piden acceso.
const whatsapp = import.meta.env.PUBLIC_WHATSAPP || '573117952897';
const whatsappUrl = (text) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;

export const site = {
    appUrl: import.meta.env.PUBLIC_APP_URL || 'https://app.cobrofacil.co',
    contactUrl: whatsappUrl('Hola, quiero registrar mi negocio en Cobro Fácil.'),
    planUrl: (plan) => whatsappUrl(`Hola, quiero registrar mi negocio en Cobro Fácil con el plan ${plan}.`),
};

export const c = {
    nav: [['#como-funciona', 'Cómo funciona'], ['#funciones', 'Funciones'], ['#planes', 'Planes'], ['#preguntas', 'Preguntas']],
    login: 'Entrar', cta: 'Solicitar acceso', ctaNote: 'Te creamos el negocio y te entregamos el acceso.',
    heroTitle: 'Tu cartera al día,', heroAccent: 'cobro por cobro.',
    heroText: 'Crea créditos en la calle, ordena la ruta por cercanía, cobra aunque no haya señal y liquida a tus cobradores en minutos.',
    hero: { label: 'Recaudado hoy', value: '$ 2.846.000', note: 'de una meta de $ 3.910.000', split: [['Falta por cobrar', '$ 1.064.000'], ['Prestado hoy', '$ 3.200.000'], ['Gastos', '$ 96.000']], next: 'Siguiente · 180 m', client: 'Deimer Ospino', due: '$ 12.000' },
    how: { title: 'Así funciona', steps: [['Presta', 'Cédula, nombre, WhatsApp y la ubicación de la casa. Las cuotas se calculan solas, sin domingos ni festivos.'], ['Cobra', 'El cobrador ve en el mapa a quién visitar primero. Si alguien no paga, mañana se le cobra doble.'], ['Liquida', 'Base + cobrado − préstamos − gastos. Cuentas los billetes y la app te dice si cuadra.']] },
    feat: { title: 'Todo lo que pasa en la calle, en tu celular', items: [['icon-[solar--routing-2-linear]', 'Rutas por cercanía', 'Del cliente más cerca al más lejos. El que paga sale del mapa de hoy.'], ['icon-[solar--cloud-upload-linear]', 'Funciona sin internet', 'Cobra y presta sin señal; todo sube solo y nunca se duplica.'], ['icon-[solar--radar-2-linear]', 'Cobradores en vivo', 'Mira dónde está cada uno y cuánto lleva cobrado.'], ['icon-[solar--calculator-linear]', 'Liquidación sin descuadres', 'Conteo de billetes y transferencias confirmadas.'], ['icon-[solar--qr-code-linear]', 'Nequi, Bancolombia y más', 'Sube tus QR; el cobrador lo muestra y guarda la captura.'], ['icon-[solar--shield-check-linear]', 'Nada se borra', 'Pagos con foto y ubicación. Las anulaciones piden motivo.']] },
    plans: { title: 'Planes', note: 'Pagas por cobradores activos. Clientes y créditos ilimitados.', month: '/ mes', choose: 'Solicitar este plan', items: [['Básico', '$ 49.900', ['1 cobrador y 1 ruta', 'Cuotas automáticas', 'Modo sin internet']], ['Pro', '$ 119.900', ['Hasta 5 cobradores', 'Mapa en vivo', 'Liquidación y bases', 'Roles y permisos']], ['Empresa', '$ 249.900', ['Cobradores ilimitados', 'Alertas antifraude', 'Reportes de utilidad', 'Soporte prioritario']]] },
    faq: { title: 'Preguntas frecuentes', items: [['¿Cómo empiezo?', 'Solicita acceso. Creamos tu negocio, te entregamos el usuario de administrador y desde ahí agregas a tus cobradores.'], ['¿Qué pasa si el cobrador no tiene señal?', 'Sigue cobrando y prestando. Todo se guarda en el celular con la hora real y sube solo cuando vuelve la señal, sin contarse dos veces.'], ['¿Cómo se calculan las cuotas?', 'Monto más interés, dividido en cuotas iguales. Tú eliges los días que no se cobra y si se saltan los festivos de Colombia.'], ['¿Y si un cliente paga de más?', 'Lo que sobra abona a la siguiente cuota (o a las últimas, como prefieras).'], ['¿Puedo tener varias rutas y cobradores?', 'Sí. Cada cobrador ve solo sus rutas y tú ves todo el negocio en el panel.'], ['¿Funciona en iPhone, Android y computador?', 'Sí. El dueño suele usarlo en el computador y los cobradores en el celular.']] },
    footer: 'Cobro Fácil es un software para administrar tu negocio. Cada negocio es responsable de cumplir las normas de crédito y la tasa de usura vigente en Colombia.',
};
