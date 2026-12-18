import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const files = [...html.matchAll(/<script src="(data\/[^"]+)"><\/script>/g)].map(m => m[1]);
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  files.map(f => fs.readFileSync(f, 'utf8')).join('\n') +
    ';this.D={ACTUALIDAD,AVISOS,BULOS_REDES,BULOS_POLITICOS,MEDIDAS_29N,FUENTES,TEMAS,FAQ,CASOS};',
  ctx
);
const D = ctx.D;

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`✗ ${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`! ${where}: ${msg}`);

const isDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d));
const isUrl = u => /^https:\/\/[^\s]+$/.test(u);
const today = new Date().toISOString().slice(0, 10);
const VEREDICTOS = [
  'Falso',
  'Engañoso',
  'Sin pruebas',
  'Casi siempre falso',
  'Bulo',
  'Cierto',
  'Explicado',
  'Nueva sección',
];

// Estados de las causas judiciales, para avisos que llevan a un caso de Corrupción
const ESTADOS = [
  'Condena firme',
  'Condena recurrible',
  'Juzgado, falta sentencia',
  'Irá a juicio',
  'En investigación',
  'Archivado',
];

const htmlIds = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const dataIds = new Map();
const addId = (id, where) => {
  if (!id) return err(where, 'falta "id"');
  if (dataIds.has(id)) err(where, `id repetido "${id}" (también en ${dataIds.get(id)})`);
  dataIds.set(id, where);
};
D.BULOS_REDES.forEach((b, i) => addId(b.id, `BULOS_REDES[${i}]`));
D.BULOS_POLITICOS.forEach((b, i) => addId(b.id, `BULOS_POLITICOS[${i}]`));
D.MEDIDAS_29N.forEach((m, i) => addId(m.id, `MEDIDAS_29N[${i}]`));
D.CASOS.forEach((x, i) => x.id && addId(x.id, `CASOS[${i}]`));
const exists = id =>
  htmlIds.has(id) || dataIds.has(id) || (id.startsWith('t-') && D.TEMAS.some(t => 't-' + t.id === id));

for (const [name, list] of [
  ['BULOS_REDES', D.BULOS_REDES],
  ['BULOS_POLITICOS', D.BULOS_POLITICOS],
]) {
  list.forEach((b, i) => {
    const w = `${name}[${i}] ${b.id || ''}`;
    if (!b.said) err(w, 'falta "said" (lo que se dice)');
    if (!b.real) err(w, 'falta "real" (lo que es verdad)');
    if (!VEREDICTOS.includes(b.v)) err(w, `veredicto "${b.v}" no reconocido (usa: ${VEREDICTOS.join(', ')})`);
    if (!Array.isArray(b.src) || !isUrl(b.src[1])) err(w, 'falta "src" con [nombre, url https]');
    const n = 1 + (b.more ? b.more.length : 0);
    if (n < 2) warn(w, 'solo tiene una fuente; añade otra en "more" para contrastarlo');
    (b.more || []).forEach(m => isUrl(m[1]) || err(w, `url no válida en "more": ${m[1]}`));
  });
}

D.ACTUALIDAD.forEach((a, i) => {
  const w = `ACTUALIDAD[${i}] ${a.t || ''}`.slice(0, 80);
  if (!isDate(a.date)) err(w, `fecha "${a.date}" no es AAAA-MM-DD`);
  if (a.hasta && !isDate(a.hasta)) err(w, `"hasta" "${a.hasta}" no es AAAA-MM-DD`);
  if (!a.t || !a.d) err(w, 'faltan "t" (título) o "d" (resumen)');
  if (!a.href || !a.href.startsWith('#') || !exists(a.href.slice(1)))
    err(w, `el enlace "${a.href}" no lleva a nada`);
  if (!a.hasta && a.date < new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10))
    warn(w, 'tiene más de 60 días: ¿sigue siendo actualidad? Bórralo o ponle "hasta"');
  if (a.hasta && a.hasta < today) warn(w, 'ya ha caducado y no se muestra: puedes borrarlo');
});

const avisoIds = new Set();
D.AVISOS.forEach((a, i) => {
  const w = `AVISOS[${i}] ${a.id || ''}`;
  if (!a.id) err(w, 'falta "id"');
  else if (avisoIds.has(a.id)) err(w, 'id repetido');
  avisoIds.add(a.id);
  if (!isDate(a.date)) err(w, `fecha "${a.date}" no es AAAA-MM-DD`);
  if (a.hasta && !isDate(a.hasta)) err(w, `"hasta" "${a.hasta}" no es AAAA-MM-DD`);
  if (!a.anchor || !exists(a.anchor)) err(w, `"anchor" "${a.anchor}" no existe en la web`);
  if (!VEREDICTOS.includes(a.v) && !ESTADOS.includes(a.v)) warn(w, `etiqueta "${a.v}" poco habitual`);
});

const urls = new Map();
D.FUENTES.forEach(([name, url], i) => {
  if (!isUrl(url)) err(`FUENTES[${i}]`, `url no válida: ${url}`);
  if (urls.has(url)) warn(`FUENTES[${i}] ${name}`, `url repetida (ya está en FUENTES[${urls.get(url)}])`);
  urls.set(url, i);
});

D.FAQ.forEach((f, i) => {
  if (!f.t || !f.a) err(`FAQ[${i}]`, 'falta "t" (pregunta) o "a" (respuesta)');
  for (const [, id] of (f.a || '').matchAll(/\]\(#([a-z0-9-]+)\)/g))
    if (!exists(id)) err(`FAQ[${i}] ${f.t}`, `enlace a "#${id}" que no existe`);
});

console.log(warnings.join('\n'));
if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} error(es), ${warnings.length} aviso(s)`);
  process.exit(1);
}
console.log(`\nTodo correcto · ${warnings.length} aviso(s)`);
