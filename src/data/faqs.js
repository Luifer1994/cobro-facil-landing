// Preguntas de cada página, en un solo lugar. La página las pinta (components/Faq.astro) y van también en los datos estructurados.
import { priceIn } from '../lib/buildPrices.js';
import { placeCount, places } from '../lib/countries.js';
import { price } from '../site.js';

export const priceFaq = [
    { q: '¿Cuánto vale Cobro Fácil al mes?', a: `${price.label} pesos al mes por negocio, con todas las funciones incluidas.` },
    { q: '¿Se paga más por cada cobrador?', a: 'No. Puedes crear los cobradores, supervisores y administradores que necesites por el mismo valor.' },
    { q: '¿Hay planes o funciones que se pagan aparte?', a: 'No. Hay un solo precio y todos los negocios tienen lo mismo.' },
    { q: '¿Hay límite de clientes o créditos?', a: 'No. Registra todos los clientes, rutas y créditos que tengas.' },
    { q: '¿Cómo pido el acceso?', a: 'Por WhatsApp. Creamos tu negocio, te entregamos el usuario de administrador y te ayudamos a instalar la app.' },
    { q: '¿Cuánto vale en otro país?', a: `Lo mismo, en tu moneda: ${price.long} al cambio del día. Son unos ${priceIn('PE')} en Perú, ${priceIn('MX')} en México y ${priceIn('EC')} en Ecuador. Escríbenos por WhatsApp y te decimos cómo pagarlo.` },
];

export const homeFaq = [
    { q: '¿Cuánto cuesta Cobro Fácil?', a: `${price.label} al mes por negocio. Es un solo precio con todo incluido: cobradores, rutas, clientes y créditos sin límite.` },
    { q: '¿Cómo empiezo?', a: 'Escríbenos por WhatsApp. Creamos tu negocio, te entregamos el usuario de administrador y te ayudamos a instalar la app en los celulares.' },
    { q: '¿Qué pasa si el cobrador no tiene señal?', a: 'Sigue cobrando y prestando. Todo se guarda en el celular con la hora real y sube solo cuando vuelve la señal, sin contarse dos veces.' },
    { q: '¿Cómo se calculan las cuotas?', a: 'Monto más interés, dividido en cuotas iguales. Tú eliges los días que no se cobra y si se saltan los festivos de tu país.' },
    { q: '¿Puedo tener varias rutas y cobradores?', a: 'Sí. Cada cobrador ve solo sus rutas y tú ves todo el negocio en el panel.' },
    { q: '¿Funciona fuera de Colombia?', a: `Sí. Funciona en ${placeCount} países: ${places}. Cada negocio trabaja con la moneda, los celulares, los documentos y los festivos del suyo.` },
    { q: '¿Funciona en iPhone, Android y computador?', a: 'Sí. El dueño suele usarlo en el computador y los cobradores en el celular.' },
];

export const countriesFaq = [
    { q: '¿Puedo tener negocios en varios países?', a: 'Sí. Cada negocio se crea con su país y su moneda, y tiene sus propios clientes, rutas y caja.' },
    { q: '¿Puedo cambiar el país de mi negocio?', a: 'Solo antes de registrar clientes, cajas o gastos. Después no, para que las cuentas no se mezclen.' },
    { q: '¿De dónde salen los festivos?', a: 'De un calendario público que nuestro servidor revisa cada año. Son los mismos en la app, en la calculadora y en estas páginas.' },
    { q: '¿Mi país no está en la lista?', a: 'Escríbenos por WhatsApp y cuéntanos cuál es.' },
];

export const toolsFaq = [
    { q: '¿Las herramientas son gratis?', a: 'Sí, todas. No piden registro ni correo.' },
    { q: '¿Funcionan en mi país?', a: `La calculadora, la tarjeta y el recibo trabajan con la moneda de ${placeCount} países. La calculadora y la tarjeta también saltan sus festivos.` },
    { q: '¿Guardan los datos de mis clientes?', a: 'No. Todo se hace en tu navegador y lo que escribes no se envía a ningún lado.' },
    { q: '¿Qué cambia con la app?', a: 'Estas herramientas sirven para un préstamo a la vez. La app lleva todos tus clientes, sus pagos, la ruta y la caja.' },
];

export const calculatorFaq = [
    { q: '¿Cómo calcula la cuota?', a: 'Suma el interés al monto, divide el total entre el número de cuotas y redondea hacia arriba. La última cuota corrige la diferencia para que el total sea exacto.' },
    { q: '¿El interés es mensual?', a: 'No. Es el porcentaje total que se suma al monto una sola vez, sin importar cuánto dure el préstamo.' },
    { q: '¿Tiene en cuenta los festivos?', a: 'Sí, los del país que elijas. Si dejas marcada la opción, las cuotas que caen en festivo pasan al siguiente día de cobro. Lo mismo con los domingos.' },
    { q: '¿En qué países sirve?', a: `En ${placeCount}: ${places}. Elige el tuyo y la cuenta sale con su moneda y sus festivos.` },
    { q: '¿Guarda mis datos?', a: 'No. La cuenta se hace en tu navegador y lo que escribes no se envía a ningún lado.' },
];

