// Herramientas gratis: `text` va en el menú; `when` y `detail`, en /herramientas/.
export const tools = [
    { href: '/calculadora-de-prestamos/', label: 'Calculadora de préstamos', text: 'Cuota, total y fecha final.', icon: 'icon-[solar--calculator-linear]',
        when: 'Antes de prestar', detail: 'Escribes el monto, el interés y las cuotas. Te da el valor de cada pago y la fecha en que termina, sin domingos ni festivos de tu país.' },
    { href: '/tarjeta-de-cobro-diario/', label: 'Tarjeta de cobro', text: 'Para imprimir o guardar en PDF.', icon: 'icon-[solar--clipboard-list-linear]',
        when: 'Al entregar la plata', detail: 'Una tarjeta con cada cuota, su fecha y el espacio para marcar. Imprime dos: una para el cliente y otra para el cobrador.' },
    { href: '/recibo-de-pago-de-prestamo/', label: 'Recibo de pago', text: 'Listo para mandar por WhatsApp.', icon: 'icon-[solar--bill-check-linear]',
        when: 'Cuando te pagan', detail: 'El comprobante con el valor, la cuota y el saldo. Lo mandas por WhatsApp o lo guardas en PDF.' },
    { href: '/guias/tabla-de-cuotas-de-prestamos/', label: 'Tabla de cuotas', text: 'La cuota ya calculada, por monto.', icon: 'icon-[solar--checklist-minimalistic-linear]',
        when: 'Para consultar rápido', detail: 'Las cuotas de los montos más usados, con 10 % y 20 % de interés. Sirve en cualquier moneda.' },
];
