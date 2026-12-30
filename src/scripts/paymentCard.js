// Tarjeta de cobro diario para imprimir: los datos del préstamo y un cuadro por cuota. En blanco, solo los números.
import { element, fill, onPage } from './dom.js';
import { bindLoanForm, day } from './loanForm.js';

const MAX_PAYMENTS = 120;
const LONG = { day: 'numeric', month: 'short', year: 'numeric' };

const box = ({ n, fecha, valor }, { blank, buscando, money }) => element('li', 'flex h-16 flex-col justify-between rounded-md border border-[#999] p-1 text-[11px] leading-tight break-inside-avoid', [
    element('span', 'flex justify-between gap-1', [element('b', '', String(n)), element('span', '', blank || buscando ? '' : day(fecha, { day: 'numeric', month: 'short' }))]),
    element('span', 'text-right text-[#555] tabular-nums', blank ? '' : money(valor)),
]);

onPage('#tarjeta', (form) => {
    const field = (name) => form.elements.namedItem(name);
    const text = (name) => field(name).value.trim();
    bindLoanForm(form, (plan) => {
        const { rows, money, buscando } = plan;
        const blank = field('blanco').checked;
        const values = { cliente: text('cliente'), inicio: day(plan.inicio, LONG), monto: money(plan.monto), total: money(plan.total), cuota: money(rows[0].valor), fin: buscando ? '…' : day(rows.at(-1).fecha, LONG) };
        fill(blank ? Object.fromEntries(Object.keys(values).map((key) => [key, ''])) : values);
        fill({ negocio: text('negocio') || (blank ? '' : 'Tu negocio') });
        document.querySelector('[data-out="cuadros"]').replaceChildren(...rows.map((row) => box(row, { ...plan, blank })));
    }, MAX_PAYMENTS);
});