export const cardFaq = [
    { q: '¿Cómo descargo la tarjeta en PDF?', a: 'Toca "Imprimir o guardar en PDF" y elige "Guardar como PDF" en lugar de la impresora. En el celular también puedes compartir el archivo.' },
    { q: '¿Puedo hacer una tarjeta en blanco?', a: 'Sí. Marca "Dejar en blanco para llenar a mano" y salen los cuadros numerados con espacio para el nombre, las fechas y los valores.' },
    { q: '¿Sirve para préstamos semanales o mensuales?', a: 'Sí. Cambia la frecuencia y las fechas se acomodan solas. También puedes elegir tu país, con su moneda y sus festivos.' },
    { q: '¿Se guardan los datos de mi cliente?', a: 'No. La tarjeta se arma en tu navegador y no se envía a ningún lado.' },
];

export const receiptFaq = [
    { q: '¿Qué debe llevar un recibo de pago de un préstamo?', a: 'El nombre de quien paga, el valor recibido, la fecha, a qué cuota corresponde, cuánto queda debiendo y el nombre de quien recibió la plata.' },
    { q: '¿Cómo lo guardo en PDF?', a: 'Toca "Imprimir o guardar en PDF" y elige "Guardar como PDF" en lugar de la impresora.' },
    { q: '¿Puedo mandarlo por WhatsApp?', a: 'Sí. El botón abre WhatsApp con el recibo escrito y tú eliges a quién enviarlo.' },
    { q: '¿Se guardan los datos?', a: 'No. El recibo se arma en tu navegador y no se envía a ningún lado.' },
];

/** Página de preguntas frecuentes: [título, preguntas]. */
export const faqGroups = [
    ['Precio y registro', [
        { q: '¿Cuánto cuesta Cobro Fácil?', a: `${price.label} al mes por negocio, con todo incluido y sin límite de cobradores, rutas, clientes o créditos.` },
        { q: '¿Cómo registro mi negocio?', a: 'Escríbenos por WhatsApp con el nombre del negocio, tu documento, tu celular y tu correo. Lo creamos, te entregamos el acceso de administrador y te ayudamos a instalar la app.' },
        { q: '¿Funciona fuera de Colombia?', a: `Sí. Funciona en ${placeCount} países: ${places}. Cada negocio trabaja con la moneda, los celulares, los documentos y los festivos del suyo.` },
        { q: '¿Cobro Fácil presta dinero?', a: 'No. Es un software para negocios que prestan su propio dinero. No entregamos créditos, no recibimos pagos y no cobramos deudas.' },
    ]],
    ['En la calle', [
        { q: '¿Funciona sin internet?', a: 'Sí. El cobrador puede cobrar, prestar dentro de los topes, registrar clientes y anotar gastos sin señal. Todo sube solo cuando vuelve la conexión.' },
        { q: '¿En qué celulares funciona?', a: 'En Android y iPhone, y también en tabletas y computadores. Escríbenos y te ayudamos a instalarla.' },
        { q: '¿Cómo recibe el cliente su recibo?', a: 'El cobrador lo manda por WhatsApp después de cobrar, con el valor pagado, el saldo y la fecha de la próxima cuota.' },
        { q: '¿Qué pasa si el cobrador pierde el celular?', a: 'Lo que ya se sincronizó está seguro y se ve desde otro celular. Lo que no alcanzó a subir se pierde, por eso conviene sincronizar cada vez que haya señal.' },
    ]],
    ['Créditos y caja', [
        { q: '¿Puedo cobrar semanal, quincenal o mensual?', a: 'Sí. También a diario o cada cierto número de días.' },
        { q: '¿Se saltan los festivos?', a: 'Sí, si lo activas. La app conoce los festivos de cada país y también puedes marcar qué días de la semana no se cobra.' },
        { q: '¿Qué pasa cuando un cliente se atrasa?', a: 'Lo vencido se suma a la cuota de hoy y el cliente cambia de estado. Tú defines desde cuántas cuotas vencidas está en mora.' },
        { q: '¿Se puede borrar un pago?', a: 'No. Se anula con un motivo y queda marcado en el historial, para que siempre se sepa qué pasó.' },
    ]],
    ['Seguridad y datos', [
        { q: '¿Otros negocios pueden ver mis clientes?', a: 'No. Cada negocio tiene su propia base de datos.' },
        { q: '¿Puedo decidir qué ve cada empleado?', a: 'Sí. Creas roles con los permisos que quieras. Un cobrador ve solo sus rutas.' },
        { q: '¿Quién responde por los créditos y los cobros?', a: 'Cada negocio. Cobro Fácil presta el software y el negocio decide sus condiciones, sus cobros y cómo cumple las normas que le aplican.' },
    ]],
];
