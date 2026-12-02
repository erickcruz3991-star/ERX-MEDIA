document.addEventListener('DOMContentLoaded', () => {
    // Imagen SVG integrada en Base64 como respaldo garantizado si falla una ruta local
    const IMAGEN_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://w3.org' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect fill='%23001f3f' width='800' height='450'/%3E%3Ctext fill='%2300b4d8' font-family='sans-serif' font-size='28' font-weight='bold' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EERX MEDIA - NOTICIAS%3C/text%3E%3C/svg%3E";

    const noticiasJSON = [
        {
            "id": 1,
            "categoria": "Tecnologia",
            "titulo": "DE RESPONDER PREGUNTAS A ACTUAR POR SÍ SOLA, LA NUEVA ERA DE LA INTELIGENCIA ARTIFICIAL",
            "imagen": "IMG/IA.jpg",
            "autor_foto": "Internet",
            "url": "noticia.html?id=1",
            "descripcion": `
                <p>Los agentes autónomos, los modelos ligeros en dispositivos móviles y la integración con la robótica marcan el rumbo actual de una tecnología que ya opera en el mundo físico, aunque enfrenta una creciente crisis energética</p>
                <p></p>
                <p>La inteligencia artificial ha dejado atrás su etapa inicial como una simple herramienta conversacional para consolidarse como un auténtico sistema operativo capaz de razonar, planificar y ejecutar tareas complejas. En la actualidad, el sector atraviesa su transformación más profunda: la transición de la IA que responde a la IA que actúa.</p>
                <p>El auge de los agentes autónomos</p>
                <p>El gran protagonista de este momento son los llamados agentes autónomos. A diferencia de los asistentes tradicionales que requieren instrucciones paso a paso, estos sistemas pueden interactuar con programas externos, navegar por bases de datos y completar flujos de trabajo de principio a fin con una mínima supervisión humana. En entornos corporativos y de desarrollo de software, ya operan equipos de "multiagentes" que colaboran entre sí para auditar sistemas, gestionar atención al cliente o programar aplicaciones enteras.</p>
                 <p>Competencia en el mercado y modelos más ligeros</p>
                 <p>En paralelo, la batalla comercial se intensifica. Gigantes como ChatGPT (OpenAI), Gemini (Google) y Claude (Anthropic) lideran la adopción global, con movimientos financieros clave como los preparativos de salida a bolsa en el sector. Sin embargo, el enfoque técnico ha cambiado: la carrera ya no consiste únicamente en construir modelos gigantescos, sino en desarrollar sistemas más pequeños, rápidos y económicos capaces de funcionar directamente en teléfonos y computadoras personales, reduciendo costos y consumo de recursos.</p>
                <p>Del entorno digital al mundo físico</p>
                <p>La capacidad de procesar texto, voz, imágenes y video de forma simultánea ha alcanzado su madurez comercial, impulsando el uso cotidiano del video generativo en la publicidad y el cine. No obstante, el salto más visible ocurre fuera de las pantallas. La inteligencia artificial se ha convertido en el cerebro detrás de una nueva generación de robots humanoides y vehículos autónomos, al tiempo que se consolida en hospitales y laboratorios para agilizar diagnósticos médicos y el descubrimiento de nuevos fármacos.</p>
                <p>El reto energético y la regulación</p>
                <p>Este despliegue acelerado conlleva desafíos urgentes que hoy dominan la agenda internacional. La demanda eléctrica de los centros de datos necesarios para entrenar y operar estos sistemas ha encendido las alarmas sobre su sostenibilidad, obligando a las grandes tecnológicas a buscar nuevas fuentes de energía dedicada. A ello se suma el debate global sobre la ciberseguridad, los límites legales de las decisiones automatizadas y la necesidad de establecer mecanismos claros para distinguir el contenido humano del material generado sintéticamente.</p>
                <p>Lejos de ser una promesa a mediano plazo, la inteligencia artificial se ha establecido como el nuevo motor operativo de la economía y la vida cotidiana, abriendo un escenario de enormes capacidades técnicas donde el principal desafío ya no es qué puede hacer la máquina, sino cómo gestionar su impacto en el mundo real.</p>
            `
        },
        {
            "id": 2,
            "categoria": "Salud",
            "titulo": `EL REGRESO DE UN ENEMIGO QUE CREÍAMOS VENCIDO
                       EL SARAMPIÓN VUELVE A GOLPEAR LAS AMÉRICAS
                `,
            "imagen": "IMG/SARA.jpeg",
            "autor_foto": "Internet",
            "url": "noticia.html?id=2",
            "descripcion": `
                <p>Panamericana de la Salud (OPS), el rebrote del virus y la pérdida del estatus de eliminación en varios países de la región reabren el debate sobre vacunación, vigilancia epidemiológica y confianza Tras la alerta lanzada a mediados de noviembre de 2026 por la Organización pública.</p>
                <p></p>
                <p>Durante años, la eliminación del sarampión en las Américas se celebró como uno de los mayores triunfos de la salud pública regional. Sin embargo, el escenario ha dado un giro preocupante: en noviembre de 2026, la Organización Panamericana de la Salud (OPS) encendió las alarmas ante el avance de brotes y el retroceso en el estatus de eliminación en países como Bolivia, México y Estados Unidos, un recordatorio de que ningún logro sanitario es irreversible sin constancia.</p>
                <p>El sarampión es uno de los virus más contagiosos que existen. Bastan unas horas en un espacio cerrado o el contacto con una persona infectada para que se transmita con rapidez, provocando fiebre alta, erupciones cutáneas y, en casos severos, complicaciones como neumonía, encefalitis o la muerte, especialmente en niños pequeños y poblaciones vulnerables. Que vuelva a circular con fuerza pone bajo la lupa la brecha en las coberturas de vacunación y los retrasos en la detección temprana de casos.</p>
                <p>Detrás de este retroceso confluyen factores que van mucho más allá del consultorio médico. La caída de las tasas de inmunización tras años de tensiones en los sistemas de salud, la desinformación sobre vacunas, las barreras de acceso en zonas rurales o periurbanas y la movilidad constante de personas entre ciudades y fronteras crean el terreno propicio para que el virus encuentre huéspedes susceptibles. Cuando la cobertura cae por debajo del umbral de protección comunitaria, una sola cadena de contagio puede encender brotes en cuestión de semanas.</p>
                 <p>Frente a esta situación, los especialistas insisten en que la respuesta no puede limitarse a apagar incendios cuando ya hay casos activos. Requiere campañas de vacunación sostenidas, búsqueda activa de personas no vacunadas, diagnóstico rápido en laboratorios, fortalecimiento de la atención primaria y comunicación transparente que combata los rumores con evidencia clara. La salud de un país depende también de lo que ocurre al otro lado de la frontera: un brote local puede convertirse rápidamente en un desafío regional.</p>
                 <p>El regreso del sarampión en las Américas es más que una noticia epidemiológica de noviembre de 2026: es una señal de advertencia sobre el costo de bajar la guardia frente a enfermedades que ya sabíamos cómo prevenir. Recuperar el terreno perdido exige voluntad política, sistemas de salud firmes y un compromiso compartido para que ninguna niña o niño quede desprotegido ante un virus que no da tregua.</p>
            `
        },
        {
            "id": 3,
            "categoria": "Política",
            "titulo": `NAYIB BUKELE OFICIALIZA SU CANDIDATURA 
                       PARA UN TERCER MANDATO PRESIDENCIAL 
                       EN EL SALVADOR
                       `,
            "imagen": "IMG/buke.jpeg",
            "autor_foto": "Internet",
            "url": "noticia.html?id=3",
            "descripcion":  ` 
                            <p>Arropado por miles de simpatizantes ante el Tribunal Supremo Electoral, el mandatario busca gobernar por seis años más a partir de 2027, tras una reforma constitucional que habilitó la reelección indefinida y acortó su actual gestión.</p>
                            <p>El presidente de El Salvador, Nayib Bukele, inscribió formalmente su candidatura junto al vicepresidente Félix Ulloa para competir por un tercer período consecutivo en las elecciones generales del 28 de febrero de 2027. Ante unos 3.000 seguidores congregados en las afueras del Tribunal Supremo Electoral (TSE) en San Salvador, el gobernante proclamó que su proyecto político no retrocederá y aseguró que "El Salvador no va a volver al pasado".</p>
                            <p>La postulación se concreta gracias a la reforma constitucional aprobada por la Asamblea Legislativa, dominada por el oficialista Nuevas Ideas, el 31 de julio de 2025. Dicha modificación no solo permitió la reelección presidencial indefinida y eliminó la segunda vuelta electoral, sino que amplió los futuros períodos presidenciales de cinco a seis años y adelantó los comicios de 2029 a 2027 para unificar las votaciones presidenciales, legislativas y municipales.</p>
                            <p>Bukele llega a esta contienda respaldado por una aprobación cercana al 80%, impulsada principalmente por la drástica caída de los homicidios tras casi cinco años de régimen de excepción. Durante su discurso, defendió la apertura democrática del proceso señalando que existen 11 partidos habilitados para competir y recordó a sus bases que "nadie gana con las encuestas", llamándolos a acudir masivamente a las urnas.</p>
                            <p>No obstante, el nuevo intento reeleccionista reaviva los cuestionamientos internos e internacionales sobre la concentración de poder en el Ejecutivo y el deterioro de las garantías institucionales. Paralelamente, diversos análisis y reportes de organismos internacionales advierten que el mayor desafío para su administración reside en el frente económico y fiscal: el encarecimiento de la canasta básica, que absorbe cerca del 66% del salario mínimo de 408 dólares, y el creciente peso del servicio de la deuda pública sobre el presupuesto destinado a salud y educación.</p>
                            <p>Con el trámite cumplido ante el ente electoral, Bukele da el banderazo oficial a una campaña en la que buscará consolidar su hegemonía política hasta 2033, enfrentando el doble reto de sostener sus resultados en seguridad mientras responde a las crecientes demandas económicas de la población salvadoreña.</p>
            `
        },
        {
            "id": 4,
            "categoria": "Política",
            "titulo": "GIRO HISTÓRICO EN ESPAÑA: LA DERECHA GANA LAS ELECCIONES",
            "imagen": "IMG/españa.jpeg",
            "autor_foto": "Internet",
            "url": "noticia.html?id=4",
            "descripcion": `
                <p>Con una participación cercana al 80 % del censo electoral en los comicios del 29 de noviembre, el Partido Popular (PP) de Núñez Feijóo y Vox suman 186 escaños en el Congreso, poniendo fin a la etapa de Pedro Sánchez en La Moncloa.</p>
                <p></p>
                <p>Madrid, España. Inicia un nuevo ciclo político tras las elecciones generales celebradas este 29 de noviembre, en las que el bloque de la derecha logró imponerse con claridad. El Partido Popular (PP), liderado por Alberto Núñez Feijóo, se consolidó como la fuerza más votada con el 32,53 % de los sufragios y 132 diputados. Sumados a los 52 escaños obtenidos por Vox (16,10 % de los votos), la derecha alcanza una holgada mayoría absoluta en el Congreso de los Diputados (situada en 176 asientos).</p>
                <p>Con este resultado, Alberto Núñez Feijóo queda en posición de convertirse en el próximo presidente del Gobierno de España, tras encabezar una campaña centrada en la gestión económica, la política migratoria y la renovación institucional. Tras conocerse el escrutinio y la derrota del Partido Socialista Obrero Español (PSOE), que quedó en segundo lugar con 116 escaños, el presidente saliente Pedro Sánchez anunció su dimisión como secretario general de la formación socialista.</p>
                <p>Aunque la victoria en las urnas posiciona a Núñez Feijóo como el sucesor al frente del Ejecutivo, el dirigente gallego deberá ahora iniciar la ronda de contactos parlamentarios y negociaciones con Vox para asegurar los apoyos necesarios en la sesión de investidura que dará inicio a la XVI Legislatura.</p>
                 <p></p>
                 <p></p>
            `
        },
        {
            "id": 5,
            "categoria": "Cultura",
            "titulo": "CULTURA BOLIVIANA EN MÉXICO, UNA CELEBRACIÓN DE VIDA Y MUERTE",
            "imagen": "IMG/catri.jpeg",
            "autor_foto": "Internet",
            "url": "noticia.html?id=5",
            "descripcion": `
                <p>Bolivia deslumbró en el Desfile de Catrinas 2026 en Ciudad de México con sus trajes folklóricos, danzas patrimoniales y cultura para unir tradiciones y hermandad latinoamericana.</p>
                <p>Ciudad de México, en una vibrante mezcla cultural y hermandad latinoamericana, la riqueza de las tradiciones bolivianas se hizo presente en el corazón de México durante el Desfile de Catrinas 2026. A lo largo de las principales avenidas capitalinas, el paso de la delegación andina aportó una fuerza visual y sonora que dialogó de manera orgánica con la mística del Día de Muertos.</p>
                <p>Participantes vestidos con coloridos trajes folklóricos, entre los que destacaron los imponentes bordados de la morenada, los aguayos multicolores y las monteras del tinku, junto a caracterizaciones inspiradas en la icónica Catrina cautivaron al público asistente. De esta manera, lograron fusionar la riqueza, elegancia y vestimentas típicas de Bolivia con uno de los emblemas más representativos de la cultura mexicana.</p>
                <p>Al compás de matracas, zampoñas y percusiones tradicionales, la comparsa transformó el recorrido en un espacio de memoria viva. Este encuentro artístico sirvió como un puente simbólico entre la festividad boliviana de Todos Santos y el culto mexicano a los difuntos, demostrando que ambas cosmovisiones comparten la esencia de celebrar la vida, honrar a los ancestros y estrechar los lazos de amistad entre ambas naciones a través del arte y el folclore.</p>
                <p>La destacada participación de la delegación boliviana en este evento reafirma cómo las expresiones culturales tradicionales trascienden fronteras, consolidándose como auténticos vehículos de integración, respeto mutuo y celebración compartida de nuestra identidad latinoamericana.</p>
                
            `
        },
        {
            "id": 6,
            "categoria": "Política",
            "titulo": "BOLIVIA PARALIZADA EN EL SEGUNDO DÍA DE PARO POR EL DIÉSEL",
            "imagen": "IMG/diesel.jpeg",
            "autor_foto": "Internet",
            "url": "noticia.html?id=6",
            "descripcion": `
                <p>Fracasa el diálogo en La Paz entre el Gobierno y los choferes; el Ejecutivo ratifica la vigencia del Decreto Supremo 5716 mientras el sector del transporte mantiene la medida indefinida.</p>
                <p>La Paz, 1 de diciembre de 2026. La segunda jornada del paro indefinido convocado por la Confederación Nacional de Choferes de Bolivia mantuvo paralizado el servicio de transporte público e interdepartamental en gran parte del país, luego de que este martes fracasara un nuevo intento de diálogo en la ciudad de La Paz entre los dirigentes del sector y autoridades del Órgano Ejecutivo. </p>
                <p>La reunión, convocada a las 13:00 horas por el ministro de Obras Públicas, Mauricio Zamora, y que contó con la participación de los ministros de Hidrocarburos, Marcelo Blanco, y de Economía, Christian Morales, se rompió apenas media hora después de iniciada. Los representantes del autotransporte condicionaron cualquier negociación a la abrogación total del Decreto Supremo 5716 promulgado en septiembre de 2026 y a la anulación de las resoluciones de la Agencia Nacional de Hidrocarburos (ANH), exigiendo que el litro de diésel retorne a un precio fijo de Bs 17,95.  </p>
                <p>Por su parte, el Gobierno rechazó de plano modificar la normativa. El ministro Marcelo Blanco fue enfático al señalar que “el decreto no se toca, se queda tal cual está”, defendiendo el esquema de precios variables basado en una banda de ajuste del 5% según cotizaciones internacionales. Blanco argumentó que mantener precios fijos subvencionados resulta insostenible para las arcas fiscales y fomenta el contrabando de carburantes hacia países vecinos.  </p>
                <p>Desde el Ejecutivo también cuestionaron la continuidad de la medida de presión, recordando que la ANH aplicó recientemente un ajuste a la baja que redujo el costo del diésel de Bs 20,57 a Bs 18,86 por litro. Mientras el ministro Christian Morales anunció que se cuantifican las pérdidas económicas ocasionadas por las dos jornadas de protesta, el Gobierno advirtió que la Autoridad de Regulación y Fiscalización de Telecomunicaciones y Transportes (ATT) evaluará sanciones, incluido el retiro de licencias de operación, contra quienes suspendan el servicio público.  </p>
                <p>Con las posturas irreconciliables tras la ruptura de la mesa de diálogo, la dirigencia del autotransporte ratificó que el paro indefinido continuará en las calles, prolongando la incertidumbre sobre la movilidad ciudadana y el abastecimiento de mercancías en todo el territorio nacional.</p>
            `
        }
    ];

    window.todasLasNoticias = noticiasJSON;

    configurarTema();
    renderNoticias(noticiasJSON, IMAGEN_FALLBACK);
    cargarDetalleNoticia(noticiasJSON, IMAGEN_FALLBACK);
    inicializarPrompter(noticiasJSON);
    inicializarFiltros(IMAGEN_FALLBACK);
});

