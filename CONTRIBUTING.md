# Cómo colaborar en Ojo al voto

Todo el contenido está en `data/`. Para añadir o quitar cosas casi nunca hace falta tocar `js/app.js` ni `index.html`.

## Flujo de trabajo

1. Crea una rama: `git checkout -b bulo-nombre-corto`.
2. Edita el archivo de `data/` que toque.
3. Ejecuta `npm run check` y `npm run format`.
4. Abre un pull request. La otra persona lo revisa antes de fusionar: comprueba las fuentes, no solo el código.
5. Al fusionar en `main`, Netlify publica solo.

`npm run check` avisa si un enlace no lleva a ningún sitio, si una fecha está mal escrita, si un id está repetido o si un bulo tiene una sola fuente.

## Qué fuentes usamos

Juzgamos las fuentes por su fiabilidad, no por su ideología.

| Nivel | Ejemplos | Cómo usarlas |
| --- | --- | --- |
| Primarias | BOE, INE, Banco de España, Congreso, tribunales, Junta Electoral Central, ministerios, Eurostat, TJUE | Siempre que existan |
| Verificadores (IFCN/EFCSN) | Maldita, Newtral, EFE Verifica, RTVE Verifica | Para veredictos de bulos |
| Agencias y medios de referencia | EFE, Europa Press, RTVE, El País, El Mundo, La Vanguardia, elDiario.es, El Confidencial, ABC | Valen como segunda fuente |
| Necesitan otra fuente fiable al lado | Medios con historial de bulos según los verificadores (OKDiario, Vozpópuli, La Razón, El Debate, Esdiario…), medios abiertamente partidistas de cualquier lado (Público, El Plural, El Salto, The Objective…), webs poco conocidas, blogs y Wikipedia | Nunca como única fuente de un dato |

- Cada afirmación necesita **al menos dos fuentes fiables e independientes**. En los bulos, la primera va en `src` y las demás en `more`.
- Un medio partidista sí sirve para citar **lo que dice** un partido o una persona.
- Si algo no está claro, se marca como «Sin pruebas» o se explica que está pendiente. No se inventa.
- **Equilibrio de fuentes en la actualidad.** Para cada noticia, busca al menos una fuente primaria o de agencia, un medio de referencia o no partidista, y medios de líneas distintas. No te apoyes solo en medios de un lado, sea cual sea.
- **Atribuye, no afirmes.** En causas abiertas y sentencias recurribles, cuenta lo que dice cada parte (tribunal, fiscalía, investigados, defensa) y quién lo dice. Sin valoraciones propias ni reacciones de partidos.

## Tono

- Criticamos propuestas y leyes, no a personas ni a colectivos.
- Nada que señale a inmigrantes, musulmanes ni a ningún grupo. Si un bulo va contra un colectivo, lo decimos.
- En cada medida polémica están los argumentos de quien la propone y de quien se opone.
- Escribimos claro y cercano, como se lo contarías a alguien, sin jerga.

## Recetas

### Añadir un tema a Actualidad

En `data/actualidad.js`, dentro de `ACTUALIDAD`:

```js
{
  date: '2026-12-15',
  tag: 'Bulo',
  cls: 'bulo',
  t: 'Título corto',
  d: 'Una o dos frases que resuman.',
  href: '#bulo-mi-id',
  hasta: '2027-01-31',
},
```

| Campo | Qué es |
| --- | --- |
| `date` | Fecha AAAA-MM-DD. Se ordena solo: el más reciente sale primero |
| `tag` | Etiqueta visible: «Bulo», «Qué cambia», «Dato»… |
| `cls` | Color de la etiqueta: `bulo` (coral), `dato` (azul) o vacío (lima) |
| `t` / `d` | Título y resumen |
| `href` | A dónde lleva: `#id` de un bulo, una medida o una sección |
| `hasta` | Opcional. Después de esa fecha deja de mostrarse |
| `fijo` | Opcional. `true` lo deja siempre arriba |

### Añadir un aviso a la campana

En `data/actualidad.js`, dentro de `AVISOS`:

```js
{ id: '2026-12-15-mi-aviso', date: '2026-12-15', said: 'Texto del aviso', v: 'Falso', anchor: 'bulo-mi-id' },
```

- `id` debe ser nuevo: así la campana lo marca como «Nuevo» a quien ya había visto los anteriores.
- `anchor` es el id de la tarjeta a la que lleva. Si lleva a una sección entera, añade `href: '#seccion'`.
- Para anunciar algo general (una sección nueva), usa `v: 'Nueva sección'` y `cls: 'info'`.
- También acepta `hasta` y `fijo`.

### Añadir un bulo

En `data/bulos.js`: `BULOS_REDES` si corre por redes o `BULOS_POLITICOS` si lo ha dicho un político.

```js
{
  id: 'bulo-mi-id',
  when: 'dic 2026',
  tag: 'Sobre migración',
  said: 'Lo que se dice, entre comillas.',
  v: 'Falso',
  real: 'Lo que es verdad, explicado. Admite <b>negritas</b> y <br>.',
  src: ['Maldita', 'https://maldita.es/...'],
  more: [['Newtral', 'https://www.newtral.es/...']],
},
```

- `v` puede ser `Falso`, `Engañoso`, `Sin pruebas`, `Casi siempre falso` o `Bulo`.
- `vlbl: 'Datos de'` cambia el «Verificado por» cuando la fuente principal no es un verificador.
- En los bulos de políticos, `who` es quien lo dijo y `p` es la lista de partidos, por ejemplo `['PP']`.

### Añadir una medida a «Tras el 29N»

En `data/cambios.js`, dentro de `MEDIDAS_29N`. Los campos son: `id`, `who` (quién lo propone), `t` (título), `vd` (veredicto: `['si','Sí pueden']`, `['parte','Solo en parte']` o `['no','No']`), `sum` (resumen), `que` (qué se propone), `cambia` y `no` (listas), `favor` y `contra` (los argumentos de cada lado), `dato` (opcional) y `src` (lista de `[nombre, url]`).

### Añadir una pregunta al chat

En `data/chat.js`, dentro de `FAQ`:

```js
{
  t: '¿La pregunta tal cual?',
  k: ['palabras', 'que la activan'],
  a: 'Respuesta. Admite **negrita** y enlaces internos como [Bulos](#bulos).',
  menu: '🧭 Tras el 29N: qué cambia',
},
```

Con `menu`, la pregunta aparece sola en ese grupo del menú del chat. Si el grupo no existe, se crea.

### Añadir una fuente a la lista general

En `data/fuentes.js`: `['Nombre descriptivo (medio)', 'https://...']`.

### Añadir una sección nueva

1. En `index.html`, copia un bloque `<section>` existente y dale un `id` y un `data-screen`. Ese `data-screen` es la pantalla del menú inferior donde aparece, por ejemplo `actualidad`.
2. Si la sección necesita datos, crea `data/mi-seccion.js` y añádelo a `index.html` antes de `js/app.js`.
3. El código que pinta la sección va en `js/app.js`, dentro de su propio bloque `{ ... }`.
4. Ejecuta `npm run check`.

## Verificar antes de publicar

En `.claude/agents/verificador.md` hay un agente para Claude Code que revisa un cambio contrastando cada dato en varias fuentes. Uso: abre Claude Code en el repositorio y pide «usa el agente verificador con los cambios de esta rama».
