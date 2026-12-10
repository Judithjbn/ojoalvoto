const BULOS_POLITICOS = [
  {
    id: 'bulo-desde-2018-espana-mejorado',
    p: ['PSOE'],
    who: 'Pedro Sánchez',
    when: 'junio 2026',
    said: '«Desde 2018 España ha mejorado en los cuatro índices más prestigiosos de calidad democrática».',
    v: 'Engañoso',
    real: 'Solo mejoró la puntuación en uno de los cuatro, el de The Economist.',
    src: ['Newtral', 'https://www.newtral.es/sanchez-indices-democratica-factcheck/20260625/'],
    more: [
      [
        'The Objective (índices internacionales)',
        'https://theobjective.com/espana/2026-04-09/democracia-sanchez-indices/',
      ],
    ],
  },
  {
    id: 'bulo-paro-andalucia-cuando-gobierno',
    p: ['SUM'],
    who: 'Yolanda Díaz',
    when: 'mayo 2025',
    said: 'Que el paro en Andalucía era del 34% cuando su Gobierno llegó al poder.',
    v: 'Engañoso',
    real: 'El paro en Andalucía llegó a ser del 34%, pero no cuando ella entró en el Gobierno: entonces era del 20,8% según la EPA, 13 puntos menos.',
    src: ['Newtral', 'https://www.newtral.es/paro-andalucia-yolanda-diaz-factcheck/20250527/'],
  },
  {
    id: 'bulo-andalucia-lidero-inversion-extranjera',
    p: ['PP'],
    who: 'Alberto Núñez Feijóo',
    when: 'mayo 2026',
    said: 'Que Andalucía lideró la inversión extranjera en España en 2025.',
    v: 'Falso',
    real: 'En los últimos 20 años Andalucía ha estado entre el 3.º y el 6.º puesto en inversión extranjera (DataInvex).',
    src: ['Newtral', 'https://www.newtral.es/inversion-andalucia-factcheck/20260511/'],
    more: [
      [
        'Comunidad de Madrid (inversión 2025: 15.970 millones)',
        'https://www.comunidad.madrid/sites/default/files/doc/economia/inversion_exterior_iv_tr_2025.pdf',
      ],
      [
        'Junta de Andalucía, Informe Económico 2025 (1.364,1 millones)',
        'https://juntadeandalucia.es/sites/default/files/inline-files/2026/06/InformeEcon%C3%B3mico2025_bt.pdf',
      ],
    ],
  },
  {
    id: 'bulo-fiscalia-habia-ofrecido-pacto',
    p: ['PP'],
    lbl: 'PP (Gobierno de Madrid)',
    who: 'Miguel Ángel Rodríguez, jefe de gabinete de Ayuso',
    when: 'marzo 2024',
    said: 'Que la Fiscalía había ofrecido un pacto a la pareja de Ayuso y luego se echó atrás.',
    v: 'Falso',
    real: 'El propio Supremo calificó su versión de «absolutamente falsa»: el pacto lo propuso la defensa de González Amador.',
    src: [
      'eldiario.es',
      'https://www.eldiario.es/politica/supremo-certifica-victoria-bulo-difundio-miguel-angel-rodriguez-proteger-pareja-ayuso_1_12831677.amp.html',
    ],
    more: [
      [
        'Ara',
        'https://es.ara.cat/politica/supremo-publica-condena-fiscal-general-no-responder-noticia-falsa-comision-delito_1_5586874.html',
      ],
      [
        'Maldita (cronología)',
        'https://maldita.es/malditateexplica/20251017/cronologia-fiscal-general-gonzalez-amador-mar/',
      ],
    ],
  },
  {
    id: 'bulo-comunidad-madrid-habia-destinado',
    p: ['VOX'],
    who: 'Santiago Abascal',
    when: 'octubre 2019',
    said: 'Que la Comunidad de Madrid había destinado 24 millones a crear 200 plazas más para menores extranjeros sin familia.',
    v: 'Falso',
    real: 'Esas 200 plazas no se habían creado: la Comunidad licitó 120 plazas (ampliables a 144) para consolidar las que ya funcionaban de emergencia.',
    src: [
      'Maldita',
      'https://maldita.es/malditobulo/20191107/los-bulos-que-ha-usado-vox-para-hablar-de-inmigracion-manadas-ayudas-al-alquiler-mena-y-paguitas-de-664-euros/',
    ],
    more: [
      [
        'Maldita (recopilación de noviembre de 2019)',
        'https://maldita.es/malditobulo/20191113/los-bulos-que-ha-usado-vox-para-hablar-de-inmigracion-manadas-ayudas-al-alquiler-mena-y-paguitas-de-664-euros-4/',
      ],
    ],
  },
  {
    id: 'bulo-inmigrantes-tienen-facilidades-espanoles',
    p: ['PP', 'VOX'],
    lbl: 'PP y Vox',
    who: 'Varios dirigentes (Maroto, Albiol, Casado, Abascal)',
    when: '2016–2019',
    said: 'Que los inmigrantes tienen más facilidades que los españoles para cobrar ayudas sociales.',
    v: 'Sin pruebas',
    real: 'Maldita preguntó a las 17 comunidades, Ceuta, Melilla y al Ministerio: ninguna ayuda se reparte favoreciendo a los inmigrantes. Se dan por ingresos y situación familiar, no por nacionalidad.',
    src: [
      'Maldita',
      'https://maldita.es/malditobulo/20191116/ayudas-a-inmigrantes-un-rastreo-de-las-ayudas-sociales-desmonta-el-discurso-de-que-los-inmigrantes-tienen-mas-facilidades-de-acceso-que-los-espanoles/',
    ],
    more: [
      [
        'elDiario.es (ayudas al alquiler de Madrid 2019)',
        'https://www.eldiario.es/desalambre/legislacion-discrimina-nacionales-comunidad-madrid_1_1283004.amp.html',
      ],
    ],
  },
];