function renderNoticias(noticias, fallback) {
    const container = document.getElementById('news-container');
    if (!container) return;

    if (noticias.length === 0) {
        container.innerHTML = '<p style="padding: 20px; text-align: center; width: 100%;">No hay noticias disponibles en este momento.</p>';
        return;
    }

    container.innerHTML = noticias.map(item => `
        <article class="news-card" data-id="${item.id}" onclick="window.location.href='${item.url}'">
            <div class="image-wrapper">
                <img class="news-image" src="${item.imagen}" alt="${item.categoria}" onerror="this.onerror=null; this.src='${fallback}';">
                <small class="foto-autor">Foto: ${item.autor_foto || 'Redacción'}</small>
            </div>
            <div class="news-content">
                <span class="news-category">${item.categoria}</span>
                <h3 class="news-title">${item.titulo}</h3>
            </div>
        </article>
    `).join('');

    activarEfectoOpacidad();
}

function cargarDetalleNoticia(noticias, fallback) {
    const tituloEl = document.querySelector('.noticia-detalle-container h1');
    if (!tituloEl) return;

    const params = new URLSearchParams(window.location.search);
    const idNoticia = parseInt(params.get('id'), 10);
    const noticia = noticias.find(n => n.id === idNoticia);

    if (noticia) {
        document.title = `${noticia.titulo} - EcoNews`;
        tituloEl.innerText = noticia.titulo;
        
        const catEl = document.querySelector('.news-category');
        if (catEl) catEl.innerText = noticia.categoria;

        const imgEl = document.querySelector('.detalle-imagen');
        if (imgEl) {
            imgEl.src = noticia.imagen;
            imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = fallback; };
        }

        const autorEl = document.querySelector('.foto-autor');
        if (autorEl) autorEl.innerText = `Foto por: ${noticia.autor_foto || 'Redacción'}`;

        const textoEl = document.querySelector('.detalle-texto');
        if (textoEl) textoEl.innerHTML = noticia.descripcion;
    } else {
        tituloEl.innerText = "Noticia no encontrada";
        const textoEl = document.querySelector('.detalle-texto');
        if (textoEl) textoEl.innerHTML = "<p>El artículo solicitado no existe o fue movido.</p>";
    }
}

