const MAYORIAS = [
  {
    h: 'Ley normal',
    n: 'Más síes que noes',
    need: 0,
    ex: 'Ley de Memoria Democrática, Ley de Vivienda, Código Civil (nacionalidad). Basta con ganar la votación.',
    vd: ['si', 'Pueden aprobarlo solos'],
  },
  {
    h: 'Ley orgánica',
    n: '176 votos',
    need: 176,
    ex: 'Ley de Amnistía, Ley de Extranjería. Son las que tocan derechos fundamentales; necesitan mayoría absoluta.',
    vd: ['si', 'Pueden: tienen 186'],
  },
  {
    h: 'Reformar la Constitución',
    n: '210 votos o más',
    need: 210,
    ex: 'Por ejemplo, para cambiar quién puede ser privado de la nacionalidad. Hacen falta tres quintos (210) y, en los casos más importantes, dos tercios (234) y un referéndum.',
    vd: ['no', 'No llegan solos'],
  },
];

const MEDIDAS_29N = [
  {
    id: 'chg-memoria',
    who: 'PP y Vox (los dos lo llevaban en el programa)',
    t: 'Derogar la Ley de Memoria Democrática',
    vd: ['si', 'Sí pueden'],
    sum: 'Quieren cambiarla por una «ley de concordia». Es una ley normal: les basta con ganar la votación.',
    que: 'El PP lo llevaba en su programa para el 29N y Vox también. Tras las elecciones, varios medios recogieron que la portavoz del PP en el Congreso, Ester Muñoz, lo reafirmó en la COPE el 10 de diciembre. La ley actual (Ley 20/2022) hace que el Estado se encargue de buscar a los desaparecidos de la Guerra Civil y la dictadura, crea un banco de ADN para identificarlos, ordena retirar símbolos franquistas, anula las condenas de los tribunales franquistas y convierte el Valle de Cuelgamuros (antes Valle de los Caídos) en un lugar de memoria. El PP promete mantener las exhumaciones «con carácter humanitario».',
    cambia: [
      'Las exhumaciones dejarían de ser una obligación del Estado. Podrían seguir si la nueva ley lo recoge, pero dependerían de lo que se apruebe y del dinero que se le ponga.',
      'Quedarían en el aire el banco estatal de ADN, el catálogo de símbolos franquistas y el proceso para extinguir la Fundación Franco.',
      'Cuelgamuros: el proyecto para convertirlo en lugar de memoria está elegido, pero las obras no se han adjudicado, así que dependen del nuevo Gobierno.',
      'La Ley de Nietos va dentro de esta ley (más abajo te lo contamos).',
    ],
    no: ['Lo ya hecho no se deshace: los cuerpos ya recuperados y las nacionalidades ya concedidas.'],
    favor:
      'El PP dice que la ley divide, que se aprobó con el apoyo de EH Bildu y que hace falta una norma de «reconciliación» que cuente toda la historia.',
    contra:
      'Las familias que buscan a sus desaparecidos y las asociaciones de memoria temen que se frenen las exhumaciones y las identificaciones, y que vuelvan símbolos de la dictadura a calles y plazas.',
    dato: 'Según el Ministerio de Memoria Democrática, en junio de 2025 se habían identificado 18 víctimas sacadas de las criptas de Cuelgamuros, con el banco de ADN que crea esta ley.',
    src: [
      [
        'El Demócrata (programa del PP)',
        'https://www.democrata.es/elecciones-generales-espana/programa-electoral-pp-29n-propuestas/',
      ],
      [
        'El Debate (las medidas de PP y Vox)',
        'https://www.eldebate.com/espana/20261129/pp-vox-derogaran-primeras-medidas-llegar-moncloa_486482.html',
      ],
      [
        'elDiario.es',
        'https://www.eldiario.es/politica/ultima-hora-actualidad-politica-directo_6_13651057_1126443.html',
      ],
      [
        'ARA (qué se pierde)',
        'https://es.ara.cat/politica/elecciones-generales/pasado-arma-electoral-pierde-deroga-ley-memoria_1_5914072.html',
      ],
      [
        'Ministerio de Memoria Democrática (identificaciones)',
        'https://mptmd.gob.es/en/portal/memoria-democratica/notas-informativas/notas/2025/06/2025-06-16',
      ],
      [
        'Moncloa (leyes de concordia autonómicas)',
        'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/politica-territorial-memoria-democratica/paginas/2024/010424-recursos-derogacion-memoria-democratica.aspx',
      ],
    ],
  },
  {
    id: 'chg-ice',
    who: 'Lo que se dice en redes y en campaña',
    t: '¿Un «ICE» como en Estados Unidos?',
    vd: ['parte', 'No está propuesto como tal'],
    sum: 'Hoy no hay ningún plan presentado para crear una policía migratoria como el ICE. Lo que sí está sobre la mesa es endurecer las expulsiones, y eso tiene límites claros.',
    que: 'El ICE es la agencia de Estados Unidos que persigue y deporta a inmigrantes, conocida por sus redadas. Ya en febrero de 2026, Ada Colau (hoy líder del Frente Amplio) avisó de que un Gobierno con Vox podría traer detenciones de inmigrantes en la calle «al estilo del ICE». Vox ha llevado al Congreso proposiciones no de ley para «frenar la invasión inmigratoria», como llama a la inmigración irregular. Su programa habla de repatriar a quien esté sin papeles, militarizar las fronteras y de «remigración», y Vox la ha puesto entre sus condiciones para negociar. El PP, en cambio, ha dicho que no está de acuerdo «ni con regularizaciones masivas ni con deportaciones masivas». A día de hoy, ninguno de los dos ha dicho si crearía un cuerpo nuevo o si solo reforzaría a la Policía y la Guardia Civil.',
    cambia: [
      'Pueden reformar la Ley de Extranjería (es orgánica, 176 votos: los tienen) para facilitar expulsiones y dar más medios a la policía.',
      'Pueden poner más empeño en ejecutar las órdenes de expulsión que ya existen, que hoy muchas veces no se llegan a cumplir.',
    ],
    no: [
      'Expulsiones en masa sin más: cada expulsión necesita un expediente individual, la persona puede presentar alegaciones y recurrir ante un juez. Las expulsiones colectivas están prohibidas.',
      'Encerrar a alguien sin límite: en un Centro de Internamiento de Extranjeros (CIE) el máximo son 60 días, y lo decide un juez.',
      'Expulsar a españoles, también a los nacionalizados.',
    ],
    favor:
      'PP y Vox defienden que hay que «ordenar» la migración y que las órdenes de expulsión se cumplan, porque si no la ley no sirve de nada.',
    contra:
      'Abogados de extranjería y expertos descartan deportaciones masivas por la ley y por pura logística, y organizaciones sociales temen controles por la apariencia de la gente.',
    dato: 'Ojo con el documento de «remigración» que circula: lo publicó el Institute for Remigration, un grupo dirigido por el austriaco Martin Sellner, y propone hasta expulsar a españoles nacionalizados. Es un texto externo: no es el programa de Vox ni ningún acuerdo con el PP. Expulsar a españoles, además, es inconstitucional.',
    src: [
      [
        'Euronews (qué es la «remigración» de Vox)',
        'https://es.euronews.com/2026/12/02/enoch-powell-vox-remigracion-plan-expulsiones-masivas-que-marca-pacto-pp-elecciones-29n',
      ],
      [
        'Ara (el PP rechaza las deportaciones masivas)',
        'https://es.ara.cat/politica/propuesta-vox-deportacion-masiva-inmigrantes-presiona-pp_1_5436826.html',
      ],
      [
        'Ara (Colau y el ICE, febrero de 2026)',
        'https://es.ara.cat/politica/colau-avala-llamamiento-rufian-frente-comun-hay-superar-egos-rencillas-pasado_1_5648215.amp.html',
      ],
      [
        'Congreso, BOCG (proposición de Vox)',
        'https://www.congreso.es/public_oficiales/L15/CONG/BOCG/D/BOCG-15-D-441.PDF',
      ],
      [
        'El Orden Mundial (cómo funcionan las expulsiones)',
        'https://elordenmundial.com/devolucion-migrantes-espana/',
      ],
      [
        'La Voz de Lanzarote (abogada de extranjería)',
        'https://www.lavozdelanzarote.com/actualidad/mas-noticias/deportaciones-masivas-leyes-espanolas-no-avalan-expulsiones-solo-por-no-tener-papeles_247727_102.html',
      ],
      [
        'Confidencial Digital (entrevista a Carlos Malamud)',
        'https://confidencial.digital/entrevistas/descartan-deportaciones-masivas-en-espana-a-pesar-de-las-amenazas-de-vox/',
      ],
      [
        'elDiario.es (el documento de remigración)',
        'https://www.eldiario.es/desalambre/plan-remigracion-vox-quiere-aplicar-gobierno-contempla-deportacion-espanoles-nacionalizados_1_13714278.html',
      ],
      [
        'El Salto (el Institute for Remigration)',
        'https://www.elsaltodiario.com/fronteras/fantasma-remigracion-asoma-agenda-del-proximo-gobierno-mano-vox',
      ],
    ],
  },
  {
    id: 'chg-papeles',
    who: 'PP y Vox, con diferencias',
    t: 'Papeles: regularización y arraigo',
    vd: ['parte', 'Hacia adelante, sí'],
    sum: 'Pueden cerrar vías para conseguir papeles en el futuro. Los permisos ya concedidos no se pueden anular por un cambio de Gobierno.',
    que: 'La regularización extraordinaria de 2026 recibió 1.174.978 solicitudes entre el 16 de abril y el 30 de junio. El PP propone prohibir por ley las regularizaciones masivas, restringir el arraigo (la vía para conseguir papeles tras años viviendo aquí) y endurecer las renovaciones. Vox va más lejos: derogar la regularización, suprimir el arraigo y expulsar a quien esté sin papeles. Además, PP y Vox recurrieron la regularización ante el Tribunal Supremo, que todavía no ha dictado sentencia.',
    cambia: [
      'Las solicitudes que aún no estén resueltas podrían verse afectadas si cambian las normas.',
      'Arraigo y renovaciones: el reglamento se puede endurecer bastante rápido, sin pasar por el Congreso.',
    ],
    no: [
      'Quitar un permiso ya concedido solo porque cambie el Gobierno: las normas que restringen derechos no se aplican hacia atrás.',
    ],
    favor:
      'PP y Vox sostienen que las regularizaciones masivas producen un «efecto llamada» y que la residencia debe ganarse con trabajo y requisitos.',
    contra:
      'Quienes defienden la regularización recuerdan que estas personas ya viven y trabajan aquí, y que con papeles cotizan y tienen derechos en lugar de trabajar en negro.',
    dato: 'Si tu permiso es de la regularización de 2026: dura un año y no se renueva igual que otros. Al acabar hay que pedir el cambio a residencia y trabajo, así que conviene prepararlo con tiempo.',
    src: [
      [
        'El Constitucional',
        'https://www.elconstitucional.es/es/ecm/encuentra/que-pasara-con-regularizacion-inmigrantes-con-feijoo-solicitudes-pendientes-recurso-en-supremo_11526_102.html',
      ],
      [
        'AFP en El Nacional',
        'https://www.elnacional.com/2026/12/el-temor-a-perder-sus-derechos-inquieta-a-los-migrantes-en-espana/',
      ],
      [
        'Mundiario',
        'https://www.mundiario.com/politica/que-ocurrira-inmigrantes-que-esperan-papeles-cambia-gobierno/20261126135622455072.html',
      ],
      ['Immigration Spain', 'https://www.immigrationspain.es/elecciones-generales-2026-extranjeros/'],
      [
        'Abogada de extranjería (Machelín Díaz)',
        'https://machelindiaz.com/preguntas-extranjeros-nacionalizados-nuevo-gobierno-29n/',
      ],
    ],
  },
  {
    id: 'chg-nietos',
    who: 'Vox (y el PP quiere una ley de nacionalidad más dura)',
    t: 'Ley de Nietos: ¿te pueden quitar la nacionalidad?',
    vd: ['no', 'No a quien ya la tiene'],
    sum: 'Pueden cerrar esta vía y endurecer los trámites pendientes. A quien ya es español por esta ley no se la pueden quitar.',
    que: 'La «Ley de Nietos» es una parte de la Ley de Memoria Democrática: permitía pedir la nacionalidad a hijos y nietos de españoles exiliados. El plazo para pedirla terminó el 22 de octubre de 2025, pero cientos de miles de expedientes siguen sin resolver. Vox ha dicho que quiere derogar esta vía y revisar las nacionalidades concedidas; ya en febrero de 2026 propuso auditar todas las concedidas desde 2018. El PP propone una nueva ley de nacionalidad con más requisitos.',
    cambia: [
      'Los expedientes todavía pendientes: un nuevo Gobierno podría endurecer los criterios o anular la instrucción que los facilita.',
    ],
    no: [
      'Quitar la nacionalidad a quien ya la tiene: esta vía da nacionalidad «de origen», y el artículo 11.2 de la Constitución dice que a ningún español de origen se le puede privar de ella. Para cambiar eso haría falta reformar la Constitución, y no tienen los votos.',
    ],
    favor:
      'Vox sostiene que el Gobierno anterior amplió la ley más allá de lo que decía y que se ha usado de forma fraudulenta.',
    contra:
      'Abogados y constitucionalistas recuerdan que la nacionalidad de origen está protegida por la Constitución y que las normas que quitan derechos no son retroactivas.',
    src: [
      [
        'Catalunya Press (qué dice la ley)',
        'https://www.catalunyapress.es/articulo/politica-nacional/2026-11-30/6115405-pueden-pp-vox-retirar-nacionalidad-concedida-ley-nietos-dice-ley',
      ],
      [
        'Euronews (Vox y la auditoría de nacionalidades)',
        'https://es.euronews.com/2026/12/02/enoch-powell-vox-remigracion-plan-expulsiones-masivas-que-marca-pacto-pp-elecciones-29n',
      ],
      [
        'Euronews (la suspensión del Supremo)',
        'https://es.euronews.com/2026/09/09/ley-de-nietos-que-es-por-que-tribunal-supremo-suspendido-voto-miles-nuevos-espanoles',
      ],
      [
        'The Objective (Vox denuncia la ley ante Bruselas)',
        'https://theobjective.com/espana/tribunales/2026-07-02/vox-denuncia-ley-de-nietos-ue/',
      ],
      [
        'Dudas Legislativas (qué nacionalidad da)',
        'https://dudaslegislativas.com/extranjeria/ley-de-nietos/',
      ],
    ],
  },
  {
    id: 'chg-vivienda',
    who: 'PP y Vox (coinciden)',
    t: 'Derogar la Ley de Vivienda y los topes al alquiler',
    vd: ['si', 'Sí pueden'],
    sum: 'Es una ley normal: con mayoría simple pueden quitar las zonas tensionadas y los límites al precio del alquiler.',
    que: 'Los dos partidos quieren derogar la Ley de Vivienda de 2023, quitar las zonas tensionadas y el índice de precios, y apostar por construir más, liberar suelo y bajar impuestos. El PP lo pone entre sus primeras medidas, junto al IVA del 4% en la primera vivienda para menores de 40 años. Donde no se ponen de acuerdo es en la «prioridad nacional» para la vivienda protegida, que pide Vox.',
    cambia: [
      'En las zonas tensionadas, los contratos nuevos ya no tendrían tope de precio.',
      'Se acabarían las prórrogas extraordinarias que hoy protegen al inquilino en esas zonas.',
    ],
    no: ['Cambiar tu contrato actual a mitad: lo firmado mantiene sus condiciones hasta que termine.'],
    favor:
      'PP y Vox defienden que los topes han hecho que muchos propietarios saquen sus pisos del alquiler, y que solo construyendo más bajarán los precios.',
    contra:
      'Los inquilinos y sus organizaciones temen que suban mucho los contratos nuevos en las ciudades más caras.',
    more: 'Si quieres entender por qué sube el alquiler, lo tienes explicado en [Entender: Alquiler](#t-alquiler).',
    src: [
      ['Newtral (la propuesta de vivienda del PP)', 'https://www.newtral.es/pp-propuesta-congreso/20260421/'],
      [
        'Ara (Cataluña y los topes al alquiler)',
        'https://es.ara.cat/politica/elecciones-generales/cataluna-no-podra-limitar-precios-alquiler-gana-pp_1_5906901.html',
      ],
      [
        'Noticias de Álava (PP y Vox coinciden)',
        'https://www.noticiasdealava.eus/politica/2026/12/07/giro-rumbo-mercado-vivienda-11833377.html',
      ],
      [
        'Diari de Tarragona (qué contratos afecta)',
        'https://www.diaridetarragona.com/vivienda/277540/topes-alquiler-podria-acelerar-encarecimiento-nuevos-contratos-catalunya.html',
      ],
      [
        'Noticias de Navarra',
        'https://www.noticiasdenavarra.com/politica/2026/12/01/pp-vox-perfilan-giro-economico-11816056.html',
      ],
    ],
  },
  {
    id: 'chg-amnistia',
    who: 'PP y Vox',
    t: 'Derogar la Ley de Amnistía',
    vd: ['parte', 'Sí, pero no hacia atrás'],
    sum: 'Pueden derogarla, pero no vuelve a abrir los casos ya amnistiados. El propio PP lo reconoce.',
    que: 'La amnistía de 2024 cubría hechos del proceso independentista catalán entre noviembre de 2011 y noviembre de 2023. Es una ley orgánica, así que hacen falta 176 votos para derogarla, y los tienen.',
    cambia: ['Desaparece la ley, pero sus efectos ya se han producido.'],
    no: [
      'Volver a juzgar a quien ya fue amnistiado, incluido Carles Puigdemont: la Constitución prohíbe aplicar hacia atrás las normas que castigan (artículo 9.3).',
    ],
    favor:
      'El PP defiende derogarla por motivos éticos y de «reparación institucional», aunque admite que no tendrá efectos prácticos sobre los casos ya resueltos.',
    contra:
      'Sus defensores dicen que sirvió para rebajar la tensión en Cataluña, y varios juristas lo ven como un gesto simbólico.',
    src: [
      [
        'El Constitucional',
        'https://www.elconstitucional.es/es/ecm/encuentra/puede-feijoo-derogar-ley-amnistia-pasaria-con-puigdemont-ya-amnistiados_11100_102.html',
      ],
      [
        'El Diario de Madrid',
        'https://www.eldiariodemadrid.es/politica/pp-derogar-ley-amnistia-memoria-democratica-gobierno-vox/20261210121802149223.html',
      ],
      ['ARA', 'https://es.ara.cat/politica/vox-no-podra-echar-amnistia-gobierne_1_5814765.html'],
    ],
  },
  {
    id: 'chg-prioridad',
    who: 'Vox (el PP la plantea por arraigo, no por nacionalidad)',
    t: '«Prioridad nacional» en ayudas y vivienda',
    vd: ['parte', 'Solo en parte'],
    sum: 'Pueden exigir años de residencia para algunas ayudas, pero no excluir a un extranjero solo por serlo si es residente de larga duración.',
    que: 'Vox quiere que los españoles tengan preferencia en vivienda pública, ayudas al alquiler y prestaciones, y ha planteado sacar a los extranjeros del Ingreso Mínimo Vital. El PP habla de dar prioridad según el tiempo que llevas viviendo aquí (arraigo), no según tu pasaporte. Es uno de los puntos donde todavía no se han puesto de acuerdo.',
    cambia: [
      'Pueden poner requisitos de años de residencia para algunas ayudas: el Tribunal de Justicia de la UE aceptó en 2026 que Italia exigiera el permiso de larga duración para un subsidio.',
    ],
    no: [
      'Tratar peor a un extranjero con residencia de larga duración (cinco años legales seguidos) solo por ser extranjero: la ley europea obliga a la igualdad de trato, y la Comisión Europea ya ha avisado de que la «prioridad nacional» en ayudas choca con esa norma.',
    ],
    favor:
      'Vox defiende que quien acaba de llegar no debería pasar por delante de quien lleva toda la vida cotizando aquí.',
    contra:
      'Sus críticos señalan que discrimina por origen y recuerdan que la gran mayoría de quienes cobran el Ingreso Mínimo Vital son españoles: los extranjeros eran en torno al 16% en 2023.',
    more: 'Lo explicamos con más detalle en [Entender: Prioridad nacional](#t-prioridad).',
    src: [
      ['TJUE, marzo 2026', 'https://curia.europa.eu/site/upload/docs/application/pdf/2026-03/cp260027es.pdf'],
      ['elDiario.es (Comisión Europea)', 'https://www.eldiario.es/1_cf3bc5'],
      [
        'El Debate',
        'https://www.eldebate.com/espana/20260718/prioridad-nacional-necesita-cambiar-ley-marco-ue_440198_amp.html',
      ],
      [
        'Noticias de Navarra',
        'https://www.noticiasdenavarra.com/politica/2026/12/01/pp-vox-perfilan-giro-economico-11816056.html',
      ],
      [
        'Maldita (extranjeros en el IMV)',
        'https://maldita.es/malditobulo/20240428/ingreso-minimo-vital-extranjeros/',
      ],
      [
        'Euronews (prioridad nacional y su encaje legal)',
        'https://es.euronews.com/2026/05/18/espanoles-primero-en-que-consiste-la-prioridad-nacional-de-vox-y-hasta-que-punto-es-legal',
      ],
    ],
  },
];

