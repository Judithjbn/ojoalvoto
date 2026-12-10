const house = f =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9H3z" fill="${f ? '#1d1e21' : 'none'}" stroke="#1d1e21" stroke-width="1.6"/></svg>`;

const TEMAS = [
  {
    id: 'vivienda',
    name: 'Precio de la vivienda',
    col: 'var(--te)',
    one: 'La vivienda sube por dos motores a la vez: faltan casas donde está el trabajo y, además, se ha convertido en negocio: para fondos de inversión, bancos y empresas, y también para particulares con ahorros o varias casas. Cada motor acelera al otro.',
    pic: `<div class="houses">${[...Array(10)].map((_, i) => house(i < 4)).join('')}</div><p style="font-size:15px;margin:0"><b>Por cada 10 hogares nuevos en 2025 se terminaron menos de 4 viviendas</b> (240.000 hogares frente a 92.000 viviendas).</p>`,
    nums: [
      ['+84,6%', 'subida del precio de la vivienda 2015–2025 (INE)'],
      ['+27,9%', 'subida del salario medio 2015–2024 (INE)'],
      ['750.000', 'viviendas de déficit 2021–2025 (Banco de España)'],
      ['2.355 €/m²', 'precio medio, máximo histórico nominal'],
    ],
    why: [
      '<b>Motor 1, faltan casas:</b> tras el pinchazo de 2008 la construcción se hundió y no se ha recuperado. En 2025 se formaron 240.000 hogares y se terminaron 92.000 viviendas. El Banco de España señala la falta de suelo, la lentitud de las licencias y la burocracia.',
      '<b>Motor 2, la vivienda como negocio:</b> fondos de inversión, bancos, empresas y particulares con dinero compran pisos para alquilarlos, para uso turístico o como segunda residencia, porque se revalorizan y dan renta. Entre 2008 y 2025 la propiedad se ha concentrado: hay más hogares con varias viviendas y más hogares sin ninguna. Lo explicamos en el tema «Especulación e inversión».',
      '<b>Cómo se alimentan entre sí:</b> si hay pocas casas, todo el mundo espera que suban, así que comprar para invertir parece una apuesta segura; y cada piso comprado para invertir es uno menos para vivir, lo que reduce aún más la oferta.',
      '<b>Más hogares:</b> la población crece y cada vez más gente vive sola o en hogares pequeños.',
      '<b>Donde está el trabajo:</b> la mitad del déficit se concentra en Madrid, Barcelona, Alicante, Valencia, Murcia y Málaga, que son también las zonas preferidas por inversores y turistas.',
      '<b>El crédito:</b> cuando los tipos de interés bajan, las hipotecas son más baratas y más gente puede pujar por la misma casa.',
    ],
    you: '¿Y las casas vacías? Existen, pero la mayoría no están donde hay trabajo: lo explicamos en el tema «Viviendas vacías». Si no tienes casa, cada subida te aleja de comprar y empuja el alquiler. Si ya la tienes, tu patrimonio sube, pero también lo que tendrán que pagar tus hijos. El sueldo mínimo ha subido mucho desde 2018, pero desde 2024 la vivienda corre más rápido que los salarios.',
    a: [
      'Sobre todo, construir más',
      'Liberar suelo, agilizar licencias, bajar impuestos a la promoción y dar seguridad a quien alquila. Si hay suficientes casas, especular deja de ser negocio. Es la línea del Banco de España y de partidos como PP, Vox o Junts.',
    ],
    b: [
      'Sobre todo, frenar la inversión especulativa y crear vivienda pública',
      'Gravar los pisos vacíos y la compra para invertir, limitar los pisos turísticos, ampliar el parque público de alquiler y topar precios en zonas tensionadas. Si no se frena la inversión, dicen, las casas nuevas también acabarán como inversión. Es la línea de PSOE, Sumar y otros partidos de izquierda.',
    ],
    note: 'Lo más realista: los dos motores existen y se refuerzan. Construir sin frenar la inversión puede no bajar precios en las zonas más deseadas; frenar la inversión sin construir no crea las casas que faltan. El debate real es cuánto peso dar a cada cosa y en qué orden, porque construir tarda años.',
    do: [
      'Comprueba si tu municipio está declarado «zona tensionada»: si lo está, hay límites al precio de los nuevos contratos.',
      'Mira las ayudas del Plan Estatal de Vivienda 2026–2030 (7.000 millones de euros) y las de tu comunidad: compra joven, alquiler, rehabilitación.',
      'Antes de firmar una hipoteca, compara la cuota con tu sueldo: la regla prudente es no pasar del 30–35%.',
    ],
  },
  {
    id: 'especulacion',
    name: 'Especulación e inversión',
    col: '#ffd84a',
    one: 'Comprar casas para ganar dinero (revenderlas, alquilarlas o como piso turístico), y no para vivir, se ha convertido en algo normal. No es la única causa del problema, pero en las ciudades y la costa pesa mucho, y está cambiando quién es dueño de las casas.',
    pic: `<div style="font-size:13px;font-weight:700;display:grid;gap:6px">${[
      ['2008', 15, 58.3, 26.8],
      ['2022', 22.1, 40.9, 37.1],
    ]
      .map(
        ([y, a, b, c]) =>
          `<div style="display:grid;grid-template-columns:42px 1fr;gap:6px;align-items:center"><span>${y}</span><div style="display:flex;height:34px;border-radius:8px;overflow:hidden"><div style="flex:${a};background:#f4876b;padding:8px 4px">${String(a).replace('.', ',')}%</div><div style="flex:${b};background:#ebe4d9;padding:8px 6px">${String(b).replace('.', ',')}%</div><div style="flex:${c};background:#1d1e21;color:#fff;padding:8px 6px">${String(c).replace('.', ',')}%</div></div></div>`
      )
      .join(
        ''
      )}<div style="display:flex;gap:12px;flex-wrap:wrap;font-weight:600"><span><i class="sw" style="background:#f4876b"></i> sin ninguna propiedad</span><span><i class="sw" style="background:#ebe4d9;outline:1px solid #999"></i> una</span><span><i class="sw" style="background:#1d1e21"></i> dos o más</span></div></div><p style="font-size:15px;margin:8px 0 0"><b>La clase media propietaria de una sola casa se encoge</b>: crecen a la vez quienes no tienen ninguna y quienes tienen varias (hogares, Agencia Tributaria, informe de Consumo y CSIC).</p>`,
    nums: [
      ['≈ 8%', 'del alquiler privado es de empresas y fondos (Banco de España)'],
      ['22.000 y 19.600', 'pisos alquilados por CaixaBank y Blackstone, los mayores caseros'],
      [
        '16%',
        'de las compras, por extranjeros (2T 2026, récord); la mayoría, segunda residencia o inversión',
      ],
      ['48 de 100', 'viviendas vendidas en Alicante en 2025, a extranjeros'],
      ['×4,5', 'inmuebles de los grandes tenedores (más de 10) entre 2008 y 2025: de 137.943 a 625.883'],
      ['≈ 1 de cada 3', 'compras en 2026 hechas para invertir, según una encuesta de Asufin (56% en 2025)'],
    ],
    why: [
      '<b>Es una inversión que rinde:</b> si los precios suben cada año, comprar un piso da más que el banco y además se puede alquilar. Cuando las casas escasean, la apuesta parece segura, y eso atrae a más inversores.',
      '<b>Hay dos tipos de comprador extranjero muy distintos:</b> el que viene a vivir y trabajar (compra su casa) y el no residente que compra segunda residencia o para invertir, sobre todo en costa e islas. No hay que confundir este segundo con la inmigración.',
      '<b>Pisos que salen del mercado residencial:</b> turísticos, de temporada (ya casi un tercio de los alquileres anunciados) o vacíos esperando a subir.',
      '<b>Más poder para quien ya tiene patrimonio:</b> en Cataluña el 46% de las compras de 2025 se pagaron sin hipoteca, según los notarios. Quien compra al contado suele tener ahorros, herencias o vender otra casa, no solo un sueldo.',
      '<b>Fondos y bancos: el origen está en 2008.</b> Tras la crisis, los bancos se quedaron miles de pisos de familias desahuciadas y promociones sin vender. Los bancos rescatados, el «banco malo» (Sareb) y las administraciones vendieron carteras enteras a fondos internacionales con grandes descuentos: Blackstone compró en una década al menos 146.320 viviendas y 81.095 préstamos. A estos fondos se les llama popularmente «fondos buitre».',
      '<b>Hoy son los mayores caseros:</b> CaixaBank tiene alquiladas unas 22.000 viviendas y Blackstone unas 19.600, más de 13.000 en la Comunidad de Madrid. En total, empresas y fondos tienen alrededor del 8% del alquiler privado (Banco de España). El resto es de particulares, muchos de ellos con varias casas.',
      '<b>Pesan más de lo que dice su porcentaje:</b> se concentran en las grandes ciudades y en barrios concretos, pueden subir el precio a miles de contratos a la vez y su estrategia (comprar barato, subir rentas, revender) marca el ritmo del mercado. Ahora varios fondos están vendiendo carteras, lo que puede volver a cambiar precios y dueños.',
    ],
    you: 'Para quien vive de su sueldo, la vivienda ha pasado de ser un sitio donde vivir a un activo por el que compite con gente que tiene más dinero. El resultado es una sociedad partida: quien hereda o tiene varias casas gana con cada subida (cobra más renta y su patrimonio crece); quien no tiene ninguna paga más cada año. Hay dos escalas de especulación: la de los grandes (fondos y bancos), pocos pero con mucho poder en las ciudades, y la de muchos particulares que compran un segundo o tercer piso como inversión. Las dos suben los precios. Ojo: muchos multipropietarios son familias trabajadoras con un piso heredado que alquilan para completar la pensión; la concentración preocupante es la de quien acumula muchas.',
    a: [
      'El problema es la escasez',
      'Si se construyera lo suficiente, especular dejaría de ser negocio, como pasó en otros países que construyen mucho. Gravar la inversión espanta a quien pone pisos en alquiler y reduce la oferta. Postura del sector inmobiliario y, en general, de PP, Vox y Junts.',
    ],
    b: [
      'El problema también es el uso',
      'Mientras la vivienda sea el mejor negocio, las casas nuevas también irán a inversores y turistas. Proponen recargos a pisos vacíos, limitar compras de no residentes, frenar pisos turísticos y más vivienda pública que no se pueda revender. Postura de PSOE, Sumar, Podemos y sindicatos.',
    ],
    note: 'Sobre los datos: el estudio de concentración procede de un informe encargado por el Ministerio de Consumo (dirigido por Sumar) con el CSIC y datos de la Agencia Tributaria; los porcentajes de inversión varían mucho según la fuente (encuestas, notarios, registradores), así que conviene leerlos como tendencias y no como cifras exactas. Además, en 2026 las compras al contado han bajado al 25,8%, el mínimo en cinco años, según datos del INE: el peso inversor sube y baja con los tipos de interés.',
    do: [
      'Antes de comprar, compara el precio con el de hace dos o tres años en la misma zona: si ha subido mucho más que los sueldos, hay riesgo de pagar de más.',
      'Si alquilas a un gran tenedor (más de 10 viviendas) en zona tensionada, la Ley de Vivienda le pone límites más estrictos al precio: consulta en tu ayuntamiento o en un sindicato de inquilinos.',
      'La vivienda protegida (VPO) suele tener limitado el precio de venta y alquiler: apúntate a las listas de tu comunidad y ayuntamiento.',
    ],
  },
  {
    id: 'alquiler',
    name: 'Alquiler',
    col: 'var(--vi)',
    one: 'Cada vez más gente alquila, sobre todo jóvenes y personas recién llegadas, pero apenas aumentan los pisos en alquiler. Muchos buscan los mismos pocos pisos.',
    pic: `<div class="nums"><div class="num"><b>15,1 €/m²</b><span>alquiler medio al mes en octubre de 2026 (idealista)</span></div><div class="num"><b>≈ 1.057 €</b><span>un piso de 70 m² a ese precio (cálculo propio)</span></div><div class="num"><b>≈ 74%</b><span>del salario mínimo bruto mensual prorrateado (cálculo propio)</span></div></div>`,
    nums: [
      ['+5,6%', 'subida del alquiler en un año'],
      ['20,2%', 'hogares que viven de alquiler (2025)'],
      ['5 años', 'duración mínima de un contrato con propietario particular'],
      ['129', 'interesados por piso en Vitoria, el récord (julio 2026)'],
    ],
    why: [
      '<b>Más demanda que oferta:</b> los mismos motivos que en la compra, multiplicados porque quien no puede comprar alquila.',
      '<b>Pisos que se van a otros usos:</b> turístico, de temporada o por habitaciones, más rentables para algunos propietarios.',
      '<b>Miedo e inseguridad de algunos propietarios:</b> a impagos o a cambios de ley, que según el sector retira pisos del mercado.',
      '<b>Topes de precio:</b> donde se han aplicado (Barcelona), los precios anunciados bajan, pero el sector advierte de que también baja el número de pisos ofrecidos. Es uno de los debates más vivos.',
    ],
    you: 'El alquiler se come una parte enorme del sueldo, retrasa la emancipación y obliga a compartir piso a edades en que antes se formaba familia. Para una persona con salario mínimo, un piso medio entero es casi inalcanzable sin compartir.',
    a: [
      'Dar seguridad al propietario',
      'Agilizar los desalojos por impago, avales públicos y ventajas fiscales a quien alquila barato. Así, dicen, volverían pisos al mercado.',
    ],
    b: [
      'Proteger al inquilino',
      'Topes en zonas tensionadas, contratos más largos, prórrogas y prohibir desahucios sin alternativa. Así, dicen, se frena la expulsión de barrios enteros.',
    ],
    note: 'En 2025 y 2026 el Congreso tumbó varios decretos de prórroga de alquileres y de moratoria de desahucios (consulta las fichas de votaciones).',
    do: [
      'Tu contrato dura al menos 5 años si el casero es un particular (7 si es una empresa), aunque firmes por uno.',
      'Durante el contrato, la subida anual está limitada por ley: no puede subirte lo que quiera.',
      'Los gastos de la inmobiliaria los paga el propietario desde 2023.',
      'Si te cuesta pagar, pide cita en servicios sociales de tu ayuntamiento antes de acumular deuda: existen ayudas de urgencia.',
    ],
  },
  {
    id: 'migracion',
    name: 'Migración y trabajo',
    col: 'var(--co)',
    one: 'España envejece y nacen pocos niños. Quienes llegan de otros países trabajan, cotizan y cubren muchos de los empleos que faltan, también en la obra que construye las viviendas que necesitamos.',
    pic: `<div class="nums"><div class="num"><b>10,29 M</b><span>residentes nacidos fuera, más del 20% (julio 2026)</span></div><div class="num"><b>3,55 M</b><span>afiliados extranjeros a la Seguridad Social (agosto)</span></div><div class="num"><b>+480.000</b><span>afiliados extranjeros en un año</span></div></div>`,
    nums: [
      ['35,4%', 'de quienes tienen 25–34 años nacieron fuera'],
      ['86,8%', 'de los afiliados extranjeros tiene contrato indefinido'],
      ['1.174.978', 'solicitudes de regularización (abril–junio 2026)'],
      ['609.737', 'admitidas a trámite al cerrar el plazo'],
    ],
    why: [
      '<b>Demografía:</b> nacen pocos niños y se jubila la generación del baby boom. Entre 2016 y 2026 la población de 25 a 34 años nacida en España cayó de 4,48 a 3,67 millones.',
      '<b>Empleo que no se cubre:</b> hostelería, cuidados, campo y construcción concentran mucha mano de obra extranjera; en el servicio doméstico es la mayoría.',
      '<b>Regularización de 2026:</b> permite trabajar con contrato a quien llevaba meses en España sin papeles; los sectores con más altas fueron hostelería, comercio, servicios administrativos y construcción (18.310 altas en obra).',
      '<b>Sin obreros no hay casas:</b> si falta vivienda porque se construye poco, hace falta gente para construirla, y buena parte de esa mano de obra viene de fuera.',
    ],
    you: 'Más cotizantes significan más dinero para pagar pensiones y paro, y más manos para cuidar a mayores, servir, cultivar y construir. El reto es que la vivienda, la sanidad y los colegios crezcan al mismo ritmo que la población: cuando no lo hacen, la presión la notan primero los barrios trabajadores, tanto quien nació aquí como quien llegó después. Y donde hay trabajo en negro, sufren los sueldos de todos. El problema no es quién viene, sino que se cumplan los convenios y que los servicios crezcan.',
    calm: [
      '<b>La inmigración no es la causa principal del precio de la vivienda.</b> Los dos motores son que se construye poco desde 2008 y que la vivienda se ha convertido en inversión. Más población aumenta la demanda, igual que la aumenta que más gente viva sola. Y el comprador extranjero que más sube los precios en la costa no es el inmigrante que viene a trabajar, sino el no residente que compra segunda residencia.',
      '<b>¿Obligan a los niños a comer halal?</b> No. Desde abril de 2026 todos los colegios deben <b>ofrecer</b> menús adaptados a convicciones religiosas o éticas (halal, vegetariano), igual que se hace con celíacos o alérgicos: es una opción para quien la pide. Los mensajes de «un colegio ha quitado el cerdo» son un bulo que vuelve cada curso. La excepción real son 12 colegios de Ceuta y Melilla donde casi todos los comensales son musulmanes (lo explicamos en «Bulos»).',
      '<b>Las cifras generales no hablan de personas concretas.</b> Tu vecina que llegó de Colombia también paga alquiler y también sufre las subidas: estáis en el mismo lado del problema.',
      '<b>Desconfía de cifras sin fuente y de vídeos virales.</b> Compara con el INE, la Seguridad Social o verificadores como Maldita o Newtral antes de compartir.',
      '<b>Criticar una política migratoria no es lo mismo que señalar a un colectivo.</b> Se puede debatir cuánta inmigración, cómo y con qué servicios, sin culpar a las personas.',
    ],
    a: [
      'Ordenar y controlar más',
      'Más control de fronteras y de la irregularidad, migración ligada a contratos en origen y temor a un «efecto llamada» por las regularizaciones. Es la línea de PP y, con más dureza, de Vox.',
    ],
    b: [
      'Integrar y regularizar',
      'Regularizar a quien ya vive y trabaja aquí para que cotice y cobre según convenio, porque la economía sumergida abarata los sueldos de todos. Es la línea de PSOE, Sumar, Podemos y sindicatos.',
    ],
    note: 'Un trabajador sin papeles no puede denunciar a quien le paga por debajo del convenio; uno regularizado sí. Por eso los sindicatos ven la regularización como una forma de proteger también los salarios de los demás. Sus críticos responden que puede atraer más llegadas irregulares.',
    do: [
      'Si trabajas con alguien en negro, recuerda que todos perdéis: sin cotizar no hay paro, baja ni pensión.',
      'Los abusos laborales (sueldos por debajo de convenio, horas sin pagar) se pueden denunciar ante la Inspección de Trabajo, también de forma anónima.',
    ],
  },
  {
    id: 'prioridad',
    name: 'Prioridad nacional',
    col: '#f2c500',
    one: 'Es la idea de que, al repartir ayudas sociales y vivienda pública, vayan primero los españoles (versión de Vox) o quien lleve más años viviendo en la zona (versión del PP). Ya está en los pactos de PP y Vox en Extremadura, Aragón y otras comunidades, y Vox la quiere para toda España.',
    pic: `<div class="nums"><div class="num"><b>Vox</b><span>«Españoles primero»: se decide por la nacionalidad</span></div><div class="num"><b>PP</b><span>«Vecinos primero»: se decide por años de empadronamiento, igual para españoles y extranjeros con papeles</span></div></div><p style="font-size:15px;margin:8px 0 0"><b>Los dos partidos firmaron el mismo texto y cada uno lo explica de una manera.</b></p>`,
    nums: [
      [
        '5 años',
        'de arraigo mínimo para pedir vivienda pública de alquiler (pactos de Extremadura y Aragón)',
      ],
      ['10 años', 'de arraigo mínimo para comprar vivienda protegida'],
      ['0', 'viviendas nuevas que crea la medida por sí sola: solo cambia el orden de la cola'],
      [
        'Arts. 13 y 14',
        'de la Constitución: igualdad ante la ley, y derechos de los extranjeros según las leyes y los tratados',
      ],
    ],
    why: [
      '<b>Qué dicen los pactos:</b> las ayudas y la vivienda protegida se darán «prioritariamente» a quien tenga un «arraigo real, duradero y verificable» con el territorio, siempre «adecuado a la legalidad vigente». En Extremadura, además, se deja fuera de las prestaciones sociales a quien no tiene papeles.',
      '<b>Dos versiones:</b> Vox la explica como «los españoles primero»; el PP, como arraigo, sin mirar la nacionalidad. En julio de 2026 llegó a los presupuestos valencianos en la versión del PP: más tiempo empadronado para pedir ayudas y vivienda pública.',
      '<b>Lo que permite la ley:</b> la Ley de Extranjería da a los extranjeros con residencia legal los mismos derechos a prestaciones que a los españoles, y la UE prohíbe discriminar a sus ciudadanos. Por eso «españoles primero» por nacionalidad tiene muy difícil encaje legal; el Gobierno ha amenazado con llevarlo al Constitucional.',
      '<b>De dónde viene el nombre:</b> «prioridad nacional» es la traducción de la <i>préférence nationale</i> del Frente Nacional francés de Le Pen, que la popularizó en los años 80 y 90.',
    ],
    you: 'La medida no construye ni una sola vivienda pública más: solo decide quién va delante en una cola que existe porque hay muy pocas. Y en la versión del arraigo, también deja atrás a españoles: el joven que se va a otra ciudad por trabajo, la familia que se muda para cuidar a un mayor, quien vuelve tras años emigrado o quien tiene que cambiar de comunidad para empezar de cero. Si cumples los años de padrón, no notarás nada; si te mudas, puedes quedarte fuera aunque lo necesites más que nadie.',
    a: [
      'A favor: «los de casa primero»',
      'Sus defensores dicen que los recursos son limitados y que es justo dar prioridad a quien lleva años aportando aquí. Abascal insiste en que es «preferencia, no exclusividad» y que hoy los españoles más necesitados están «discriminados». El PP la defiende solo como arraigo, con las mismas reglas para españoles y extranjeros con papeles.',
    ],
    b: [
      'En contra: «discrimina por el origen»',
      'Sus críticos (partidos de izquierda, el Gobierno, la Iglesia y muchos juristas) dicen que repartir ayudas según el pasaporte es discriminar por el origen, que choca con la Constitución y que convierte a los inmigrantes en culpables de la falta de vivienda. Por eso la califican de medida xenófoba.',
    ],
    note: 'No hay datos públicos que muestren que los extranjeros reciban ayudas «antes» que los españoles: los verificadores que lo han investigado no han encontrado ninguna ayuda que los favorezca. Las ayudas se dan por ingresos y situación familiar.',
    calm: [
      '<b>Que te pongan delante en la cola no hace la cola más corta.</b> Si hay 10 pisos públicos para 100 familias, cambiar el orden deja igualmente a 90 sin piso. La pregunta útil es cuántos se construyen.',
      '<b>Mira el requisito, no el nombre.</b> «Prioridad nacional» suena a «tú primero», pero lo que se aplica son años de padrón que también pueden dejarte fuera a ti.',
      '<b>Tu compañero de trabajo extranjero paga los mismos impuestos y cotiza igual que tú.</b> Dejarle sin ayudas que él también financia no sube tu sueldo ni baja tu alquiler: os divide a los dos.',
    ],
    do: [
      'Si vives en Extremadura, Aragón, la Comunidad Valenciana u otra comunidad con estos pactos, revisa los nuevos requisitos de empadronamiento antes de pedir vivienda protegida o una ayuda, y empadrónate en cuanto te mudes.',
      'Si te niegan una ayuda solo por tu nacionalidad teniendo residencia legal, puedes recurrir: pide asesoramiento a un sindicato, a un abogado de oficio o a una ONG.',
    ],
  },
  {
    id: 'vacias',
    name: 'Viviendas vacías',
    col: '#c9b8ff',
    one: 'Hay millones de casas vacías, pero casi la mitad están en pueblos sin trabajo y muchas no se pueden habitar sin reformas. En las ciudades, donde falta vivienda, hay pocas.',
    pic: `<div style="display:flex;height:52px;border-radius:10px;overflow:hidden;font-size:13px;font-weight:700"><div style="flex:1.7;background:#1d1e21;color:#fff;padding:6px 8px">Pueblos &lt;10.000 hab.<br>1,7 M</div><div style="flex:1.73;background:#6a5aa8;color:#fff;padding:6px 8px">Resto<br>1,73 M</div><div style="flex:.4;background:#f4876b;color:#1d1e21;padding:6px 4px">0,4 M</div></div><p style="font-size:15px;margin:8px 0 0"><b>De 3,8 millones de viviendas vacías, solo unas 403.000 estaban en grandes ciudades</b> (más de 250.000 habitantes). La franja coral es la parte que está donde más se necesita.</p>`,
    nums: [
      ['3,8 M', 'viviendas vacías en el último censo (INE, 2021)'],
      ['14,4%', 'del total de viviendas'],
      ['403.000', 'en grandes ciudades de más de 250.000 habitantes'],
      ['750.000', 'viviendas que faltan donde hay demanda (Banco de España, 2021–2025)'],
    ],
    why: [
      '<b>Están en la España vaciada:</b> casi la mitad en municipios de menos de 10.000 habitantes, lejos del empleo.',
      '<b>Muchas no se pueden habitar:</b> casas antiguas o en mal estado que necesitan obras que sus dueños no pueden pagar. El INE las detecta como vacías porque apenas consumen luz.',
      '<b>Algunas sí están en ciudades:</b> herencias sin repartir, pisos a la espera de venta, propietarios que temen alquilar o pisos de bancos y fondos. Es una bolsa más pequeña, pero está donde hace falta.',
      '<b>El dato es de 2021:</b> es el último censo. En las capitales las viviendas vacías se habían reducido mucho respecto a veinte años antes.',
    ],
    you: 'Cuando oigas «hay casas de sobra», es verdad en el mapa pero no en tu ciudad: una casa vacía en un pueblo de Soria no te sirve si trabajas en Barcelona. Por eso casi todos los expertos piden dos cosas a la vez: construir donde hay empleo y recuperar las vacías que sí están en las ciudades.',
    a: [
      'Construir donde hay demanda',
      'Como la mayoría de las vacías no están donde hace falta, la prioridad es liberar suelo y construir en las zonas con empleo.',
    ],
    b: [
      'Movilizar las vacías',
      'Cobrar más IBI a los pisos vacíos (la Ley de Vivienda lo permite a los ayuntamientos), ayudar a rehabilitarlos y a alquilarlos con garantías, y dar servicios a los pueblos para que vuelva a vivir gente.',
    ],
    note: 'No se excluyen: construir tarda años; recuperar vacías en ciudades es más rápido, pero da para menos viviendas.',
    do: [
      'Si heredas una casa vacía, pregunta por las ayudas de rehabilitación y por los programas públicos de alquiler de tu comunidad o ayuntamiento; algunos garantizan el cobro de la renta.',
      'Si te planteas vivir en un pueblo, muchas comunidades tienen ayudas para jóvenes y familias que se instalan en zonas rurales.',
    ],
  },
  {
    id: 'okupacion',
    name: 'Okupación',
    col: 'var(--gr)',
    one: 'Es un problema real pero mucho menos frecuente de lo que parece: en 2025 hubo 14.785 denuncias, y la mayoría son viviendas vacías, no casas donde vive alguien.',
    pic: `<div class="dots" aria-hidden="true">${[...Array(1800)].map((_, i) => `<i${i === 917 ? ' style="background:#c0392b;transform:scale(1.8)"' : ''}></i>`).join('')}</div><p style="font-size:15px;margin:8px 0 0"><b>Aprox. 1 de cada 1.800 viviendas</b> tuvo una denuncia por okupación en 2025 (cálculo propio). Cada punto es una vivienda: hay 1.800 y solo una, en rojo, okupada.</p>`,
    nums: [
      ['14.785', 'denuncias por allanamiento o usurpación en 2025 (Interior)'],
      ['−10%', 'frente a 2024 (16.426)'],
      ['≈0,06%', 'del parque de viviendas (cálculo propio)'],
      ['15 días', 'plazo de juicio rápido desde abril de 2025'],
    ],
    why: [
      '<b>Hay dos delitos distintos:</b> el <i>allanamiento de morada</i> es entrar en tu casa habitual, donde vives: es grave y la policía puede actuar de inmediato. La <i>usurpación</i> es ocupar una vivienda vacía (segunda residencia, piso de banco o de fondo, obra parada). Interior insiste en que la mayoría de casos son usurpaciones.',
      '<b>Lo que no es okupación:</b> el inquilino que deja de pagar («inquiokupación») es un impago de alquiler y va por la vía civil, más lenta.',
      '<b>Por qué crece la preocupación:</b> la cifra subió en la última década, se concentra en algunas zonas (Cataluña lidera) y cada caso genera mucha alarma en la comunidad de vecinos.',
    ],
    you: 'A una familia trabajadora le puede tocar de dos maneras: como pequeña propietaria de un piso heredado o de inversión que queda ocupado, o como familia vulnerable sin alternativa que acaba ocupando. Los grandes propietarios (bancos y fondos) suelen tener más medios legales para recuperar sus pisos que un particular.',
    extra: [
      {
        h: '¿Cuánto tarda de verdad?',
        html: `<div class="tline"><div class="tl g"><b>Al momento</b><span>Si entran en <b>tu casa</b> (aunque estés de vacaciones): allanamiento. Llama al 112 o al 091 y la policía desaloja.</span></div><div class="tl y"><b>De 15 días a 12 meses</b><span>Si ocupan una <b>vivienda vacía</b>: usurpación. Con el juicio rápido de 2025 la vista se fija en un máximo de 15 días; si el juez no lo ve claro y va por el procedimiento normal, puede ir de 3 a 12 meses.</span></div><div class="tl r"><b>De 6 a 18 meses (a veces 2 años)</b><span>Si es un <b>inquilino que deja de pagar</b>: no es okupación, es impago de alquiler y va por la vía civil, que es la lenta. La reforma de 2025 no la acelera.</span></div></div>`,
      },
      {
        h: '¿Por qué a veces tarda tanto?',
        html: `<ul><li><b>El juez no aplica el juicio rápido.</b> Puede pasar si no se sabe quién vive dentro o hay dudas sobre la propiedad; entonces va por el procedimiento normal, que tiene más pruebas y plazos.</li><li><b>El dueño es un banco o un fondo.</b> El «desahucio exprés» civil de 2018 solo lo pueden usar personas físicas, entidades sin ánimo de lucro y administraciones. Las empresas van por vías más lentas.</li><li><b>Es un inquilino que no paga.</b> Es el caso que más tarda: juicio civil de desahucio, con plazos para pagar, recursos y ejecución.</li><li><b>La familia es vulnerable.</b> Un informe de servicios sociales puede retrasar el desalojo para buscar alternativa. Entre 2020 y 2025 hubo además una suspensión extraordinaria para hogares vulnerables, que <b>nunca se aplicó a la casa donde vive un particular</b>. Desde febrero de 2026 esa suspensión general ya no está en vigor.</li><li><b>Juzgados saturados y recursos.</b> Hay muchas diferencias entre ciudades.</li></ul><p class="small" style="margin:.4em 0 0">Si te dicen «echar a un okupa tarda dos años», puede ser verdad en casos concretos (sobre todo inquilinos que no pagan), pero no es lo normal cuando ocupan tu propia casa.</p>`,
      },
      {
        h: '¿Y mientras, qué pasa con el propietario?',
        html: `<p style="margin:0 0 .5em">Mientras dura el juicio, el propietario <b>sigue pagando la hipoteca, la comunidad y el IBI</b>. A un pequeño propietario esto le puede hacer mucho daño. Lo que puede hacer:</p><ul><li><b>Actuar pronto:</b> reclamar por escrito (burofax) al primer impago y demandar a la vez el desahucio y las rentas que se deben. Si el inquilino tiene nómina o bienes, se le pueden embargar.</li><li><b>Pagar menos impuestos por lo que no cobra:</b> las rentas impagadas que se han reclamado y siguen sin cobrarse a los seis meses se pueden deducir en la renta como «saldos de dudoso cobro».</li><li><b>Prevenir antes de firmar:</b> fianza, aval bancario o un seguro de impago, que cubre las rentas y los gastos del juicio.</li><li><b>Pedir compensación</b> si el desahucio se paró por la suspensión extraordinaria de vulnerabilidad: las comunidades autónomas tenían que compensar a los propietarios afectados.</li><li><b>No tomarse la justicia por su mano:</b> cambiar la cerradura o cortar la luz o el agua puede ser delito de coacciones.</li></ul><p class="small" style="margin:.4em 0 0">Hay inquilinos que no pueden pagar porque se han quedado sin trabajo y una minoría que estafa a propósito. A los dos lados les conviene lo mismo: juzgados más rápidos y más vivienda social, para que el propietario no cargue con un problema que es de todos.</p>`,
      },
    ],
    a: [
      'Desalojo rápido y más penas',
      'Juicios rápidos (en vigor desde 2025), desalojo en 24–48 horas y endurecer las penas. Prioridad: proteger al propietario y la convivencia.',
    ],
    b: [
      'Atacar la causa',
      'Más vivienda social y alquiler asequible, movilizar los pisos vacíos de bancos y fondos y diferenciar mafias de familias sin recursos. Prioridad: que nadie llegue a ocupar por necesidad.',
    ],
    note: 'Los datos de Interior solo recogen denuncias penales; no incluyen casos resueltos por la vía civil ni los no denunciados, así que la cifra real es algo mayor.',
    do: [
      'Si entran en tu vivienda habitual, llama al 112 o al 091 de inmediato: es allanamiento y la policía puede desalojar en el momento.',
      'Si es un piso vacío, denuncia cuanto antes y no intentes entrar por la fuerza ni cortar suministros: podrías cometer tú un delito de coacciones.',
      'Si te vas a quedar sin casa, acude a servicios sociales: existen informes de vulnerabilidad que paralizan o retrasan desahucios en algunos casos.',
    ],
  },
];
