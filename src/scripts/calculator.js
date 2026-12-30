// Calculadora de préstamos: escribe el resultado, el calendario de pagos y el texto para compartir.
import { element, fill, onPage, shareByWhatsApp } from './dom.js';
import { bindLoanForm, day } from './loanForm.js';

const PAGE = 'cobrofacil.co/calculadora-de-prestamos/';

const skipped = ({ rows, pedidas, saltos, buscando, motivo }) => {
    if (rows.length < pedidas) return `Con ese redondeo el préstamo se paga en ${rows.length} cuotas.`;
    return saltos.length && !buscando ? `Se saltan ${saltos.length} ${saltos.length === 1 ? 'día' : 'días'} ${motivo}.` : '';
};
const payment = ({ n, fecha, valor }, { buscando, money }) => element('li', 'flex justify-between gap-3 rounded-2xl bg-muted px-4 py-3 text-sm', [
    element('span', '', `${n}. ${buscando ? '…' : day(fecha, { weekday: 'short', day: 'numeric', month: 'short' })}`),
    element('b', 'tabular-nums', money(valor)),
]);

function render(plan) {
    const { rows, money, buscando } = plan;
    const [first, last] = [rows[0], rows.at(-1)];
    const values = {
        cuota: money(first.valor), total: money(plan.total), interes: money(plan.interes), ultima: money(last.valor),
        fin: buscando ? '…' : day(last.fecha, { day: 'numeric', month: 'short', year: 'numeric' }), saltos: skipped(plan),
    };
    fill(values);
    document.querySelector('[data-out="plan"]').replaceChildren(...rows.map((row) => payment(row, plan)));
    shareByWhatsApp([
        `Préstamo de ${money(plan.monto)}`, `Total: ${values.total}`,
        `${rows.length} cuotas de ${values.cuota}${last.valor === first.valor ? '' : ` (la última de ${values.ultima})`}`,
        ...(buscando ? [] : [`Termina el ${values.fin}`]), '', `Calculado en ${PAGE}`,
    ].join('\n'));
}

onPage('#calc', (form) => bindLoanForm(form, render));