function inicializarFiltros(fallback) {
    const enlacesMenu = document.querySelectorAll('.nav-menu .nav-item a');
    const normalizarTexto = (texto) => 
        texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    enlacesMenu.forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            const categoriaAttr = enlace.getAttribute('data-categoria');
            if (!categoriaAttr) return;
            
            e.preventDefault();
            const categoriaSeleccionada = normalizarTexto(categoriaAttr);
            const filtradas = categoriaSeleccionada === 'todos'
                ? window.todasLasNoticias
                : window.todasLasNoticias.filter(n => normalizarTexto(n.categoria) === categoriaSeleccionada);

            renderNoticias(filtradas, fallback);
        });
    });
}

function activarEfectoOpacidad() {
    const cards = document.querySelectorAll('.news-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            cards.forEach(c => { if (c !== card) c.style.opacity = '0.35'; });
        });
        card.addEventListener('mouseleave', () => {
            cards.forEach(c => c.style.opacity = '1');
        });
    });
}

function inicializarPrompter(noticias) {
    const prompterTicker = document.getElementById('prompter-ticker');
    const toggleBtn = document.getElementById('prompter-toggle-btn');
    if (!prompterTicker) return;

    prompterTicker.innerHTML = noticias
        .map(item => `🔴 ${item.categoria.toUpperCase()}: ${item.titulo}`)
        .join('          ');
if (toggleBtn) {
toggleBtn.addEventListener('click', (e) => {
e.stopPropagation();
prompterTicker.classList.toggle('paused');
toggleBtn.innerText = prompterTicker.classList.contains('paused') ? "▶️" : "⏸️";
});
}
}
function configurarTema() {
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;
if (!toggleBtn) return;
const icon = toggleBtn.querySelector('.btn-icon');
const temaGuardado = localStorage.getItem('econews-theme');
if (temaGuardado === 'light') {
body.classList.replace('theme-dark', 'theme-light');
if (icon) icon.innerText = "🌙";
}
toggleBtn.addEventListener('click', () => {
const esOscuro = body.classList.contains('theme-dark');
body.classList.toggle('theme-dark', !esOscuro);
body.classList.toggle('theme-light', esOscuro);
if (icon) icon.innerText = esOscuro ? "🌙" : "☀️";
localStorage.setItem('econews-theme', esOscuro ? 'light' : 'dark');
});
}