const BULOS_REDES = [
  {
    id: 'bulo-cera-29n',
    when: 'dic 2026',
    tag: 'Contra el PSOE y el Gobierno',
    said: '«Han manipulado los votos del extranjero para el PSOE: es un pucherazo con la Ley de Nietos». También se dice de Melilla.',
    v: 'Sin pruebas',
    real: 'En el extranjero podían votar unos 2,66 millones de españoles. Votaron bastantes más que en 2023, cuando lo hicieron 233.688 (el 10%); la cifra oficial la publicará la Junta Electoral Central. Según recuentos de prensa todavía provisionales, el PSOE fue el más votado fuera en 42 de 50 provincias, con unos 13.000 votos más que el PP. Pero el PP ya había ganado las elecciones por más de un millón de votos, y el voto exterior solo cambió <b>un escaño</b>: el último de A Coruña, que pasó del BNG al PSOE.<br><br><b>¿Hay pruebas de manipulación?</b> Hasta hoy, no. La Junta Electoral de A Coruña rechazó por unanimidad el recurso de Vox, y la de Melilla rechazó las quejas de PP y Vox por «muy genéricas». Un detalle: en A Coruña, el voto exterior de Vox pasó de 829 votos en 2023 a 2.101 (+153%), y el del PSOE de 2.713 a 4.635 (+71%). Vox creció fuera más que el PSOE, justo el tipo de aumento que señala como sospechoso.<br><br><details class="howto" open><summary>Cómo viaja un voto desde el extranjero, y por qué es tan difícil amañarlo</summary><ol class="vsteps"><li><b>Quién puede votar.</b> Solo españoles inscritos en el censo de residentes en el extranjero (CERA). Estar empadronado no basta: hace falta la nacionalidad. La Oficina del Censo Electoral les manda la documentación a su nombre.</li><li><b>Cómo vota.</b> En la urna de su consulado o por correo al consulado. El sobre lleva la papeleta, el certificado de inscripción firmado y una copia del DNI o del pasaporte.</li><li><b>El consulado lo registra.</b> Pone su sello, la fecha de llegada y un número correlativo. Los sobres que llegan tarde se marcan como fuera de plazo y no cuentan. Los votos no se cuentan en el consulado.</li><li><b>Viaja a España</b> por valija diplomática hasta la Junta Electoral de su provincia, no a una mesa normal.</li><li><b>Se cuenta en público,</b> cinco días después de las elecciones, sobre a sobre. La Junta la forman tres jueces elegidos por sorteo y dos juristas, y los partidos pueden mandar a sus representantes para vigilar.</li><li><b>Todo queda en un acta</b> que puede firmar cada partido. Si alguien ve algo raro, lo apunta y reclama. En A Coruña, la Junta dijo que ninguna de las quejas de Vox constaba en el acta.</li></ol><p class="vfoot"><b>Para amañarlo haría falta</b> falsificar miles de sobres con sello consular, número de registro, certificado y documento de identidad; colarlos sin que los detecten los jueces ni los representantes de todos los partidos, PP y Vox incluidos; y que nadie lo apuntara en el acta. <b>Y para qué:</b> en Melilla, el voto exterior sumó 94 votos a una ventaja que la noche electoral ya era de 4.682 (al final, 4.781).</p></details><br><br><b>Sobre la Ley de Nietos:</b> el Tribunal Supremo suspendió de forma cautelar el voto de unos 163.000 nacionalizados por esa vía mientras decide el fondo del asunto (salvo unos 900 que acreditaron el exilio). Sus hijos mayores de edad, nacionalizados como descendientes, sí pudieron votar.<br><br><b>Lo que sigue abierto:</b> PP y Vox han llevado sus recursos a la Junta Electoral Central y han anunciado que, si los rechaza, irán juntos a los tribunales. También quieren una comisión en el Congreso sobre las garantías del voto exterior. Reclamar es legal y forma parte del sistema; lo que no se sostiene es dar por hecho que hubo fraude sin pruebas.',
    vlbl: 'Datos de',
    src: ['Electomanía', 'https://electomania.es/psoe-gana-voto-exterior-42-de-50-circunscripciones-29n/'],
    more: [
      [
        'Vozpópuli (el PSOE gana el escaño de A Coruña y llega a 117)',
        'https://www.vozpopuli.com/espana/galicia/el-voto-cera-da-un-vuelco-al-29n-en-a-coruna-el-psoe-arrebata-al-bng-su-tercer-diputado-y-alcanza-117-escanos.html',
      ],
      ['elDiario.es (voto exterior en A Coruña)', 'https://www.eldiario.es/1_d1542c'],
      [
        'Ministerio de Inclusión (voto exterior de 2023)',
        'https://www.inclusion.gob.es/web/cartaespana/w/el-voto-cera-altera-en-un-escano-el-recuento-electoral-de-las-elecciones-generales',
      ],
      [
        'El Demócrata (Junta de A Coruña)',
        'https://www.democrata.es/politica/la-junta-electoral-tumba-el-recurso-de-vox-contra-el-voto-cera-en-a-coruna-y-avala-que-respeto-a-rajatabla-el-sistema/',
      ],
      [
        'Público (Junta de Melilla)',
        'https://publico.es/politica/partidos/junta-electoral-melilla-tumba-quejas-pp-vox-supuestas-anomalias-29n.html',
      ],
      [
        'Euronews (suspensión del voto por la Ley de Nietos)',
        'https://es.euronews.com/2026/09/09/ley-de-nietos-que-es-por-que-tribunal-supremo-suspendido-voto-miles-nuevos-espanoles',
      ],
      [
        'Vozpópuli (los hijos sí pueden votar)',
        'https://www.vozpopuli.com/espana/el-supremo-permitira-el-voto-a-los-hijos-de-los-nacionalizados-por-la-ley-de-nietos.html',
      ],
      [
        'Euronews (recursos de PP y Vox ante la JEC)',
        'https://es.euronews.com/2026/12/08/pp-y-vox-presentan-ante-la-junta-electoral-sendos-recursos-para-impugnar-las-elecciones-en',
      ],
      [
        'Maldita: cómo se cuenta el voto exterior',
        'https://maldita.es/malditateexplica/20261120/voto-por-correo-cuando-y-donde-se-cuenta/',
      ],
      [
        'Instrucción de la Junta Electoral Central (BOE)',
        'https://www.boe.es/buscar/act.php?id=BOE-A-2023-8463',
      ],
      [
        'OKDiario (argumentos de Vox)',
        'https://okdiario.com/espana/vox-recurre-recuento-del-voto-exterior-bloquea-que-nuevos-diputados-puedan-acreditarse-congreso-21365110',
      ],
      [
        'Diari Més',
        'https://www.diarimes.com/es/actualidad/espana/261205/psoe-pren-diputat-bng-despres-recompte-vot-exterior_245931.html',
      ],
      [
        'Vozpópuli (desglose CERA y escrutinio general en Melilla)',
        'https://www.vozpopuli.com/espana/politica/pp-y-vox-activan-un-frente-comun-para-impugnar-el-29-n-en-melilla-ante-la-junta-electoral-central-y-el-supremo.html',
      ],
      [
        'Demócrata, citando a El País (4.682 + 94)',
        'https://www.democrata.es/elecciones-generales-espana/melilla-junta-electoral-pp-vox-29n/',
      ],
      [
        'Diari de Tarragona',
        'https://www.diaridetarragona.com/espana/277693/pp-vox-iran-forma-coordinada-justicia-jec-anula-resultados-melilla.html',
      ],
      [
        'Vozpópuli (comisión de investigación sobre el censo)',
        'https://www.vozpopuli.com/espana/politica/pp-y-vox-impulsan-una-comision-de-investigacion-sobre-el-censo-y-piden-impugnar-el-resultado-melilla.html',
      ],
      [
        'Zaragoza La (calendario: 4 de diciembre, escrutinio general)',
        'https://zaragozala.com/informacion/que-pasa-despues-elecciones-29n-investidura/',
      ],
    ],
  },
  {
    id: 'bulo-melilla-ia',
    when: 'dic 2026',
    tag: 'Contra el PSOE',
    said: 'Vídeo de un joven marroquí que cuenta que le pagaron 50 euros por meterle en el censo de Melilla y llevarle en furgoneta a votar al PSOE el 29N.',
    v: 'Falso',
    real: 'Según Newtral (9 de diciembre), el vídeo está hecho con inteligencia artificial. Aunque no lo fuera, no probaría nada: un extranjero no puede votar en unas generales, porque hace falta la nacionalidad española y estar empadronado no basta.<br><br><b>El contexto real:</b> en Melilla el PSOE ganó el único escaño con el 50% de los votos. La noche electoral sacaba 4.682 votos al PP, y el voto del extranjero amplió la diferencia hasta 4.781. PP y Vox presentaron reclamaciones por supuestas «anomalías», y Vox pidió anular la votación en al menos cinco mesas de los colegios León Solá y Juan Caro. La Junta Electoral de Zona las rechazó porque los indicios eran «muy genéricos» y porque, aunque se anularan esas mesas, el escaño no cambiaría. PP y Vox han recurrido a la Junta Electoral Central. Reclamar es un derecho y está siguiendo su camino; lo que es falso es el vídeo que circula como «prueba».',
    src: ['Newtral', 'https://www.newtral.es/marroqui-voto-psoe-melilla-ia/20261209/'],
    more: [
      [
        'Maldita (para votar hace falta la nacionalidad)',
        'https://maldita.es/prebunking/20261119/migrantes-elecciones-voto-pucherazo/',
      ],
      [
        'Público (la Junta Electoral rechaza las quejas)',
        'https://publico.es/politica/partidos/junta-electoral-melilla-tumba-quejas-pp-vox-supuestas-anomalias-29n.html',
      ],
      [
        'El Faro de Melilla',
        'https://elfarodemelilla.es/la-junta-electoral-de-zona-rechaza-las-reclamaciones-de-pp-y-vox-sobre-anomalias-durante-el-29n/',
      ],
      [
        'El Demócrata (las cinco mesas)',
        'https://www.democrata.es/elecciones-generales-espana/melilla-junta-electoral-pp-vox-29n/',
      ],
      [
        'Infobae (recursos)',
        'https://www.infobae.com/espana/2026/12/08/pp-y-vox-presentan-sus-recursos-a-la-junta-electoral-para-impugnar-el-29n-en-melilla/',
      ],
      [
        'Vozpópuli (la Junta rechaza las quejas)',
        'https://www.vozpopuli.com/espana/politica/la-junta-electoral-de-melilla-rechaza-las-quejas-de-pp-y-vox-por-supuestas-anomalias-en-las-votaciones-del-29n.html',
      ],
      [
        'Euronews (recursos ante la JEC)',
        'https://es.euronews.com/2026/12/08/pp-y-vox-presentan-ante-la-junta-electoral-sendos-recursos-para-impugnar-las-elecciones-en',
      ],
      [
        'Diari de Tarragona',
        'https://www.diaridetarragona.com/espana/277693/pp-vox-iran-forma-coordinada-justicia-jec-anula-resultados-melilla.html',
      ],
    ],
  },
  {
    id: 'bulo-redadas-29n',
    when: 'dic 2026',
    tag: 'Sobre migración',
    said: '«Tras las elecciones ya han empezado las redadas y las deportaciones masivas» (vídeos de Ceuta, de Madrid, de una «caza de migrantes»).',
    v: 'Falso',
    real: 'Los vídeos revisados por los verificadores son <b>anteriores a las elecciones o de otro sitio</b>: traslados en Ceuta en septiembre, vendedores ambulantes huyendo de la policía en octubre… Sí hubo operaciones policiales en Ceuta el 1 y el 2 de diciembre para revisar solicitudes de asilo, pero las ordenó el Gobierno en funciones, como en cualquier otro momento: el nuevo Gobierno todavía no existe. Los vídeos los comparten tanto quienes lo celebran como quienes quieren meter miedo. Lo que sí se ha propuesto, y lo que se puede y no se puede hacer, lo tienes en <a href="#chg-ice">Tras el 29N</a>.',
    src: [
      'Maldita',
      'https://maldita.es/investigaciones/20261204/videos-descontextualizados-inmigrantes-elecciones/',
    ],
    more: [
      [
        'Maldita (vídeo de Ceuta, septiembre)',
        'https://maldita.es/desinfo/20261203/video-de-la-deportacion-de-mas-de-150-marroquies-de-ceuta-a-marruecos-tras-las-elecciones/',
      ],
      [
        'Maldita (operación de Los Rosales del 1 de diciembre)',
        'https://maldita.es/desinfo/20261202/este-video-muestra-a-migrantes-siendo-desalojados-de-los-centros-temporales-de-acogida-tras-las-elecciones-generales-del-29n/',
      ],
      [
        'Maldita («63 argelinos»)',
        'https://maldita.es/desinfo/20261209/la-policia-nacional-de-madrid-interviene-a-63-inmigrantes-irregulares-argelinos-que-seran-deportados/',
      ],
      ['Newtral («caza de migrantes»)', 'https://www.newtral.es/bulo-caza-migrantes-vox/20261204/'],
    ],
  },
  {
    id: 'bulo-feijoo-millon',
    when: 'nov 2026',
    tag: 'Contra Feijóo (PP)',
    said: '«Feijóo dice ahora que nunca prometió construir un millón de viviendas: "Yo no he dicho que vaya a hacer un millón de viviendas"».',
    v: 'Engañoso',
    real: '<b>La frase está recortada.</b> Sale de una entrevista en Politico del 16 de noviembre de 2026. Le preguntaron cuánto debía intervenir el Estado en la vivienda y respondió: «Yo no he dicho que vaya a hacer un millón de viviendas <b>públicas</b>, he dicho que España necesita un millón de viviendas». La primera versión publicada se comió la palabra «públicas». Politico la corrigió antes de las elecciones, laSexta lo comprobó con el audio y la frase completa la recogen también Maldita, elDiario.es y Newtral. Varios medios y políticos usaron al principio la versión sin corregir.<br><br><b>La promesa existe y está por escrito.</b> El punto 144 del programa del PP se titula «Construiremos un millón de viviendas», unas 250.000 al año, y Feijóo lo repitió en muchos actos («vamos a hacer un millón de viviendas»).<br><br><b>Pero no son un millón de pisos públicos.</b> En la misma entrevista explicó que su plan es aprobar leyes para que se vuelvan a construir 250.000 viviendas al año: más suelo, licencias más rápidas y colaboración público-privada. Quien construiría la mayoría serían empresas privadas. En enero ya lo había dicho así: «iniciar la construcción» de un millón en la legislatura.<br><br><b>Lo que sigue en debate</b> (y aquí no hay un dato que lo cierre): hay quien ve un cambio de tono entre el «vamos a hacer» de los mítines y el «España necesita» de la entrevista. También es dudoso que el objetivo sea realista: en 2025 se terminaron unas 92.000 viviendas según el Banco de España, así que habría que construir casi tres veces más rápido.<br><br><b>Ojo con las fechas:</b> tras el 29N el vídeo de laSexta volvió a circular como si fuera nuevo, pero es del 16 de noviembre, antes de las elecciones.',
    src: ['Newtral', 'https://www.newtral.es/feijoo-millon-viviendas-factcheck/20261127/'],
    more: [
      ['Newtral (30 nov)', 'https://www.newtral.es/feijoo-millon-viviendas-politico/20261130/'],
      [
        'elDiario.es',
        'https://www.eldiario.es/politica/feijoo-afirma-dijo-iba-construir-millon-casas-repetirlo-campana-e-incluirlo-programa_1_13668386.html',
      ],
      ['Maldita', 'https://maldita.es/control-del-poder/20261118/feijoo-construir-un-millon-viviendas/'],
      [
        'El Periódico de Aquí',
        'https://www.elperiodicodeaqui.com/politica/que-hay-cierto-sobre-promesa-feijoo-construir-millon-viviendas_100124401_102.html',
      ],
      [
        'Rue20 (audio de laSexta y Banco de España)',
        'https://es.rue20.com/2026/11/30/feijoo-ante-el-desafio-de-cumplir-su-promesa-del-millon-de-viviendas/',
      ],
      [
        'La Séptima (elDiario.es)',
        'https://www.eldiario.es/vertele/noticias/la-septima-cuenta-veces-feijoo-construir-un-millon-viviendas-saciedad_1_13672168.html',
      ],
      [
        'elEconomista: el plan de vivienda del PP',
        'https://www.eleconomista.es/vivienda-inmobiliario/noticias/14032169/11/26/estas-son-las-14-promesas-en-vivienda-que-feijoo-debera-cumplir-tras-ganar-las-elecciones-mas-suelo-menos-impuestos-y-el-fin-de-los-topes-al-alquiler.html',
      ],
      [
        'Maldita (las declaraciones de Feijóo)',
        'https://maldita.es/desinfo/20261201/alberto-nunez-feijoo-nego-en-declaraciones-a-politico-que-haya-prometido-construir-un-millon-de-viviendas-cuando-en-el-programa-electoral-del-pp-incluye-esta-medida/',
      ],
      ['elDiario.es (medida 144)', 'https://www.eldiario.es/1_d09022'],
      [
        "Diari de Tarragona ('iniciar la construcción de un millón')",
        'https://www.diaridetarragona.com/espana/249413/feijoo-propone-vincular-financiacion-autonomica-impulso-politicas-vivienda.html',
      ],
      [
        'elDiario.es (Banco de España: 92.000 viviendas)',
        'https://www.eldiario.es/economia/banco-espana-eleva-750-000-viviendas-faltan-anticipa-deficit-agravara-proximos-anos_1_13313634.html',
      ],
      [
        'Euronews (Informe Anual del Banco de España)',
        'https://es.euronews.com/2026/06/18/el-banco-de-espana-senala-un-deficit-de-750000',
      ],
    ],
  },
  {
    id: 'bulo-cobran-ingreso-minimo-vital',
    when: 'abr 2024',
    tag: 'Contra inmigrantes',
    said: '«De los 753.701 que cobran el Ingreso Mínimo Vital, 608.861 no son españoles».',
    v: 'Bulo',
    real: 'La cifra no sale de ningún dato oficial. Antes de aprobar la ayuda, el Gobierno calculó que en torno al 18% de quienes la cobrarían serían extranjeros.',
    src: ['Maldita', 'https://maldita.es/malditobulo/20240428/ingreso-minimo-vital-extranjeros/'],
    more: [
      [
        'Maldita (los irregulares no cobran el IMV)',
        'https://maldita.es/malditobulo/20250930/inmigrantes-ilegales-ingreso-minimo-vital/',
      ],
    ],
  },
  {
    id: 'bulo-inmigrantes-cobran-ayudas-mientras',
    when: 'may 2026',
    tag: 'Contra inmigrantes',
    said: '«Los inmigrantes cobran ayudas de 1.300 € mientras los españoles cobran 800 € de pensión».',
    v: 'Engañoso',
    real: 'Ninguna ayuda es exclusiva para extranjeros: las mismas reglas valen para todos. Cantidades de ese tamaño solo las alcanzan familias con hijos (el Ingreso Mínimo Vital de dos adultos y dos menores ronda los 1.390 € al mes), sean españolas o extranjeras. Una persona sola nunca cobra 1.300 € de IMV.',
    src: [
      'Maldita',
      'https://maldita.es/desinfo/20260528/a-los-inmigrantes-le-dan-1300-mas-250-por-hijo-ademas-de-comida-y-estudios-gratis-mientras-a-los-mayores-solo-le-dan-800-al-mes-despues-de-haber-cotizado-toda-su-vida/',
    ],
    more: [
      [
        'Maldita (las ayudas no llegan a 1.300 € para una persona sola)',
        'https://maldita.es/malditobulo/20240801/video-inmigrante-okupa-paguitas/',
      ],
    ],
  },
  {
    id: 'bulo-detenido-pedro-sanchez',
    when: 'may 2026',
    tag: 'Contra Sánchez (PSOE)',
    said: '«La UCO ha detenido a Pedro Sánchez».',
    v: 'Falso',
    real: 'Un canal lo repite desde hace un año sin ninguna prueba; Sánchez mantiene su agenda pública.',
    src: ['Maldita', 'https://maldita.es/tag/pedro-sanchez-perez-castejon/area/desinfo/5'],
    more: [
      ['Maldita (artículo concreto)', 'https://maldita.es/desinfo/20260506/la-uco-detiene-a-pedro-sanchez/'],
      [
        'Maldita (recopilación de bulos sobre Sánchez)',
        'https://maldita.es/desinfo/20261201/bulos-desinformaciones-contexto-pedro-sanchez/',
      ],
    ],
  },
  {
    id: 'bulo-llegan-patera-nada-llegar',
    when: 'oct 2025',
    tag: 'Contra inmigrantes',
    said: '«Llegan en patera y nada más llegar les dan papeles y ayudas, siendo ilegales, y eso nos lo quitan a los españoles».',
    v: 'Falso',
    real: 'Son tres cosas distintas. <b>Papeles:</b> llegar en patera no da permiso de residencia. A quien llega así se le abre un expediente de devolución; si pide asilo, espera a que se estudie su caso, y si no se le puede devolver, se queda sin papeles, sin poder trabajar legalmente. <b>La regularización de 2026, que es verdad que existió,</b> solo fue para quien ya vivía en España antes del 1 de enero de 2026, sin antecedentes penales, y el plazo acabó el 30 de junio: quien llega hoy no puede pedirla. <b>Ayudas:</b> todas las prestaciones del Estado exigen residencia legal, así que una persona sin papeles no puede cobrarlas. La acogida humanitaria de los primeros días es cama, comida y atención básica, no una paga. Como mucho, las ONG que la gestionan pueden dar una pequeña ayuda de unos 50 € al mes para gastos que no estén cubiertos; los bulos de «1.000 € al mes» son falsos. <b>«Nos lo quitan»:</b> las ayudas se dan por ingresos y situación familiar con las mismas reglas para todos, y quien se regulariza pasa a trabajar con contrato y a pagar impuestos y Seguridad Social.',
    src: ['Maldita', 'https://maldita.es/malditobulo/20251002/inmigrantes-ilegales-ayudas-1000-euros/'],
    more: [
      [
        'Maldita (las ayudas exigen residencia legal)',
        'https://maldita.es/malditobulo/20240608/inmigrantes-ilegales-ayudas-1000-euros/',
      ],
    ],
  },
  {
    id: 'bulo-anuncio-herencia-universal-para',
    when: 'jul 2023',
    tag: 'Contra Yolanda Díaz (Sumar)',
    said: 'Que anunció que su «herencia universal» para jóvenes sería para «inmigrantes ilegales y menas».',
    v: 'Falso',
    real: 'Nunca hizo ese anuncio, según confirmó su equipo y no aparece en ninguna intervención.',
    src: ['Newtral', 'https://www.newtral.es/herencia-universal-inmigrantes-menas/20230712/'],
    more: [
      [
        'Maldita',
        'https://maldita.es/malditobulo/20230713/herencia-universal-sumar-no-es-solo-para-migrantes/',
      ],
    ],
  },
  {
    id: 'bulo-feijoo-luzon',
    when: 'may 2026',
    tag: 'Contra Feijóo (PP)',
    said: '«Destapan una reunión de Feijóo con el fiscal Luzón para preparar la imputación de Zapatero».',
    v: 'Sin pruebas',
    real: '<b>No hay rastro de esa reunión.</b> Los mensajes no dicen cuándo ni dónde se habría hecho y la atribuyen a unas declaraciones de la periodista Àngels Barceló de 2023, en las que no habla de Zapatero ni del caso Plus Ultra. Algunos enlazan a una web que tampoco da pruebas y habla de una «supuesta reunión» y de «según las informaciones difundidas». <b>Además, los fiscales no imputan:</b> quien decide investigar a alguien es el juez. <b>Ojo con mezclarlo:</b> en abril de 2023 sí hubo una cena de Feijóo con la Asociación de Fiscales que fue polémica, pero es otro hecho y no tiene relación con Zapatero ni con el fiscal Luzón. Que no haya pruebas de la reunión no dice nada, ni a favor ni en contra, sobre el caso de Zapatero: eso lo decidirán los tribunales.',
    src: [
      'Maldita',
      'https://maldita.es/desinfo/20260526/destapan-una-reunion-de-feijoo-con-el-fiscal-luzon-para-preparar-la-imputacion-a-zapatero/',
    ],
    more: [
      [
        'elDiario.es (cena del 18 de abril de 2023)',
        'https://www.eldiario.es/politica/gobierno-exige-explicaciones-feijoo-reunion-clandestina-fiscales-explique-les-contado_1_10167907.html',
      ],
      [
        '3Cat (cena del 18 de abril)',
        'https://www.3cat.cat/3catinfo/el-govern-espanyol-acusa-feijoo-de-maniobrar-en-la-foscor-amb-fiscals-conservadors/noticia/3226777/',
      ],
    ],
  },
  {
    when: 'mar 2026',
    id: 'bulo-halal',
    tag: 'Contra inmigrantes',
    said: '«Los colegios obligan a los niños a comer carne halal y han quitado el cerdo para no ofender a los musulmanes».',
    v: 'Casi siempre falso',
    real: '<b>Es un bulo que vuelve cada curso:</b> Maldita lo ha desmentido en Terrassa, Hervás, Llodio, Almogía, Almería y otros sitios; en todos, los colegios seguían sirviendo cerdo y nadie lo había pedido. En marzo de 2026 circuló que un colegio de Valencia solo daba menú halal, pero su menú incluía cerdo: el halal era una opción más. <b>Lo que sí es verdad:</b> desde abril de 2026 todos los colegios deben <b>ofrecer</b> un menú adaptado (halal, vegetariano…) a quien lo pida, sin coste extra, igual que el menú para celíacos. <b>La excepción real:</b> 12 colegios públicos de Ceuta y Melilla tienen contratos de comedor con carne halal y sin cerdo; según el Ministerio, al menos el 76% de quienes comen allí son musulmanes (el 100% en tres colegios de Ceuta). El Ministerio dice que quien quiera otra carne puede pedirla, pero no aclaró si incluye cerdo.',
    src: ['Maldita', 'https://maldita.es/malditateexplica/20251015/colegios-ceuta-melilla-menu-halal/'],
    more: [
      ['BOE (Real Decreto 315/2025)', 'https://www.boe.es/eli/es/rd/2025/04/15/315'],
      ["Consumer Eroski ('no podrá suponer un incremento del coste')", 'https://www.consumer.es/?p=607701'],
    ],
  },
  {
    id: 'bulo-videos-inmigrantes-diciendo-quien',
    when: 'feb 2026',
    tag: 'Bulos con IA',
    said: 'Vídeos de inmigrantes diciendo a quién van a votar o llamando a venir a España por la regularización.',
    v: 'Falso',
    real: 'Están generados con inteligencia artificial. Además, los regularizados no podrán votar en las elecciones generales.',
    src: ['Maldita Migración', 'https://maldita.es/migracion/2'],
    more: [
      [
        'Maldita Tecnología (vídeos con IA sobre regularización y voto)',
        'https://maldita.es/malditatecnologia/20260209/bulos-inmigracion-espana-ia/',
      ],
      [
        'Maldita (vídeo de joven extranjera, IA)',
        'https://maldita.es/malditobulo/20260129/una-joven-extranjera-dice-que-si-gana-vox-las-elecciones-se-vuelve-a-su-pais-porque-no-trabaja-y-se-acabaran-las-ayudas/',
      ],
    ],
  },
];
