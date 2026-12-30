// Contenido fijo de la portada.
import cobrar from '../assets/app/cobrar-hoy.png';
import liquidacion from '../assets/app/liquidacion-del-dia.png';
import mapa from '../assets/app/mapa-ruta-de-cobro.png';
import panel from '../assets/app/panel-del-negocio.png';

export const hero = { image: mapa, alt: 'Ruta de cobro en el mapa de Cobro Fácil con las paradas en orden y el recorrido por las calles', flags: ['MX', 'CO', 'PE'] };

/** [ícono, título, texto] */
export const steps = [
    ['icon-[solar--hand-money-linear]', 'Presta', 'Documento, nombre, WhatsApp y la ubicación de la casa. Las cuotas se calculan solas, sin domingos ni festivos.'],
    ['icon-[solar--wallet-money-linear]', 'Cobra', 'El cobrador ve en el mapa a quién visitar primero. Lo atrasado se suma solo a la cuota de hoy.'],
    ['icon-[solar--calculator-linear]', 'Liquida', 'Base + cobrado − préstamos − gastos. Cuentas los billetes y la app te dice si cuadra.'],
];

/** Pantallas de la app: [imagen, descripción, título, texto, enlace] */
export const shots = [
    [cobrar, 'Pantalla para cobrar de Cobro Fácil, con el total del día y la lista de clientes', 'La lista de hoy', 'A quién cobrarle, cuánto debe y cómo va cada cliente.', '/app-para-cobradores/'],
    [liquidacion, 'Liquidación diaria de cobradores en Cobro Fácil con base, cobrado, prestado y gastos', 'La caja, cuadrada', 'Cuánto debe entregar cada cobrador, sin sacar cuentas.', '/funciones/liquidacion-de-caja/'],
    [panel, 'Panel del negocio en Cobro Fácil con recaudo, préstamos, gastos y utilidad', 'El negocio, en una pantalla', 'Lo recaudado, lo prestado y la utilidad por fecha o por ruta.', '/funciones/clientes-y-cartera/'],
];
