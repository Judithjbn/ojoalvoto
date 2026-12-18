const FUENTES = [
  [
    'La Moncloa (balance oficial)',
    'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/paginas/2026/020726-balance-regularizacion-extraordinaria.aspx',
  ],
  [
    'Ministerio de Inclusión',
    'https://www.inclusion.gob.es/w/el-plazo-de-presentacion-de-solicitud-para-la-regularizacion-extraordinaria-concluye-con-1.174.978-solicitudes-recibidas',
  ],
  [
    'Euronews',
    'https://es.euronews.com/my-europe/2026/07/02/117-millones-de-solicitudes-espana-bate-su-record-historico-de-regularizacion-de-migrantes',
  ],
  [
    'Deia',
    'https://www.deia.eus/actualidad/sociedad/2026/03/05/europa-avala-exija-permiso-residencia-10785783.html',
  ],
  ['INAP', 'https://laadministracionaldia.inap.es/noticia.asp?id=1263922'],
  [
    'Poder Judicial (nota del Supremo)',
    'https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Sala-de-Prensa/Archivo-de-notas-de-prensa/El-Tribunal-Supremo-confirma-el-delito-de-defraudacion-tributaria-en-el-caso--Papeles-de-Barcenas--y-reduce-las-penas-al-apreciar-dilaciones-indebidas',
  ],
  [
    'Infobae / EFE',
    'https://www.infobae.com/espana/agencias/2024/11/15/el-ts-reduce-las-condenas-de-los-papeles-de-barcenas-y-confirma-al-pp-responsable-civil/',
  ],
  [
    'Noticias de Navarra',
    'https://www.noticiasdenavarra.com/politica/2024/11/15/supremo-avala-pp-pago-dinero-8937102.amp.html',
  ],
  ['Ara', 'https://es.ara.cat/politica/supremo-condena-exministro-abalos-24-anos-prision_1_5776792.html'],
  [
    'Euronews',
    'https://es.euronews.com/2026/06/22/el-supremo-condena-a-abalos-a-24-anos-de-carcel-en-el-caso-mascarillas',
  ],
  ['elDiario.es', 'https://www.eldiario.es/1_cca583'],
  [
    'Ara',
    'https://es.ara.cat/politica/visto-sentencia-juicio-caso-kitchen-le-buscaba-policia-espanola-luis-barcenas_1_5810924.html',
  ],
  [
    'Diari de Tarragona',
    'https://www.diaridetarragona.com/espana/266956/audiencia-nacional-deja-visto-sentencia-juicio-kitchen.html',
  ],
  [
    'elDiario.es (sentencia Kitchen)',
    'https://www.eldiario.es/politica/justicia-sentencia-guerra-sucia-pp-sabotear-investigacion-mayor-caso-corrupcion_1_13739034.html',
  ],
  [
    'Telecinco (sentencia Kitchen)',
    'https://www.telecinco.es/noticias/espana/20261215/sentencia-caso-kitchen-por-que-fernandez-diaz-ha-sido-condenado_18_020977258.html',
  ],
  [
    'Poder Judicial (sentencia de la trama eólica)',
    'https://www.poderjudicial.es/cgpj/es/Poder-Judicial/Noticias-Judiciales/La-Audiencia-de-Valladolid-condena-a-seis-acusados-y-absuelve-a-otros-cinco-en-el-caso-de-la-Trama-Eolica',
  ],
  [
    'elDiario.es (trama eólica)',
    'https://www.eldiario.es/castilla-y-leon/tribunales/justicia-condena-seis-acusados-trama-eolica-31-anos-prision-multas-428-millones-euros_1_13710980.html',
  ],
  [
    'elDiario.es (Fiscalía Europea en la sede de Vox)',
    'https://www.eldiario.es/politica/fiscalia-europea-entra-sede-vox-caso-asistentes-buxade_1_13742751.html',
  ],
  [
    'elDiario.es (lo que se llevó la UDEF de la sede de Vox)',
    'https://eldiario.es/politica/volcado-correos-contratos-incautados-horas-udef-sede-vox_1_13745279.html',
  ],
  [
    'Euronews (inmunidad de cinco eurodiputados)',
    'https://euronews.com/2026/12/16/eu-prosecutors-seek-to-strip-five-meps-of-immunity-in-fraud-probes',
  ],
  [
    'Infobae (EFE, agentes en la sede de Vox)',
    'https://www.infobae.com/america/agencias/2026/12/17/agentes-acuden-a-la-sede-del-ultraderechista-vox-por-un-presunto-fraude-en-la-eurocamara/',
  ],
  [
    'Ara (sentencia Kitchen)',
    'https://es.ara.cat/politica/audiencia-nacional-condena-jorge-fernandez-diaz-doce-anos-prision-caso-kitchen_1_5944008.html',
  ],
  [
    'Diari Més / ACN (sentencia Kitchen)',
    'https://www.diarimes.com/es/actualidad/261215/condenado-12-anos-3-meses-prision-exministro-fernandez-diaz-operacion-kitchen_247178.html',
  ],
  [
    'Vozpópuli (reacción del PP a la sentencia Kitchen)',
    'https://www.vozpopuli.com/espana/politica/feijoo-acata-la-sentencia-del-caso-kitchen-y-da-por-hecho-que-no-hay-lawfare.html',
  ],
  [
    'Vozpópuli (reacción de Rajoy a la sentencia Kitchen)',
    'https://www.vozpopuli.com/espana/politica/primera-valoracion-de-rajoy-sobre-la-sentencia-del-caso-kitchen-el-procedimiento-penal-aun-no-ha-terminado.html',
  ],
  [
    'Diario de Valladolid (trama eólica)',
    'https://www.diariodevalladolid.es/valladolid/261202/288797/sentencia-trama-eolica-condenan-a-15-anos-de-carcel-al-ex-viceconsejero-de-economia-de-castilla-y-leon.html',
  ],
  [
    'Infobae, agencias (versión de Vox)',
    'https://www.infobae.com/espana/agencias/2026/12/18/vox-defiende-que-los-asesores-locales-pueden-trabajar-para-eurodiputados-y-ve-desproporcionado-el-requerimiento/',
  ],
  [
    'COPE (directo de la Fiscalía Europea en la sede de Vox)',
    'https://www.cope.es/actualidad/espana/al-minuto/directo-fiscalia-europea-policia-acuden-sede-vox-pedir-investigar-buxade-20261217_3495518.html',
  ],
  [
    'El Español (la UDEF en la sede de Vox)',
    'https://www.elespanol.com/espana/politica/20261217/udef-entra-sede-vox-pedir-fiscalia-europea-investigar-buxade-contratos-asistentes/1003744497945_0.html',
  ],
  [
    'Público (Fiscalía Europea en la sede de Vox)',
    'https://www.publico.es/politica/fiscalia-europea-acude-sede-vox-pedir-investigar-buxade.html',
  ],
  [
    'Público (lo que se sabe de la investigación a Buxadé)',
    'https://www.publico.es/politica/fraude-malversacion-siete-asistentes-locales-sabe-investigacion-europea-buxade.html',
  ],
  [
    'El Salto (Fiscalía Europea y UDEF en la sede de Vox)',
    'https://www.elsaltodiario.com/vox/fiscalia-europea-udef-acuden-sede-vox-investigando-presuntos-delitos-buxade',
  ],
  [
    'El Nacional (Fiscalía Europea en la sede de Vox)',
    'https://www.elnacional.cat/es/politica/fiscalia-europea-entra-en-sede-vox-por-caso-investigacion-jorge-buxade_1741659_102.html',
  ],
  [
    'Naiz / Europa Press (inmunidad de Buxadé)',
    'https://www.naiz.eus/es/info/noticia/20261216/la-fiscalia-europea-pide-levantar-la-inmunidad-a-buxade-vox-por-contratos-a-asistentes',
  ],
  [
    'Público (hechos probados de la sentencia Kitchen)',
    'https://www.publico.es/politica/tribunales/nueve-hechos-probados-sentencia-kitchen-operacion-orquestada-cupula-interior-pp-cargo-fondos-reservados.html',
  ],
  [
    'Público (Rajoy y Cospedal en la sentencia Kitchen)',
    'https://www.publico.es/politica/tribunales/sentencia-kitchen-senala-rajoy-cospedal-acreditar-operacion-proteger-cupula-pp.html',
  ],
  [
    'infoLibre (sentencia Kitchen y Rajoy)',
    'https://www.infolibre.es/politica/tribunal-concluye-kitchen-buscaba-proteger-rajoy-no-valora-veracidad-declaracion_1_2242836.html',
  ],
  [
    'Público (sentencia de la trama eólica)',
    'https://www.publico.es/politica/tribunales/justicia-condena-15-anos-exviceconsejero-castilla-leon-implicado-trama-eolica.html',
  ],
  [
    'El Periódico de la Energía (sentencia de la trama eólica)',
    'https://elperiodicodelaenergia.com/condenado-a-15-anos-de-carcel-el-exviceconsejero-rafael-delgado-por-la-trama-eolica-de-castilla-y-leon/',
  ],
  [
    'elDiario.es (operación contra la financiación de SALF)',
    'https://www.eldiario.es/politica/policia-lanza-operacion-partido-alvise-financiacion-ilegal-tres-detenidos_1_13746154.html',
  ],
  [
    'Público (detenidos por la financiación de SALF)',
    'https://www.publico.es/politica/policia-detiene-tres-personas-operacion-partido-alvise-perez-financiacion-ilegal.html',
  ],
  [
    'infoLibre (detenidos por la financiación de SALF)',
    'https://www.infolibre.es/politica/tres-detenidos-operacion-policial-partido-alvise-perez-presunta-financiacion-ilegal_1_2242968.html',
  ],
  [
    'Euronews (detenidos por la financiación de SALF)',
    'https://es.euronews.com/2026/12/18/detenidos-3-empresarios-por-la-presunta-financiacion-ilegal-del-partido-de-alvise',
  ],
  [
    'Infobae / EFE (detenidos por la financiación de SALF)',
    'https://www.infobae.com/espana/agencias/2026/12/18/tres-empresarios-detenidos-en-relacion-a-la-presunta-financiacion-irregular-de-alvise/',
  ],
  [
    'Telecinco (detenidos por la financiación de SALF)',
    'https://www.telecinco.es/noticias/espana/20261218/investigan-partido-alvise-perez-financiacion-ilegal-tres-detenidos_18_021003470.html',
  ],
  [
    'Ara (Fiscalía Europea y Buxadé)',
    'https://es.ara.cat/politica/fiscalia-europea-pide-levantar-inmunidad-lider-vox-eurocamara-investigar-contratos-sospecha_1_5944983.html',
  ],
  [
    'Noticias de Navarra',
    'https://www.noticiasdenavarra.com/politica/2026/05/14/juicio-pujol-queda-visto-sentencia-11070303.amp.html',
  ],
  [
    'NacióDigital',
    'https://naciodigital.cat/politica/el-cas-pujol-vist-per-sentencia-12-anys-despres-de-la-confessio.html',
  ],
  ['elDiario.es (20 oct 2026)', 'https://www.eldiario.es/1_cf86fa'],
  [
    'Diari de Tarragona / EFE',
    'https://www.diaridetarragona.com/espana/236290/justicia-confirma-juicio-novio-ayuso-fraude-fiscal.html',
  ],
  [
    '3Cat',
    'https://www.3cat.cat/3catinfo/alberto-gonzalez-amador-parella-dayuso-anira-a-judici-per-frau-fiscal/noticia-amp/3379242/',
  ],
  [
    'Ara (sentencia y voto particular)',
    'https://es.ara.cat/politica/supremo-publica-condena-fiscal-general-no-responder-noticia-falsa-comision-delito_1_5586874.html',
  ],
  ['Maldita (resumen de la sentencia)', 'https://files.maldita.es/maldita/uploads/2025/12/693810d0f2c92.pdf'],
  ['Idealista', 'https://www.idealista.com/news/node/900419'],
  [
    "Le Petit Journal ('pire score depuis 2012')",
    'https://lepetitjournal.com/madrid/actualites/corruption-espagne-49e-rang-mondial-pire-score-2012-434912',
  ],
  [
    'Transparencia Internacional',
    'https://www.transparency.org/es/press/corruption-perceptions-index-2025-decline-in-leadership-undermining-global-fight-against-corruption',
  ],
  ['BOE (Real Decreto 126/2026)', 'https://boe.es/buscar/act.php?id=BOE-A-2026-3815'],
  [
    'La República',
    'https://www.larepublica.co/globoeconomia/tasa-de-desempleo-en-espana-supera-barrera-de-10-en-septiembre-con-10-18-4511834',
  ],
  [
    'CaixaBank Research',
    'https://www.caixabankresearch.com/es/publicaciones/notas-breves-actualidad-economica-y-financiera/espana/precio-vivienda-modera',
  ],
  ['RTVC', 'https://rtvc.es/vivienda-canarias-sube-142-segundo-trimestre-17-septiembre-2026/'],
  [
    'Idealista (informe de precios de alquiler)',
    'https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/report/',
  ],
  [
    'Demócrata (dato de idealista de octubre)',
    'https://www.democrata.es/en/economy/housing-rent-becomes-5-6-more-expensive-year-on-year-in-october-according-to-idealista/',
  ],
  ['Forbes', 'https://forbes.es/?p=869421'],
  [
    'Diari de Tarragona',
    'https://www.diaridetarragona.com/espana/277551/feijoo-ve-prioritario-formar-gobierno-vox-quiere-cerrar-acuerdo-23-diciembre.html',
  ],
  [
    'Diari Més',
    'https://www.diarimes.com/es/actualidad/261206/feijoo-veu-prioritari-fer-govern-coalicio-amb-vox-i-vol-tancar-acord-programatic-abans-23-desembre_245987.html',
  ],
  [
    'Vozpópuli',
    'https://www.vozpopuli.com/espana/politica/sanchez-renuncia-hasta-a-los-corrillos-en-su-ultimo-dia-de-la-constitucion-y-cede-el-congreso-a-feijoo-y-sus-barones.html',
  ],
  [
    'Emol / EFE (PP 132, Vox 52, total 184)',
    'https://www.emol.com/noticias/Internacional/2026/11/29/1218542/conteo-votos-espana-feijoo-pp.html',
  ],
  [
    'Diari de Tarragona (PP 132, PSOE 116, Vox 52; un millón de votos más)',
    'https://www.diaridetarragona.com/espana/276992/espana-vota-cambio-feijoo-via-libre-gobernar-vox.html',
  ],
  [
    'Majorca Daily Bulletin (escrutinio con votos)',
    'https://www.majorcadailybulletin.com/elecciones/2026/29n/congreso.html',
  ],
  [
    'Mallorca Global Mag (porcentajes provisionales)',
    'https://mallorcaglobalmag.es/resultados-elecciones-generales-2026-espana-balears/',
  ],
  [
    'Tras el 29N · PP derogará la Ley de Memoria y la sustituirá por una de concordia (elDiario.es)',
    'https://www.eldiario.es/politica/ultima-hora-actualidad-politica-directo_6_13651057_1126443.html',
  ],
  [
    'Tras el 29N · El PP anuncia que derogará Amnistía y Memoria (El Diario de Madrid, 10 dic)',
    'https://www.eldiariodemadrid.es/politica/pp-derogar-ley-amnistia-memoria-democratica-gobierno-vox/20261210121802149223.html',
  ],
  [
    'Tras el 29N · Qué cambiaría con una ley de concordia y qué no se puede deshacer (El Constitucional)',
    'https://www.elconstitucional.es/es/ecm/encuentra/derogara-feijoo-ley-memoria-democratica-cambiaria-con-ley-concordia-no-se-puede-deshacer_11209_102.html',
  ],
  [
    'Tras el 29N · Amnistía y memoria: datos de aplicación (El Cronista)',
    'https://www.cronista.com/espana/politica-es/el-pp-derogara-una-amnistia-ya-aplicada-desde-un-punto-de-vista-moral-y-la-ley-de-memoria-democratica/',
  ],
  [
    'Tras el 29N · ¿Puede Feijóo derogar la amnistía? (El Constitucional)',
    'https://www.elconstitucional.es/es/ecm/encuentra/puede-feijoo-derogar-ley-amnistia-pasaria-con-puigdemont-ya-amnistiados_11100_102.html',
  ],
  [
    'Tras el 29N · Negociación PP-Vox y calendario (moncloa.com)',
    'https://www.moncloa.com/2026/12/06/acuerdo-pp-vox-23-diciembre-3482110',
  ],
  [
    'Tras el 29N · Investidura después de Reyes (moncloa.com)',
    'https://www.moncloa.com/2026/12/07/feijoo-pacto-vox-investidura-reyes-3482512',
  ],
  [
    'Tras el 29N · ¿Un ICE a la española? (Nueva Tribuna)',
    'https://www.nuevatribuna.es/actualidad/pp-vox-elecciones-deportaciones-inmigrantes/20261206210002257119.html',
  ],
  [
    'Tras el 29N · Las leyes no avalan expulsiones solo por no tener papeles (La Voz de Lanzarote)',
    'https://www.lavozdelanzarote.com/actualidad/mas-noticias/deportaciones-masivas-leyes-espanolas-no-avalan-expulsiones-solo-por-no-tener-papeles_247727_102.html',
  ],
  [
    'Tras el 29N · Cómo funcionan las devoluciones (El Orden Mundial)',
    'https://elordenmundial.com/devolucion-migrantes-espana/',
  ],
  [
    'Tras el 29N · Plan de remigración del Institute for Remigration (elDiario.es)',
    'https://www.eldiario.es/desalambre/plan-remigracion-vox-quiere-aplicar-gobierno-contempla-deportacion-espanoles-nacionalizados_1_13714278.html',
  ],
  [
    'Tras el 29N · Regularización: solicitudes y recurso (El Constitucional)',
    'https://www.elconstitucional.es/es/ecm/encuentra/que-pasara-con-regularizacion-inmigrantes-con-feijoo-solicitudes-pendientes-recurso-en-supremo_11526_102.html',
  ],
  [
    'Tras el 29N · ¿Pueden retirar la nacionalidad de la Ley de Nietos? (Catalunya Press)',
    'https://www.catalunyapress.es/articulo/politica-nacional/2026-11-30/6115405-pueden-pp-vox-retirar-nacionalidad-concedida-ley-nietos-dice-ley',
  ],
  [
    'Tras el 29N · PP y Vox: derogar la Ley de Vivienda (Noticias de Álava)',
    'https://www.noticiasdealava.eus/politica/2026/12/07/giro-rumbo-mercado-vivienda-11833377.html',
  ],
  [
    'Tras el 29N · TJUE: permiso de larga duración y asistencia social (marzo 2026)',
    'https://curia.europa.eu/site/upload/docs/application/pdf/2026-03/cp260027es.pdf',
  ],
  [
    'Tras el 29N · Vídeos descontextualizados sobre migración (Maldita)',
    'https://maldita.es/investigaciones/20261204/videos-descontextualizados-inmigrantes-elecciones/',
  ],
  [
    'Porcentaje de población extranjera 2001, 2011 y 2021 (Ministerio de Educación, padrón INE)',
    'https://educacionfpydeportes.gob.es/dam/jcr:58e0a238-0a10-4a30-a45f-924184850c78/1-3-3-tabla1-2022.pdf',
  ],
  ['INE: Censo anual de población 2025', 'https://ine.es/dyngs/Prensa/es/CensoVariables2025.htm'],
  ['INE: Encuesta de Condiciones de Vida 2025', 'https://ine.es/dyngs/Prensa/ECV2025.htm'],
  [
    'Riesgo de pobreza por nacionalidad, ECV 2024 (CCOO)',
    'https://www.ccoo.es/e0e1873f463f866e021978ed86333f3e000001.pdf',
  ],
  [
    'Riesgo de pobreza según nivel de estudios (Qué!, EAPN)',
    'https://www.que.es/2026/06/15/riesgo-pobreza-espana-2026-eapn/',
  ],
  [
    'Gestha: el fraude de grandes fortunas y empresas (Última Hora)',
    'https://www.ultimahora.es/noticias/nacional/2011/08/10/47870/las-grandes-empresas-defraudan-mas-de-42-700-millones-de-euros-anuales.html',
  ],
  ['Gestha: economía sumergida 2021 (Forbes)', 'https://forbes.es/?p=402077'],
  [
    'Maldita: todas las veces que el PP prometió «construir un millón de viviendas»',
    'https://maldita.es/control-del-poder/20261118/feijoo-construir-un-millon-viviendas/',
  ],
  [
    'Newtral: Feijóo no corrigió su promesa, fue un error de transcripción',
    'https://www.newtral.es/feijoo-millon-viviendas-factcheck/20261127/',
  ],
  [
    'Newtral: las declaraciones son anteriores al 29N',
    'https://www.newtral.es/feijoo-millon-viviendas-politico/20261130/',
  ],
  [
    'El Periódico de Aquí: error de transcripción de Politico',
    'https://www.elperiodicodeaqui.com/politica/que-hay-cierto-sobre-promesa-feijoo-construir-millon-viviendas_100124401_102.html',
  ],
  [
    'Rue20: audio de laSexta y ritmo de construcción 2025 (Banco de España)',
    'https://es.rue20.com/2026/11/30/feijoo-ante-el-desafio-de-cumplir-su-promesa-del-millon-de-viviendas/',
  ],
  [
    'elDiario.es: Politico editó la respuesta de Feijóo',
    'https://www.eldiario.es/politica/feijoo-afirma-dijo-iba-construir-millon-casas-repetirlo-campana-e-incluirlo-programa_1_13668386.html',
  ],
  [
    'EFE: el plan de vivienda del PP, «iniciar la construcción de un millón»',
    'https://www.diaridetarragona.com/espana/249413/feijoo-propone-vincular-financiacion-autonomica-impulso-politicas-vivienda.html',
  ],
  [
    'Maldita: la supuesta reunión de Feijóo con el fiscal Luzón',
    'https://maldita.es/desinfo/20260526/destapan-una-reunion-de-feijoo-con-el-fiscal-luzon-para-preparar-la-imputacion-a-zapatero/',
  ],
  [
    'Maldita: menú halal en colegios de Ceuta y Melilla',
    'https://maldita.es/malditateexplica/20251015/colegios-ceuta-melilla-menu-halal/',
  ],
  [
    'Maldita: el bulo de la carne de cerdo en los comedores escolares',
    'https://maldita.es/malditobulo/20191121/los-bulos-sobre-las-prohibiciones-de-carne-de-cerdo-y-jamon-en-los-comedores-escolares/',
  ],
  [
    'Plazos de desalojo y juicio rápido (Selectra)',
    'https://selectra.es/alarmas/alarmas-casa-policia/anti-okupas/cuanto-se-tarda-en-echar-a-un-okupa',
  ],
  [
    'Okupa e inquiokupa: diferencias y plazos (Selectra)',
    'https://selectra.es/alarmas/kits-alarmas/anti-okupas/que-es-un-inquiokupa',
  ],
  [
    'OCU: qué hacer si el inquilino no paga',
    'https://www.ocu.org/fincas-y-casas/gestion/alquiler/analisis/2026/05/respuestas-impago-alquiler',
  ],
  [
    'BOE: compensación a propietarios por suspensión de desahucios (RD 401/2021)',
    'https://www.boe.es/eli/es/rd/2021/06/08/401',
  ],
  [
    'Maldita: qué entienden PP y Vox por «prioridad nacional»',
    'https://maldita.es/prebunking/20260511/interpretaciones-prioridad-nacional-pp-vox/',
  ],
  [
    'Euronews: ¿en qué consiste la prioridad nacional y hasta qué punto es legal?',
    'https://es.euronews.com/my-europe/2026/04/27/espanoles-primero-en-que-consiste-la-prioridad-nacional-de-vox-y-hasta-que-punto-es-legal',
  ],
  [
    'El Salto: texto de los pactos PP-Vox en Aragón y Extremadura',
    'https://www.elsaltodiario.com/racismo/corta-pega-del-pacto-pp-vox-aragon-extremadura-materia-migratoria',
  ],
  [
    'Programa del PP para el 29N: vivienda, inmigración y pensiones (Artículo 14)',
    'https://www.articulo14.es/politica/programa-electoral-del-pp-para-las-elecciones-del-29n-propuestas-sobre-vivienda-inmigracion-sanidad-y-pensiones-20261116.html',
  ],
  [
    'Programa de Vox para el 29N (Artículo 14)',
    'https://www.articulo14.es/politica/programa-electoral-de-vox-para-las-elecciones-del-29n-propuestas-sobre-vivienda-inmigracion-sanidad-y-pensiones-20261116.html',
  ],
  [
    'Vox: programa de desregulación (El Independiente)',
    'https://www.elindependiente.com/espana/2026/06/27/plan-desregularizacion-vox-milei-elecciones-2027/',
  ],
  [
    'Regularización extraordinaria 2026: plazos y requisitos (La Moncloa)',
    'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/paginas/2026/proceso-regularizacion-migratoria.aspx',
  ],
  [
    'DatosClaros: casos de corrupción en España desde 1969 (lista base de condenas firmes)',
    'https://www.datosclaros.es/corrupcion/',
  ],
  [
    'Wikipedia: casos judiciales de corrupción política en España',
    'https://es.wikipedia.org/wiki/Anexo:Casos_judiciales_relacionados_con_corrupci%C3%B3n_pol%C3%ADtica_en_Espa%C3%B1a',
  ],
  [
    'Índice de Percepción de la Corrupción (Transparencia Internacional)',
    'https://www.transparency.org/en/cpi',
  ],
  ['Maldita.es: bulos y verificaciones', 'https://maldita.es/malditobulo/'],
  ['Newtral: verificaciones de declaraciones políticas', 'https://www.newtral.es/'],
  [
    'Supremo: condena a Ábalos, Koldo y Aldama (elDiario.es)',
    'https://www.eldiario.es/politica/jose-luis-abalos-condenado-carcel-tribunal-supremo_1_13301658.html',
  ],
  [
    'Caso Pujol visto para sentencia (Ara)',
    'https://es.ara.cat/politica/caso-pujol-queda-visto-sentencia-provenian-dineros-andorra_1_5736758.html',
  ],
  [
    'Condena al fiscal general (eldiario.es)',
    'https://www.eldiario.es/politica/supremo-condena-fiscal-general-multa-7-200-euros-anos-inhabilitacion-filtracion-correo-pareja-ayuso_1_12773048.amp.html',
  ],
  [
    'Resultados 29N, provisionales (El Constitucional, Ministerio del Interior)',
    'https://www.elconstitucional.es/es/ecm/encuentra/resultados-elecciones-generales-2026-queda-congreso-escano-escano_10919_102.html',
  ],
  ['RDL 8/2010: 169–168–13 (Equipo Nizkor / Reuters)', 'https://derechos.org/nizkor/econ/spain247.html'],
  ['Reforma laboral 2010: 168–8–173 (Legal Today)', 'https://www.legaltoday.com/?p=27019'],
  [
    'Ley 27/2011, jubilación a los 67 (3Cat, Moncloa)',
    'https://www.3cat.cat/3catinfo/llum-verda-a-la-reforma-del-sistema-de-pensions-que-apuja-a-67-anys-la-jubilacio/noticia/1299447/',
  ],
  [
    'Reforma del art. 135: 316–5 (Diario de Sesiones vía CEPC)',
    'https://www.cepc.es/sites/default/files/2021-11/doc-4.pdf',
  ],
  ['Reforma laboral 2012: 197–142', 'https://www.laboral-social.com/node/1681'],
  ['RDL 20/2012: 180–131–1 (INAP)', 'https://laadministracionaldia.inap.es/noticia.asp?id=1103081'],
  [
    'Ley 1/2013 hipotecaria, solo PP (elDiario.es)',
    'https://www.eldiario.es/economia/senado-definitivamente-ley-antidesahucios-pp_1_5667918.html',
  ],
  [
    'Ley 23/2013 pensiones (Público)',
    'https://www.publico.es/actualidad/congreso-aprueba-reforma-pensiones-pero-oposicion-avisa-anulara.html',
  ],
  [
    'RDL 21/2018 alquiler: 103–241 (elDiario.es)',
    'https://www.eldiario.es/economia/pp-ciudadanos-unidos-podemos-erc_1_1740829.html',
  ],
  [
    'IMV: 297–0–52 (elderecho.com)',
    'https://elderecho.com/congreso-convalida-real-decreto-ley-se-establece-ingreso-minimo-vital',
  ],
  [
    'Reforma laboral 2021: 175–174 (El Salto)',
    'https://www.elsaltodiario.com/reforma-laboral/votos-pdecat-upn-amarran-convalidacion-reforma-laboral',
  ],
  ['Gravámenes 2022: 186–152–10 (Forbes)', 'https://forbes.es/?p=199607'],
  [
    'Pensiones 2023 (El Debate)',
    'https://www.eldebate.com/espana/20230330/congreso-convalida-reforma-pensiones-escriva-pasado-no-avalaria_104710.html',
  ],
  [
    'Ley de Vivienda 2023 (Valencia Plaza)',
    'https://valenciaplaza.com/el-congreso-aprueba-la-ley-de-vivienda-por-mayoria-absoluta',
  ],
  [
    'Juicios rápidos por okupación (Xataka Home, Infobae)',
    'https://www.xatakahome.com/a-fondo/se-acabo-truco-pizza-okupacion-asi-cambia-nueva-ley-antiokupas-proceso-desalojo',
  ],
  ['Decreto ómnibus 2025 (idealista)', 'https://www.idealista.com/news/node/828927'],
  [
    'Jornada 37,5 h (El Salto)',
    'https://www.elsaltodiario.com/reduccion-jornada/congreso-rechaza-reduccion-jornada-laboral-diaz-promete-volver-intentarlo',
  ],
  [
    'Escudo social y pensiones, febrero 2026 (Ara)',
    'https://es.ara.cat/economia/bono-social-ayudas-coche-electrico-cae-escudo-social_1_5660272.amp.html',
  ],
  [
    'Prórroga de alquileres, abril 2026 (El Salto)',
    'https://www.elsaltodiario.com/vivienda/pp-vox-junts-tumban-prorroga-del-alquiler-beneficia-2-7-millones-inquilinos',
  ],
  [
    'Votación del 15/09/2026 (Congreso)',
    'https://www.congreso.es/webpublica/opendata/votaciones/Leg15/Sesion197/20260915/Votacion002/VOT_20260915204519.pdf',
  ],
  [
    'Decretos de vivienda, 2/10/2026 (Diario de Avisos)',
    'https://diariodeavisos.elespanol.com/2026/10/congreso-tumba-decretos-vivienda-gobierno/',
  ],
  [
    'SMI 2026 (Moncloa)',
    'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/trabajo14/Paginas/2023/140223-salario-minimo-interprofesional.aspx',
  ],
  ['EPA 3T 2026 (INE)', 'https://ine.es/dyngs/Prensa/EPA3T26.htm'],
  [
    'Precio de la vivienda 2T 2026 (Rankia, Ministerio de Vivienda)',
    'https://www.rankia.com/blog/mejores-hipotecas/7482440-precio-vivienda-espana',
  ],
  ['Serie del valor tasado (idealista)', 'https://www.idealista.com/news/taxonomy/term/33777'],
  [
    'Tasa de esfuerzo, Tinsa 3T 2026 (Demócrata)',
    'https://www.democrata.es/economia/el-precio-de-la-vivienda-se-dispara-un-14-7-en-el-tercer-trimestre-segun-tinsa/',
  ],
  [
    'Déficit de 750.000 viviendas, Banco de España (OCU, Merca2)',
    'https://www.ocu.org/fincas-y-casas/compraventa/panorama-inmobilario/informe-gratis/informe-banco-espana-2025/diagnostico-banco-de-espana',
  ],
  ['Viviendas turísticas mayo 2026 (Forbes, INE)', 'https://forbes.es/?p=964774'],
  [
    'Alquiler octubre 2026 (ESdiario, idealista)',
    'https://www.esdiario.com/economia/261103/201953/precio-alquiler-sigue-imparable-sube-5-6-interanual-octubre.html',
  ],
  ['Alquiler y oferta (idealista)', 'https://www.idealista.com/news/node/900340'],
  [
    'Interesados por piso (El Español)',
    'https://www.elespanol.com/sociedad/20260727/experto-vivienda-avisa-vez-familias-compiten-mismo-piso-alquiler/1003744331188_0.html',
  ],
  [
    'Población 1 de julio de 2026 (Euronews, INE)',
    'https://es.euronews.com/2026/08/06/espana-50-millones-habitantes-1-cada-5-nacio-extranjero',
  ],
  [
    'Afiliados extranjeros agosto 2026 (Moncloa)',
    'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/paginas/2026/140926-afiliados-extranjeros-agosto-2026.aspx',
  ],
  [
    'Jóvenes 25–34 nacidos fuera (El Independiente)',
    'https://www.elindependiente.com/economia/2026/05/28/uno-cada-tres-jovenes-entre-25-34-anos-nacido-extranjero/amp/',
  ],
  [
    'Regularización 2026: balance (Moncloa)',
    'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2026/020726-balance-regularizacion-extraordinaria.aspx',
  ],
  [
    'Okupación 2025: 14.785 casos (Vozpópuli, Interior)',
    'https://www.vozpopuli.com/actualidad/gonzalo-leon-abogado-sobre-los-okupas-no-intentes-entrar-a-la-fuerza-en-tu-casa-porque-podrias-estar-cometiendo-un-delito-de-coacciones-inmobiliario.html',
  ],
  [
    'Okupación 2024: 16.426 (El Faro de Ceuta)',
    'https://elfarodeceuta.es/cifras-viviendas-fueron-okupadas-2024',
  ],
  [
    'Allanamiento frente a usurpación (El Español)',
    'https://www.elespanol.com/eldigitalcastillalamancha/region/20260429/semana-denuncian-okupaciones-castilla-la-mancha-toledo-lidera-ranking-mitad/1003744227060_0.html',
  ],
  [
    'Mayores caseros: CaixaBank y Blackstone (Civio, vía El Cronista)',
    'https://www.cronista.com/espana/economia-finanzas/alquileres-en-espana-caixabank-y-blackstone-son-los-fondos-de-inversion-con-mas-viviendas-segun-civio',
  ],
  ['Compras de Blackstone en España (El Salto)', 'https://www.elsaltodiario.com/blackstone'],
  [
    'Personas jurídicas, 8% del alquiler privado (EsadeEcPol, Banco de España)',
    'https://www.esade.edu/ecpol/es/blog/radiografia-del-alquiler-residencial-en-espana-en-manos-de-personas-fisicas/',
  ],
  [
    'Grandes fondos vendiendo carteras (Vozpópuli)',
    'https://www.vozpopuli.com/economia/empresas/los-grandes-fondos-se-retiraran-del-ladrillo-en-2027-en-plena-amenaza-de-burbuja-.html',
  ],
  [
    'Concentración de la propiedad 2008–2025 (Ministerio de Consumo y CSIC)',
    'https://www.dsca.gob.es/sites/default/files/consumo_masinfo/Informe_2_concentracion_inmobiliaria.pdf',
  ],
  [
    'Grandes tenedores y multipropietarios (Brainsre)',
    'https://brainsre.news/espana-propietarios-mengua-grandes-tenedores/',
  ],
  [
    'Compras por extranjeros 2T 2026 (Alicante Plaza, Registradores)',
    'https://alicanteplaza.es/alicanteplaza/plaza-inmobiliaria-alicante/la-compra-de-casas-por-extranjeros-aumenta-el-31-en-la-comunitat-valenciana',
  ],
  [
    'Extranjeros residentes y no residentes (OCU)',
    'https://www.ocu.org/fincas-y-casas/compraventa/panorama-inmobilario/analisis/2026/08/queda-recorrido',
  ],
  [
    'Alicante: compras por extranjeros (Universitat de València)',
    'https://www.uv.es/catpescv/publicacions/informes-coyuntura/2026/Obs-CV-4.pdf',
  ],
  [
    'Compra para invertir, encuesta Asufin (Forbes)',
    'https://forbes.es/economia/898308/la-vivienda-como-inversion-se-desploma-y-pasa-de-suponer-la-mitad-a-un-tercio-de-las-compras-segun-asufin/',
  ],
  [
    'Compras al contado en Cataluña (Ara)',
    'https://es.ara.cat/economia/empresas/20-anos-ahorrando-comprar-piso_129_5754346.html',
  ],
  [
    'Compras sin hipoteca 2026 (Roams, INE)',
    'https://roams.es/actualidad/finanzas/25-8-viviendas-compra-sin-hipoteca-minimo-cinco-anos/',
  ],
  ['Alquiler de temporada (idealista)', 'https://www.idealista.com/news/taxonomy/term/69366'],
  [
    'Vivienda frente a salarios 2015–2025 (Euronews, INE)',
    'https://es.euronews.com/2026/10/26/trabajar-no-garantiza-acceso-vivienda-digna-espana',
  ],
  [
    'Viviendas vacías, censo 2021 (Valencia Plaza, Vozpópuli, INE)',
    'https://www.vozpopuli.com/economia/macroeconomia/espana-tiene-3-8-millones-viviendas-vacias-solo-10-grandes-ciudades.html',
  ],
  [
    'Por qué hay casas vacías (La Nación / BBC)',
    'https://www.lanacion.com.ar/el-mundo/por-que-hay-tantas-casas-vacias-en-espana-si-vive-una-emergencia-habitacional-nid23092025',
  ],
  [
    'Alcaldes de capitales (FEMP)',
    'https://www.femp.es/sites/default/files/multimedia/alcaldesas_y_alcaldes_ciudades_mas_de_20.000.pdf',
  ],
  ['Pamplona: alcaldía de Asiron', 'https://www.pamplona.es/en/node/63977'],
];