const BULOS_29N = [
  {
    when: '4 dic 2026',
    said: '«Empieza la caza de inmigrantes africanos con ayuda de los votantes de Vox»',
    v: 'Falso',
    real: 'Son vendedores ambulantes huyendo de la policía en una calle, y el vídeo se grabó en octubre, antes de las elecciones.',
    src: ['Newtral', 'https://www.newtral.es/bulo-caza-migrantes-vox/20261204/'],
  },
  {
    when: '2 dic 2026',
    said: '«Deportación masiva en Ceuta tras las elecciones»',
    v: 'Falso',
    real: 'Es de septiembre de 2026: un traslado de personas migrantes a los campamentos del puerto de Ceuta.',
    src: [
      'Maldita',
      'https://maldita.es/desinfo/20261202/este-video-muestra-a-migrantes-siendo-desalojados-de-los-centros-temporales-de-acogida-tras-las-elecciones-generales-del-29n/',
    ],
  },
  {
    when: '9 dic 2026',
    said: '«La Policía de Madrid interviene a 63 argelinos que serán deportados»',
    v: 'Falso',
    real: 'No es Madrid ni es de diciembre: se grabó en Ceuta el 16 de septiembre.',
    src: [
      'Maldita',
      'https://maldita.es/desinfo/20261209/la-policia-nacional-de-madrid-interviene-a-63-inmigrantes-irregulares-argelinos-que-seran-deportados/',
    ],
  },
];
