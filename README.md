# Ojo al voto

Web divulgativa sobre qué vota cada partido en las leyes que tocan el sueldo, la pensión y la vivienda, con datos contrastados, bulos desmontados y una sección de **Actualidad** que se actualiza a menudo.

Web: https://ojoalvoto.org

## Cómo está hecha

Es una web estática: HTML, CSS y JavaScript sin frameworks ni paso de compilación. Se puede abrir `index.html` directamente en el navegador.

```
index.html            estructura de las pantallas
css/styles.css        estilos (modo claro y oscuro)
js/app.js             lógica: navegación, gráficos, chat, avisos
data/                 todo el contenido editable
  actualidad.js       temas de Actualidad y avisos de la campana
  bulos.js            bulos de políticos y de redes
  cambios.js          medidas tras el 29N
  votaciones.js       partidos y votaciones del Congreso
  temas.js            temas de la pantalla Entender
  corrupcion.js       casos y condenas
  economia.js         series de datos (SMI, paro, vivienda…)
  elecciones.js       escaños del 29N
  ayuntamientos.js    alcaldías de capitales
  glosario.js         glosario
  chat.js             preguntas y respuestas del chat
  fuentes.js          lista de fuentes de la web
scripts/check.mjs     comprueba que el contenido está bien antes de publicar
.claude/agents/       agente verificador para Claude Code
```

## Trabajar en local

```bash
npm install          # solo instala Prettier
npm run dev          # sirve la web en http://localhost:3000
npm run check        # comprueba enlaces, fechas, ids y fuentes
npm run format       # da formato al código
```

## Publicar

Netlify publica la carpeta raíz tal cual (`netlify.toml`). Cada push a `main` despliega la web.

En GitHub, cada pull request ejecuta `npm run check` y `npm run format:check`; si fallan, no se debería fusionar.

## Colaborar

Lee [CONTRIBUTING.md](CONTRIBUTING.md): explica cómo añadir un tema de Actualidad, un aviso, un bulo o una sección, y qué fuentes usamos.
