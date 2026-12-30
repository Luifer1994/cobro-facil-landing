/* Cuotas de la calculadora pública. Los festivos llegan por `holidayName` (holidays.js); sin él se usan los de Colombia. Copia de cobro-facil-app/src/lib/loan/loan.js:
   interés simple sobre el monto, cuotas iguales redondeadas y la última ajusta la diferencia. Si la app cambia, cambia aquí. */
const pad = n => String(n).padStart(2, '0');
const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const parse = s => { if (s instanceof Date) return new Date(s.getFullYear(), s.getMonth(), s.getDate()); const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}
const nextMonday = d => { const w = d.getDay(); return w === 1 ? d : addDays(d, (8 - w) % 7); };
const cache = {};
/** Festivos de Colombia del año: Map 'YYYY-MM-DD' → nombre. */
function festivos(y) {
  if (cache[y]) return cache[y];
  const E = easter(y), M = new Map();
  const fix = (m, d, n) => M.set(key(new Date(y, m - 1, d)), n);
  const mon = (m, d, n) => M.set(key(nextMonday(new Date(y, m - 1, d))), n);
  const rel = (off, n, moveMonday) => { const d = addDays(E, off); M.set(key(moveMonday ? nextMonday(d) : d), n); };
  fix(1, 1, 'Año Nuevo'); mon(1, 6, 'Reyes Magos'); mon(3, 19, 'San José'); rel(-3, 'Jueves Santo'); rel(-2, 'Viernes Santo');
  fix(5, 1, 'Día del Trabajo'); rel(39, 'Ascensión', true); rel(60, 'Corpus Christi', true); rel(68, 'Sagrado Corazón', true);
  mon(6, 29, 'San Pedro y San Pablo'); if (y >= 2026) mon(7, 9, 'Virgen de Chiquinquirá'); /* Ley 2578 de 2026 */ fix(7, 20, 'Independencia'); fix(8, 7, 'Batalla de Boyacá'); mon(8, 15, 'Asunción de la Virgen');
  mon(10, 12, 'Día de la Raza'); mon(11, 1, 'Todos los Santos'); mon(11, 11, 'Independencia de Cartagena'); fix(12, 8, 'Inmaculada Concepción'); fix(12, 25, 'Navidad');
  return (cache[y] = M);
}
const holidayName = d => festivos(d.getFullYear()).get(key(d)) || null;
/** ¿Se cobra este día? offDays: días de la semana sin cobro (0 = domingo … 6 = sábado) */
function isWorkday(d, cfg) {
  if ((cfg.offDays || []).includes(d.getDay())) return false;
  if (cfg.skipHolidays !== false && cfg.holidayName(d)) return false;
  return true;
}
function nextWorkday(d, cfg) { let x = d; for (let i = 0; i < 60 && !isWorkday(x, cfg); i++) x = addDays(x, 1); return x; }

const FREQ = { diario: 'Diario', semanal: 'Semanal', quincenal: 'Quincenal', mensual: 'Mensual', cada: 'Cada N días' };

/** Plan de cuotas de un crédito normal (interés fijo sobre el monto) */
function schedule(o) {
  const monto = Math.max(0, Math.round(+o.monto || 0));
  const tasa = Math.max(0, +o.tasa || 0) / 100;
  const n = Math.max(1, Math.round(+o.cuotas || 1));
  const red = +o.redondeo || 100;
  const total = Math.round(monto * (1 + tasa));
  const valor = Math.ceil(total / n / red) * red;
  const cfg = { offDays: o.offDays || [], skipHolidays: o.skipHolidays !== false, holidayName: o.holidayName ? (d) => o.holidayName(key(d)) : holidayName };
  const inicio = parse(o.inicio || new Date());
  const freq = o.frecuencia || 'diario';
  const step = freq === 'semanal' ? 7 : freq === 'quincenal' ? 15 : freq === 'cada' ? Math.max(1, +o.cadaDias || 2) : 1;
  const out = []; let base = inicio; let acc = 0; const saltos = [];
  for (let i = 0; i < n; i++) {
    let target;
    if (freq === 'mensual') { target = new Date(inicio.getFullYear(), inicio.getMonth() + i + 1, Math.min(inicio.getDate(), 28)); }
    else if (i === 0 && o.primerCobro === 'mismo') target = inicio;
    else target = addDays(base, step);
    let f = target;
    while (!isWorkday(f, cfg)) { saltos.push({ fecha: key(f), motivo: cfg.holidayName(f) || 'Día sin cobro' }); f = addDays(f, 1); }
    const v = i === n - 1 ? total - acc : Math.min(valor, total - acc);
    out.push({ n: i + 1, fecha: key(f), valor: Math.max(0, v), pagado: 0 });
    acc += v; base = freq === 'diario' ? f : target;
  }
  const fin = out.length ? parse(out[out.length - 1].fecha) : inicio;
  const dias = Math.max(1, Math.round((fin - inicio) / 864e5));
  return { monto, tasa: tasa * 100, total, interes: total - monto, valorCuota: valor, cuotas: out, inicio: key(inicio), fin: key(fin), diasPlazo: dias,
    tasaMensual: +(tasa * 100 / dias * 30).toFixed(1), saltos: dedupe(saltos), frecuencia: freq };
}
const dedupe = a => { const s = new Set(); return a.filter(x => !s.has(x.fecha) && s.add(x.fecha)); };


export { festivos, schedule, key as dateKey, parse as parseDate };
