// Funciones para optimizar el modo oración sin distracciones

    // Declaración de variables
    let pasoCoronilla = 0;
    let coronillaActual = null;
    let secuenciaActual = null;
    let diaActual = 0;
    // Pantalla siempre encendida
    let wakeLock = null;
    // Preferencia y estado de las solicitudes de modo sin distracciones.
    const CLAVE_MODO_SIN_DISTRACCIONES = "modoSinDistracciones";
    let sesionModoOracion = 0;
    let modoWebSolicitado = false;
    // Novenas ocultas
    let tapCount = 0;
    let tapTimer = null;
    // Botón de retroceso físico
    let ultimoBackPress = 0;

    // ¿App nativa (Android/Capacitor) o versión web?
    const esAppNativa = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

    // Marca el body para poder aplicar estilos distintos según la plataforma
        if (esAppNativa) {
            document.body.classList.add('app-nativa');
            const { App } = Capacitor.Plugins;
            App.addListener('backButton', () => {

            if (coronillaActual?.recorrido) {
                salirCoronilla();
                return;
            }
        // Si está rezando, salimos de esa pantalla y volvemos al menú
            if (secuenciaActual || coronillaActual) {
                salirModoOracion();
                coronillaActual = null;
                secuenciaActual = null;
                mostrarInicio();
                return;
            }
            const contenedor = document.querySelector('.container');
            if (['contacto', 'flujo-novena', 'privacidad'].includes(contenedor?.dataset.pantalla)) {
                mostrarOpciones();
                return;
            }
            const enInicio = contenedor && contenedor.dataset.pantalla === 'inicio';
            if (enInicio) {
                const ahora = Date.now();
                if (ahora - ultimoBackPress < 2000) {
                    App.exitApp();
                } else {
                    ultimoBackPress = ahora;
                    mostrarAvisoSalir();
                }
            return;
            }

        // Cualquier otra pantalla → volvemos al menú principal
            mostrarInicio();
            });
        }
           
    //Iniciar aplicación
    const app = document.getElementById("app");
    const VERSION_APP = "3.0.1";
    const historialNovedades = {
        "2.0.0": [
            "Nueva pantalla de \"Contáctanos\" para enviarnos sus sugerencias, novenas nuevas que le gustaría ver, o errores que encuentre.",
            "El modo oración ahora oculta también la barra inferior del móvil y silencia las notificaciones mientras reza.",
            "El botón Atrás del teléfono ya funciona como se espera: le lleva al menú principal, y con doble pulsación puede salir de la app.",
            "Pequeñas correcciones de texto y de tamaño de letra."
        ],
        "2.0.1": [
            "Hemos corregido numerosos fallos y mejorado el diseño",
            "Hemos añadido nuevas novenas: Para pedir la Castidad, al Padre Pío y a Santa Teresa",
            "Nueva opción de contacto para avisar de errores o mandar sugerencias, disponible ahora en Opciones"
        ],
        "3.0.1": [
            "Puedes controlar el modo sin distracciones y consultar la política de privacidad desde Ajustes."
        ],
        "3.0.0": [
            "¡Nueva versión de Mis Novenas!",
            `Cambios en el sistema
                <ol>
                    <li>Hemos eliminado la franja blanca que aparecía en el modo oración.</li>
                    <li>Hemos añadido la opción «Novenas Favoritas».</li>
                    <li>Hemos creado una nueva sección de Ajustes.</li>
                    <li>Desde Ajustes puedes elegir si quieres incluir coronillas, letanías y oraciones al rezar las novenas.</li>
                    <li>También puedes cambiar el tamaño de la letra.</li>
                    <li>Hemos actualizado el icono de los recordatorios (solo en la app de Android).</li>
                </ol>`,
            "Hemos añadido la opción de rezar el Rosario, con lecturas y meditaciones para un rosario sosegado.",
            `Nuevas novenas
                <ol>
                    <li>Al arcángel San Miguel.</li>
                    <li>A Nuestra Señora del Rosario.</li>
                    <li>Novena de Adviento.</li>
                </ol>`,
            "Por último, hemos corregido fallos y erratas de la versión anterior.",
            "Atento a las novedades, porque, si Dios quiere, pronto estaremos en Google Play."
        ]

    };
    // Novedades que solo se muestran en la versión web
    const historialNovedadesWeb = {
        "2.0.1": [
            "Además de esta versión web, existe una aplicación para móviles Android, con disponibilidad offline y recordatorios diarios para no olvidar la oración o programar el inicio de la novena en la fecha oficial.", 
            "Los recordatorios solo funcionan en la aplicación, por lo que han sido eliminados de la versión web.",
            "Por ahora la aplicación no está disponible en la Play Store. Si desea instalarla, pídala con el botón del sobre (sección contáctanos) y se la enviaremos gratis."
        ],
        "3.0.0": [
            "Los recordatorios están disponibles únicamente en la app de Android."
        ]
    };
    const tamanosLetra = { pequeno: 0.9, normal: 1, grande: 1.15, muyGrande: 1.3 };
    const opcionesFlujoNovena = [
        { tipo: "coronilla", etiqueta: "Coronilla", activadaPorDefecto: true },
        { tipo: "letanias", etiqueta: "Letanías", activadaPorDefecto: true },
        { tipo: "oracion", etiqueta: "Oración", activadaPorDefecto: false }
    ];
    const tamanoGuardado = localStorage.getItem("tamanoLetra");
    let tamanoLetra = Object.hasOwn(tamanosLetra, tamanoGuardado) ? tamanoGuardado : "normal";
    aplicarTamanoLetra();
    iniciarApp();

    async function activarPantalla(){
    try{
        wakeLock = await navigator.wakeLock.request('screen');
    }
    catch(e){
        console.log("No se pudo activar wake lock");
    }
    }
    // Modo Oración (sin distracciones)
    // La preferencia de la app es independiente del permiso de Android.
    function usarModoSinDistracciones(){
        return localStorage.getItem(CLAVE_MODO_SIN_DISTRACCIONES) !== "false";
    }

    async function entrarModoOracion(){
        activarPantalla();
        const sesion = ++sesionModoOracion;
        if (!usarModoSinDistracciones()) return;

        if (esAppNativa) {
            const { ModoInmersivo } = Capacitor.Plugins;
            await ModoInmersivo.activar();
            const permiso = await ModoInmersivo.tienePermisoNoMolestar();
            // Una respuesta tardía del puente no debe mostrar el aviso al salir.
            if (sesion === sesionModoOracion && !permiso.concedido && !localStorage.getItem("avisoNoMolestar")) {
                localStorage.setItem("avisoNoMolestar", "true");
                const quiere = confirm("Para que no le interrumpan mensajes mientras reza, la app puede activar el No Molestar del teléfono. ¿Quiere concederle permiso ahora?");
                if (quiere) await gestionarAccesoNoMolestar();
            }
        } else if (document.documentElement.requestFullscreen) {
            modoWebSolicitado = true;
            await document.documentElement.requestFullscreen().catch(() => {});
            if (sesion !== sesionModoOracion && document.fullscreenElement && !modoWebSolicitado) {
                document.exitFullscreen().catch(() => {});
            }
        }
    }

    // Al salir se invalida la solicitud pendiente de pantalla completa o del aviso.
    function salirModoOracion(){
        sesionModoOracion++;
        modoWebSolicitado = false;
        if (esAppNativa) {
            Capacitor.Plugins.ModoInmersivo.desactivar();
        } else if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
    }    
// Cartel de actualizaciones
    function iniciarApp(){
        const versionGuardada = localStorage.getItem("ultimaVersionVista");
        if(!versionGuardada){
            const esUsuarioExistente = localStorage.length > 0;
            if(esUsuarioExistente){
                mostrarNovedades();
            } else {
                mostrarBienvenida();
            }
            return;
        }
        if(versionGuardada !== VERSION_APP){
            mostrarNovedades();
            return;
        }
        mostrarInicio();
    }
    
    function mostrarNovedades(){
        let cambios = historialNovedades[VERSION_APP] || [];
        if(!esAppNativa){
            cambios = cambios.concat(historialNovedadesWeb[VERSION_APP] || []);
        }
        const lista = cambios.map(c => `<li style="margin-bottom:10px;">${c}</li>`).join('');        setBackground('Portada1.jpg');
        app.innerHTML = `
            <div class="container">
                <h1>¡Nueva versión de Mis Novenas!</h1>
                <ul style="text-align:left; color:white; margin: 0 auto 20px; max-width: 90%; padding-left: 20px;">
                    ${lista}
                </ul>
                <button onclick="cerrarPantallaInicial()">Entendido</button>
            </div>
            `;
    }

    function mostrarBienvenida(){
        setBackground('Portada1.jpg');
        app.innerHTML = `
            <div class="container">
                <h1>Bienvenido a Mis Novenas</h1>
                <p style="color:white; text-align:justify; white-space: pre-line; margin-bottom:20px;">
                    Esta aplicación ha sido creada para ayudarte a rezar y a crecer en el amor al Señor. Por eso, no encontrarás anuncios ni pagos obligatorios.

                    Su funcionamiento es sencillo: escoge una novena de la lista y comienza a rezar. Podrás seguir la novena día a día, avanzando por las distintas oraciones y meditaciones, y, cuando corresponda, rezar también la coronilla, las letanías u otras oraciones asociadas.

                    Además, puedes programar recordatorios para no olvidarte de la oración, eligiendo tú mismo la fecha de inicio o siguiendo el día oficial en que comienza cada novena.

                    He procurado que la aplicación sea sencilla e intuitiva. Aun así, si tienes alguna duda, sugerencia o incluso quieres proponer una nueva novena, puedes enviar un mensaje desde «Contáctanos» en Opciones.

                    Espero que esta aplicación te ayude a perseverar en la oración y a acercarte cada día un poco más al Señor.

                    Y, por supuesto, <strong>¡no te olvides de rezar al menos un Padre Nuestro por mí!</strong>
                </p>
                <button onclick="cerrarPantallaInicial()">Empezar</button>
            </div>
            `;
    }

    function cerrarPantallaInicial(){
        localStorage.setItem("ultimaVersionVista", VERSION_APP);
        mostrarInicio();
    }

    // Función Salir
    function salir(){
        salirModoOracion();
        secuenciaActual = null;
        mostrarInicio();
    }

// Optimización de imagenes
function setBackground(imagen, respaldo) {
    document.body.style.backgroundImage = respaldo ? `url('${imagen}'), url('${respaldo}')` : `url('${imagen}')`;
    document.body.style.backgroundSize = esAppNativa ? "cover" : "contain";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundColor = "#000";
}
// Aviso para salir de la app
    function mostrarAvisoSalir(){
        const aviso = document.createElement('div');
        aviso.className = 'aviso-salir';
        aviso.textContent = 'Pulsa Atrás otra vez para salir';
        document.body.appendChild(aviso);
        setTimeout(() => aviso.remove(), 1800);
    }
// Novenas ocultas - detección de 5 toques en el título
function contarToque(){
    tapCount++;
    clearTimeout(tapTimer);
    if(tapCount >= 5){
        tapCount = 0;
        const yaDesbloqueado = localStorage.getItem("novenasOcultas") === "true";
        if(yaDesbloqueado){
            localStorage.removeItem("novenasOcultas");
            alert("Novenas especiales bloqueadas.");
        } else {
            localStorage.setItem("novenasOcultas", "true");
            alert("✨ Novenas especiales desbloqueadas.");
        }
        mostrarInicio();
        return;
    }
    tapTimer = setTimeout(() => { tapCount = 0; }, 2000);
}

// Pantalla inicial
function mostrarInicio(){
    
    let contenido = `
    <div class="container" data-pantalla="inicio">
        <h1 onclick="contarToque()" style="cursor:pointer;">Novenas</h1>
        <button onclick="mostrarLista()">Lista de novenas</button>
        <button onclick="mostrarMenuRosario()">Rezar el Rosario</button>
    `;

    if (obtenerFavoritasVisibles().length) {
        contenido += `<button onclick="mostrarLista(true)">Novenas favoritas</button>`;
    }

    const enCurso = novenasEnCurso();

    if(enCurso.length === 1){
        // Solo una novena en curso → botón directo
        contenido += `<button onclick="rezarNovena('${enCurso[0].id}')">
                        Seguir rezando la novena: ${enCurso[0].nombre} (día ${enCurso[0].dia})
                      </button>`;
    } else if(enCurso.length > 1){
        // Varias novenas → mostrar lista de novenas en curso
        contenido += `<button onclick="mostrarNovenasEnCurso()">Mis novenas en curso</button>`;
    }
    contenido += `</div>`;
    contenido += `<button class="boton-opciones" onclick="mostrarOpciones()" title="Opciones" aria-label="Opciones">&#9881;&#65038;</button>`;
    app.innerHTML = contenido;
    setBackground('Portada1.jpg');
}

// Lista de novenas
function obtenerNovenasVisibles(){
    const desbloqueado = localStorage.getItem("novenasOcultas") === "true";
    return novenas.filter(novena => !novena.oculta || desbloqueado);
}

function esFavorita(id){
    return localStorage.getItem(`novenaFavorita_${id}`) === "true";
}

function obtenerFavoritasVisibles(){
    return obtenerNovenasVisibles().filter(novena => esFavorita(novena.id));
}

function alternarFavorita(id, boton, soloFavoritas){
    const marcada = !esFavorita(id);
    const clave = `novenaFavorita_${id}`;
    if (marcada) {
        localStorage.setItem(clave, "true");
    } else {
        localStorage.removeItem(clave);
    }

    if (soloFavoritas && !marcada) {
        const fila = boton.closest(".fila-novena");
        const siguienteFila = fila.nextElementSibling || fila.previousElementSibling;
        if (siguienteFila) {
            siguienteFila.querySelector(".boton-favorita").focus();
            fila.remove();
        } else {
            mostrarLista(true);
            app.querySelector(".pie-fijo button").focus();
        }
        return;
    }
    boton.setAttribute("aria-pressed", String(marcada));
    boton.textContent = marcada ? "♥" : "♡";
}

function mostrarLista(soloFavoritas = false){
    const visibles = soloFavoritas ? obtenerFavoritasVisibles() : obtenerNovenasVisibles();
    const botones = visibles.map(novena => {
        const marcada = esFavorita(novena.id);
        return `
            <div class="fila-novena">
                <button onclick="abrirNovena('${novena.id}', ${soloFavoritas})">${novena.nombre}</button>
                <button class="boton-favorita" aria-label="Favorita: novena ${novena.nombre}"
                    aria-pressed="${marcada}" onclick="alternarFavorita('${novena.id}', this, ${soloFavoritas})">
                    ${marcada ? "♥" : "♡"}
                </button>
            </div>`;
    }).join("");
    const aviso = !soloFavoritas && localStorage.getItem("novenasOcultas") === "true"
        ? `<p style="color:#ffd700; font-size:0.85em; margin-bottom:8px;"> Novenas en desarrollo visibles</p>`
        : "";
    app.innerHTML = `
        <div class="container scroll-interno">
            <div class="cabecera-fija">
                <h1>${soloFavoritas ? "Novenas favoritas" : "Lista de novenas"}</h1>
                ${aviso}
            </div>
            <div class="cuerpo-scroll">
                ${botones || "<p>Aún no tienes novenas favoritas.</p>"}
            </div>
            <div class="pie-fijo">
                <button onclick="mostrarInicio()">Volver</button>
            </div>
        </div>
        `;
    setBackground('Portada1.jpg');
}

// --------------------
// REZAR CORONILLA
// --------------------

    function obtenerGrupoRosarioDelDia(){
        const dia = new Date().getDay();
        return Rosario.find(grupo => grupo.dias.includes(dia));
    }

    function mostrarMenuRosario(){
        const grupoDelDia = obtenerGrupoRosarioDelDia();
        const botonGrupo = (grupo, etiqueta) => grupoRosarioDisponible(grupo)
            ? `<button onclick="rezarRosario('${grupo.id}')">${etiqueta}</button>`
            : `<button disabled>${etiqueta} (próximamente)</button>`;
        setBackground('Portada1.jpg');
        app.innerHTML = `
            <div class="container">
                <h1>Rezar el Rosario</h1>
                ${grupoDelDia ? botonGrupo(grupoDelDia, `Rosario del día · ${grupoDelDia.nombre}`) : ""}
                <h2>Escoger los misterios</h2>
                ${Rosario.map(grupo => botonGrupo(grupo, grupo.nombre)).join("")}
                ${esAppNativa ? '<button onclick="programarRecordatorio(\'rosario\', true)">Recordatorio diario</button>' : ""}
                <button onclick="mostrarInicio()">Volver</button>
            </div>`;
    }

    function grupoRosarioDisponible(grupo){
        const misterios = grupo.recorrido.filter(paso => typeof paso === "object");
        return misterios.length === 5 && misterios.every(({ titulo, texto }) =>
            titulo?.trim() && texto?.trim() && texto.trim() !== "Rellenar"
        );
    }

    function rezarRosario(id){
        const grupo = Rosario.find(grupo => grupo.id === id);
        if (grupo && grupoRosarioDisponible(grupo)) rezarCoronilla(grupo);
    }

    function obtenerPasosCoronilla(origen){
        // El rosario integrado conserva los misterios del día en que se abrió el flujo.
        const paso = secuenciaActual?.pasos[secuenciaActual.indice];
        if (secuenciaActual?.id === origen && paso?.recorrido) return paso.recorrido;
        if (secuenciaActual?.id === origen && paso?.coronilla) return paso.coronilla;
        return origen?.recorrido ?? origen?.pasos ?? contenidoNovenas[origen]?.coronilla;
    }

    function rezarCoronilla(origen){
        // El acceso directo de la Virgen del Rosario abre el rosario habitual del día.
        if (contenidoNovenas[origen]?.rosarioDelDia) {
            rezarRosario(obtenerGrupoRosarioDelDia()?.id);
            return;
        }
        const data = contenidoNovenas[origen];
        if (data?.novena?.[0]?.coronilla) {
            const hoy = new Date();
            const diaLiturgico = hoy.getMonth() === 11 ? hoy.getDate() - 16 : 0;
            const dia = localStorage.getItem("inicioNovena_" + origen)
                ? calcularDiaNovena(origen)
                : (data.novena[diaLiturgico - 1] ? diaLiturgico : 1);
            origen = { id: origen, pasos: data.novena[dia - 1].coronilla };
        }
        if (!obtenerPasosCoronilla(origen)?.length) {
            alert("Esta novena no tiene coronilla disponible");
            return;
        }
        coronillaActual = origen;
        pasoCoronilla = 0;
        if (origen.recorrido) setBackground(origen.imagen, 'Portada1.jpg');
        entrarModoOracion();
        mostrarPasoCoronilla();
    }

    function salirCoronilla(){
        if (secuenciaActual) {
            salirFlujoNovena();
            return;
        }
        const eraRosario = Boolean(coronillaActual?.recorrido);
        coronillaActual = null;
        secuenciaActual = null;
        salirModoOracion();
        if (eraRosario) mostrarMenuRosario();
        else mostrarInicio();
    }

    function mostrarPasoCoronilla(){
    const pasos = obtenerPasosCoronilla(coronillaActual);
    if(!pasos){
        alert("No hay pasos en esta coronilla");
        return;
    }
    const paso = pasos[pasoCoronilla];
    const { titulo, texto } = typeof paso === "string" ? { texto: paso } : paso;
    const esRosario = Boolean(coronillaActual.recorrido);
    let contador = "";
    let puntos = "";
    let numActual = 0;
    let i = pasoCoronilla;
    while(i >= 0 && pasos[i] === paso) { numActual++; i--; }
    let j = pasoCoronilla + 1;
    while(j < pasos.length && pasos[j] === paso) { j++; }
    let totalRepeticiones = numActual + (j - (pasoCoronilla + 1));
    if(totalRepeticiones > 1) {
        contador = `Repetición ${numActual} de ${totalRepeticiones}`;
        for(let k = 1; k <= totalRepeticiones; k++){
            puntos += (k <= numActual) ? "● " : "○ ";
        }
    }
    const contenedorExistente = document.querySelector('.texto-coronilla');
    if(!titulo && contenedorExistente && !document.querySelector('.titulo-coronilla') &&
        contenedorExistente.textContent.trim() === texto.trim() &&
        (!esRosario || totalRepeticiones > 1)){
        document.querySelector('.contador').textContent = contador;
        document.querySelector('.rosario').textContent = puntos;
        return;
    }
    app.innerHTML = `
        <div class="container scroll-interno">
            <div class="cabecera-fija">
                ${titulo ? `<h3 class="titulo-coronilla">${titulo}</h3>` : ""}
                <div class="contador">${contador}</div>
                <div class="rosario">${puntos}</div>
            </div>
            <div class="cuerpo-scroll">
                <div class="texto-coronilla">${texto}</div>
            </div>
            <div class="pie-fijo botones">
                <button onclick="anterior()">Anterior</button>
                <button onclick="siguientePasoCoronilla()">${esRosario && pasoCoronilla === pasos.length - 1 ? "Terminar" : "Continuar"}</button>
                <button onclick="salirCoronilla()">Salir</button>
            </div>
        </div>
        `;
}

    function siguientePasoCoronilla(){
        const pasos = obtenerPasosCoronilla(coronillaActual);
        if (!pasos) return;
        if(pasoCoronilla < pasos.length - 1){
            pasoCoronilla++;
            mostrarPasoCoronilla();
        } else if (coronillaActual.recorrido) {
            salirCoronilla();
        } else {
            if(secuenciaActual){
                siguientePaso();
            } else {
                const id = coronillaActual.id ?? coronillaActual;
                const data = contenidoNovenas[id];
                if(data && data.letanias){
                    const quiere = confirm("¿Quieres rezar las letanías?");
                    if(quiere){
                        rezarLetanias(id);
                    } else {
                        mostrarInicio();
                    }
                } else {
                    mostrarInicio();
                }
            }
        }
    }

    function anteriorPasoCoronilla(){
        if(pasoCoronilla > 0){
            pasoCoronilla--;
            mostrarPasoCoronilla();
        } else if (coronillaActual?.recorrido) {
            salirCoronilla();
        } else {
            // Estamos en el primer paso de la coronilla
            if(secuenciaActual){
                anteriorPaso();
            } else {
                // Coronilla rezada de forma independiente: volvemos al menú de esa novena, no al menú raíz
                const id = coronillaActual.id ?? coronillaActual;
                coronillaActual = null;
                salirModoOracion();
                abrirNovena(id);
            }
        }
    }

// --------------------
// REZAR Novena
// --------------------

    function rezarNovena(id){
        entrarModoOracion();
        let inicio = localStorage.getItem("inicioNovena_" + id);
        if(!inicio){
            iniciarNovena(id);
            return;
        }
        mostrarInicioNovena(id);
    }

    // ✅ CAMBIO 2: Añadido botón "Abandonar novena" — quitado el check de rezado hoy (se muestra en la lista)
    function mostrarInicioNovena(id){
        const novena = getNovena(id);
        const dia = calcularDiaNovena(id);
        app.innerHTML = `
            <div class="container">
                <h2>Día ${dia}</h2>
                <h1>${novena.nombre}</h1>
                <button onclick="iniciarFlujoNovena('${id}')">Continuar</button>
                <button onclick="cambiarDiaManual('${id}')">Cambiar día</button>
                <button onclick="confirmarAbandonarNovena('${id}')" style="background-color:#8b0000;">Abandonar novena</button>
                <button onclick="mostrarInicio()">Inicio</button>
            </div>
            `;
    }

    // ✅ CAMBIO 2: Confirmación de abandono
    function confirmarAbandonarNovena(id){
        const novena = getNovena(id);
        app.innerHTML = `
            <div class="container">
                <h1>¿Abandonar novena?</h1>
                <p style="color:white; text-align:center; margin: 20px 0;">
                    ¿Estás seguro de que quieres abandonar la novena <strong>${novena.nombre}</strong>?<br><br>
                    Si continúas perderás tu progreso y deberás volver a empezar.
                </p>
                <button onclick="abandonarNovena('${id}')" style="background-color:#8b0000;">Sí, abandonar</button>
                <button onclick="mostrarInicioNovena('${id}')">No, volver</button>
            </div>
            `;
    }

    // ✅ CAMBIO 2: Borrar progreso y volver al inicio
    async function abandonarNovena(id){
        localStorage.removeItem("inicioNovena_" + id);
        localStorage.removeItem(`ultimoRezo_${id}`);
        if (esAppNativa) await eliminarRecordatorio(id);
        secuenciaActual = null;
        salirModoOracion();
        mostrarInicio();
    }

    function iniciarFlujoNovena(id, dia = calcularDiaNovena(id)){
        const data = contenidoNovenas[id];
        const diaDeNovena = data?.novena?.[dia - 1];
        const bloques = diaDeNovena?.contenido;
        if (!bloques?.length) return;
        const pasos = bloques.filter(bloque => bloque.tipo !== "oracionFinal");
        // El recorrido del rosario ya trae sus letanías.
        const rosarioDelDia = data.rosarioDelDia ? obtenerGrupoRosarioDelDia()?.recorrido : null;
        for (const opcion of opcionesFlujoNovena) {
            if (!incluirEnFlujoNovena(opcion)) continue;
            if (opcion.tipo === "letanias" && pasos.some(paso => paso.tipo === "coronilla" && paso.recorrido)) continue;
            const recorrido = opcion.tipo === "coronilla" ? rosarioDelDia : null;
            if (recorrido?.length) pasos.push({ tipo: opcion.tipo, opcional: true, recorrido });
            else if (opcion.tipo === "coronilla" && diaDeNovena.coronilla?.length) {
                pasos.push({ tipo: opcion.tipo, opcional: true, coronilla: diaDeNovena.coronilla });
            }
            else if (data[opcion.tipo]?.length) pasos.push({ tipo: opcion.tipo, opcional: true });
        }
        pasos.push(...bloques.filter(bloque => bloque.tipo === "oracionFinal"));
        secuenciaActual = { id, dia, pasos, indice: 0 };
        mostrarPaso();
    }

    function siguientePaso(){
        if (!secuenciaActual) return;
        if (secuenciaActual.indice === secuenciaActual.pasos.length - 1) {
            finalizarSecuencia();
            return;
        }
        secuenciaActual.indice++;
        mostrarPaso();
    }

    function anterior(){
        if(coronillaActual !== null){
            anteriorPasoCoronilla();
        } else if (secuenciaActual) {
            anteriorPaso();
        }
    }

    function anteriorPaso(){
        if (secuenciaActual.indice === 0) {
            salirFlujoNovena();
            return;
        }
        secuenciaActual.indice--;
        mostrarPaso(true);
    }

    function botonesFlujoNovena(){
        const { indice, pasos } = secuenciaActual;
        const etiqueta = indice === pasos.length - 1 ? "Terminar" : "Siguiente";
        return `
            <button onclick="anterior()">Anterior</button>
            <button onclick="siguientePaso()">${etiqueta}</button>
            <button onclick="salirFlujoNovena()">Salir</button>`;
    }

    function salirFlujoNovena(){
        const id = secuenciaActual.id;
        secuenciaActual = null;
        coronillaActual = null;
        salirModoOracion();
        abrirNovena(id);
    }

    async function finalizarSecuencia(){
        coronillaActual = null;
        if(!secuenciaActual){
            alert("Has terminado la coronilla.");
            secuenciaActual = null;
            mostrarInicio();
            return;
        }
        salirModoOracion();
        const { id, dia } = secuenciaActual;
        await registrarRezoCompletado(id);
        if (dia === 1) {
            if(esAppNativa){
                mostrarPreguntaRecordatorio(id);
                return;
            }
            alert("¡Primer día completado! Ánimo con el resto de la novena.");
            secuenciaActual = null;
            mostrarInicio();
            return;
        }
        if(dia === getTotalDiasNovena(id)){
            if (esAppNativa) await eliminarRecordatorio(id);
            mostrarFelicitacion(id);
            return;
        }
        alert(`Has terminado el día ${dia}. ¡Ánimo!`);
        secuenciaActual = null;
        mostrarInicio();
    }
    function mostrarPreguntaRecordatorio(id){
        app.innerHTML = `
            <div class="container">
                <h1>¡Primer día completado!</h1>
                <p style="color:white; text-align:center; margin: 20px 0;">
                    ¿Te gustaría programar un recordatorio diario para esta novena?
                </p>
                <button onclick="programarRecordatorio('${id}', true)">Sí</button>
                <button onclick="secuenciaActual=null; mostrarInicio();">No</button>
            </div>
            `;
    }
    function mostrarPaso(haciaAtras = false){
        const { id, dia, pasos, indice } = secuenciaActual;
        const paso = pasos[indice];
        coronillaActual = null;
        if (!paso.opcional) {
            mostrarDiaNovena(id, dia, paso);
        } else if (paso.tipo === "coronilla") {
            coronillaActual = id;
            // Al retroceder, abre el último paso del recorrido que se inició.
            pasoCoronilla = haciaAtras ? obtenerPasosCoronilla(id).length - 1 : 0;
            mostrarPasoCoronilla();
        } else if (paso.tipo === "letanias") {
            rezarLetanias(id, true);
        } else {
            rezarOracion(id, true);
        }
    }

    function getTotalDiasNovena(id){
        const data = contenidoNovenas[id];
        return data?.novena?.length || 9;
    }

    function iniciarNovena(id){
        let hoy = new Date().toISOString().split("T")[0];
        localStorage.setItem("inicioNovena_"+id, hoy);
        iniciarFlujoNovena(id, 1);
    }

    function calcularDiaNovena(id){
        const inicio = localStorage.getItem("inicioNovena_" + id);
        if(!inicio) return 1;
        const fechaInicio = new Date(inicio);
        const hoy = new Date();
        const diferencia = Math.floor((hoy - fechaInicio) / (1000*60*60*24));
        let totalDias = getTotalDiasNovena(id);
        let dia = diferencia + 1;
        if(dia > totalDias) dia = totalDias;
        return dia;
    }

    function mostrarDiaNovena(id, dia, bloque){
    let texto = bloque.texto;
    if(Array.isArray(texto)){
        texto = texto.join("<br><br>");
    }
    texto = texto.trim();
    const titulo = bloque.tipo === "oracionFinal" ? "Oración final" : bloque.titulo;
    const tituloHTML = titulo ? `<h3>${titulo}</h3>` : "";
    const novena = novenas.find(n => n.id === id);
    if(novena && novena.imagen){
        setBackground(novena.imagen);
    }
    app.innerHTML = `
        <div class="container scroll-interno">
            <div class="cabecera-fija">
                <h2>Día ${dia}</h2>
                ${tituloHTML}
            </div>
            <div class="cuerpo-scroll">
                <div class="texto-justificado">${texto}</div>
            </div>
            <div class="pie-fijo botones">
                ${botonesFlujoNovena()}
            </div>
        </div>
        `;
}

    function cambiarDiaManual(id){
        let totalDias = getTotalDiasNovena(id);
        let dia = prompt(`¿Qué día de la novena quieres rezar? (1-${totalDias})`);
        if(!dia) return;
        dia = parseInt(dia);
        if(isNaN(dia) || dia < 1 || dia > totalDias) return;
        let hoy = new Date();
        let nuevaFecha = new Date(hoy);
        nuevaFecha.setDate(hoy.getDate() - (dia - 1));
        localStorage.setItem("inicioNovena_" + id, nuevaFecha.toISOString().split("T")[0]);
        iniciarFlujoNovena(id, dia);
    }

// Novenas en curso
    function novenasEnCurso(){
        let enCurso = [];
        novenas.forEach(novena => {
            const inicio = localStorage.getItem("inicioNovena_" + novena.id);
            if(inicio){
                const dia = calcularDiaNovena(novena.id);
                if(dia >= 1 && dia <= getTotalDiasNovena(novena.id)){
                    enCurso.push({ id: novena.id, nombre: novena.nombre, dia });
                }
            }
        });
        return enCurso;
    }

    // ✅ CAMBIO 1: Lista de novenas en curso con icono de estado rezado/pendiente
    function mostrarNovenasEnCurso(){
        const enCurso = novenasEnCurso();
        if(enCurso.length === 0){
            alert("No tienes novenas en curso");
            secuenciaActual = null;
            mostrarInicio();
            return;
        }
        const hoy = new Date().toISOString().split("T")[0];
        let lista = "<h1>Novenas en curso</h1>";
        enCurso.forEach(novena => {
            const ultimoRezo = localStorage.getItem(`ultimoRezo_${novena.id}`);
            const rezadoHoy = ultimoRezo === hoy;
            const icono = rezadoHoy ? "✅" : "⏳";
            lista += `<button onclick="rezarNovena('${novena.id}')">
                        ${icono} ${novena.nombre} — día ${novena.dia}
                      </button>`;
        });
        lista += `<br><button onclick="mostrarInicio()">Volver</button>`;
        app.innerHTML = `<div class="container">${lista}</div>`;
    }

// Pantalla de novena
    function getNovena(id) {
        return novenas.find(n => n.id === id);
    }

    function crearBotonesNovena(id, novena) { 
        const botonesConfig = [
            ['rezarNovena', 'Rezar novena'],
            novena.tieneCoronilla !== false && ['rezarCoronilla', 'Rezar coronilla'],
            novena.tieneLetanias && ['rezarLetanias', 'Rezar letanías'],
            novena.tieneOracion && ['rezarOracion', 'Oración'],
            esAppNativa && ['programarRecordatorio', 'Programar recordatorio']
        ].filter(Boolean);
        return botonesConfig
            .map(([funcion, texto]) =>
                `<button onclick="window.${funcion}('${id}')">${texto}</button>`
            )
        .   join('');
    }    
    
    window.rezarCoronilla = rezarCoronilla;
    window.rezarNovena = rezarNovena;
    window.rezarLetanias = rezarLetanias;
    window.rezarOracion = rezarOracion;
    window.programarRecordatorio = programarRecordatorio;
    window.confirmarAbandonarNovena = confirmarAbandonarNovena; 
    window.abandonarNovena = abandonarNovena;                   
    window.mostrarInicioNovena = mostrarInicioNovena;           

    function abrirNovena(id, desdeFavoritas = false) {
        const novena = getNovena(id);
        const botones = crearBotonesNovena(id, novena);
        app.innerHTML = `
            <div class="container">
                <h1>${novena.nombre}</h1>
                ${botones}
                <br>
                <button onclick="mostrarLista(${desdeFavoritas})">Volver</button>
            </div>
        `;
        setBackground(novena.imagen);
    }

// --------------------
// REZAR Letanías y Oración
// --------------------

    function rezarLetanias(id, enFlujo = false){
    if (!enFlujo) entrarModoOracion();
    const data = contenidoNovenas[id];
    if(!data || !data.letanias){
        alert("Esta novena no tiene letanías");
        return;
    }
    let texto = data.letanias;
    if(Array.isArray(texto)) texto = texto.join("\n\n");
    texto = texto.trim();
    const botonAccion = enFlujo
        ? botonesFlujoNovena()
        : `<button onclick="salirModoOracion(); abrirNovena('${id}')">Volver</button>`;
    app.innerHTML = `
    <div class="container scroll-interno">
        <div class="cabecera-fija">
            <h1>Letanías</h1>
        </div>
        <div class="cuerpo-scroll">
            <div class="letanias">${texto}</div>
        </div>
        <div class="pie-fijo${enFlujo ? ' botones' : ''}">
            ${botonAccion}
        </div>
    </div>
    `;
}

function rezarOracion(id, enFlujo = false){
    if (!enFlujo) entrarModoOracion();
    const data = contenidoNovenas[id];
    if(!data || !data.oracion){
        alert("Esta novena no tiene oración");
        return;
    }
    let texto = data.oracion;
    if(Array.isArray(texto)){
        texto = texto.join("\n\n");
    }
    texto = texto.trim();
    app.innerHTML = `
    <div class="container scroll-interno">
        <div class="cabecera-fija">
            <h1>Oración</h1>
        </div>
        <div class="cuerpo-scroll">
            <div class="oracion">${texto}</div>
        </div>
        <div class="pie-fijo${enFlujo ? ' botones' : ''}">
            ${enFlujo ? botonesFlujoNovena() : `<button onclick="salirModoOracion(); abrirNovena('${id}')">Volver</button>`}
        </div>
    </div>
    `;
}

// ══════════════════════════════════════════════════
// SISTEMA DE RECORDATORIOS
// ══════════════════════════════════════════════════
// Genera un id numérico entero estable a partir de idNovena + timestamp
// (LocalNotifications exige que el id sea un número entero)
function idNotificacionNativa(idNovena, timestamp){
    const texto = idNovena + "_" + timestamp;
    let hash = 0;
    for(let i = 0; i < texto.length; i++){
        hash = (hash * 31 + texto.charCodeAt(i)) >>> 0;
    }
    return hash % 2147483647;
}

let pedirPermisoNotificaciones, guardarNuevoRecordatorio, eliminarRecordatorio, registrarRezoCompletado;

if (esAppNativa) {

    // ────────────────────────────────────────────
    // VERSIÓN APP (Android) — notificaciones nativas
    // ────────────────────────────────────────────
    const { LocalNotifications } = Capacitor.Plugins;

    LocalNotifications.addListener("localNotificationActionPerformed", (event) => {
        const idNovena = event.notification?.extra?.idNovena;
        if (idNovena === "rosario") {
            const grupo = obtenerGrupoRosarioDelDia();
            if (grupo && grupoRosarioDisponible(grupo)) rezarRosario(grupo.id);
            else mostrarMenuRosario();
        } else if (idNovena) rezarNovena(idNovena);
    });

    pedirPermisoNotificaciones = async function(){
        const actual = await LocalNotifications.checkPermissions();
        if (actual.display === "granted") return true;
        const solicitado = await LocalNotifications.requestPermissions();
        return solicitado.display === "granted";
    };

    guardarNuevoRecordatorio = async function(id, esSeguimiento){
        const valorInput = document.getElementById("fechaRecordatorio").value;
        if (!valorInput) {
            alert("Por favor, selecciona una fecha u hora.");
            return;
        }
        const tienePermiso = await pedirPermisoNotificaciones();
        if (!tienePermiso) {
            alert("Sin permiso de notificaciones no podemos avisarte. Actívalas en los ajustes del móvil.");
            return;
        }
        if (id === "rosario") {
            const [hour, minute] = valorInput.split(":").map(Number);
            try {
                await LocalNotifications.schedule({ notifications: [{
                    id: idNotificacionNativa(id, 0),
                    title: "Momento de oración",
                    body: "Recuerda rezar hoy el Rosario.",
                    schedule: { on: { hour, minute, second: 0 }, allowWhileIdle: true },
                    extra: { idNovena: id }
                }] });
                const recordatorios = obtenerRecordatorios().filter(recordatorio => recordatorio.id !== id);
                recordatorios.push({ id, hora: valorInput });
                localStorage.setItem("recordatorios", JSON.stringify(recordatorios));
            } catch (error) {
                console.error("No se pudo programar el recordatorio del Rosario:", error);
                alert("No se pudo guardar el recordatorio del Rosario.");
                return;
            }
            mostrarMenuRosario();
            return;
        }
        let fechaBase, horaProgramada;
        if (esSeguimiento) {
            const [h, m] = valorInput.split(":");
            fechaBase = new Date();
            fechaBase.setHours(parseInt(h), parseInt(m), 0, 0);
            if (fechaBase <= new Date()) fechaBase.setDate(fechaBase.getDate() + 1);
            horaProgramada = valorInput;
        } else {
            fechaBase = new Date(valorInput);
            horaProgramada = `${String(fechaBase.getHours()).padStart(2,"0")}:${String(fechaBase.getMinutes()).padStart(2,"0")}`;
        }

        const registro = { id, inicio: fechaBase.getTime(), hora: horaProgramada };

        const totalDias = getTotalDiasNovena(id);
        const novena = novenas.find(n => n.id === id);
        const notificaciones = [];

        for (let dia = 0; dia < totalDias; dia++) {
            const fechaDia = new Date(fechaBase);
            fechaDia.setDate(fechaBase.getDate() + dia);
            notificaciones.push({
                id: idNotificacionNativa(id, fechaDia.getTime()),
                title: "Momento de oración",
                body: `Recuerda rezar hoy: ${novena.nombre}`,
                schedule: { at: fechaDia, allowWhileIdle: true },
                extra: { idNovena: id, timestamp: fechaDia.getTime(), esRecordatorio: false }
            });

            const fechaRecordatorio = new Date(fechaDia);
            fechaRecordatorio.setHours(fechaRecordatorio.getHours() + 2);
            notificaciones.push({
                id: idNotificacionNativa(id, fechaRecordatorio.getTime()),
                title: "¿Aún no has rezado hoy?",
                body: `Todavía estás a tiempo de rezar tu novena: ${novena.nombre}`,
                schedule: { at: fechaRecordatorio, allowWhileIdle: true },
                extra: { idNovena: id, timestamp: fechaRecordatorio.getTime(), esRecordatorio: true }
            });
        }

        await LocalNotifications.schedule({ notifications: notificaciones });

        const todos = obtenerRecordatorios().filter(recordatorio =>
            recordatorio.id !== id || recordatorio.inicio !== registro.inicio
        );
        todos.push(registro);
        localStorage.setItem("recordatorios", JSON.stringify(todos));

        alert("¡Recordatorio guardado! Te avisaremos cada día a las " + horaProgramada + ".");
        secuenciaActual = null;
        mostrarInicio();
    };

    eliminarRecordatorio = async function(id){
        const pendientes = await LocalNotifications.getPending();
        const aCancelar = pendientes.notifications
            .filter(n => n.extra && n.extra.idNovena === id)
            .map(n => ({ id: n.id }));
        if (aCancelar.length > 0) {
            await LocalNotifications.cancel({ notifications: aCancelar });
        }
        const todos = obtenerRecordatorios().filter(r => r.id !== id);
        localStorage.setItem("recordatorios", JSON.stringify(todos));
    };

    registrarRezoCompletado = async function(id){
        const hoyString = new Date().toISOString().split("T")[0];
        localStorage.setItem(`ultimoRezo_${id}`, hoyString);

        const pendientes = await LocalNotifications.getPending();
        const hoy = new Date();
        const aCancelar = pendientes.notifications
            .filter(n => {
                if (!n.extra || n.extra.idNovena !== id || !n.extra.esRecordatorio) return false;
                return new Date(n.extra.timestamp).toDateString() === hoy.toDateString();
            })
            .map(n => ({ id: n.id }));
        if (aCancelar.length > 0) {
            await LocalNotifications.cancel({ notifications: aCancelar });
        }
    };

} else {
    registrarRezoCompletado = async function(id) {
        const hoyString = new Date().toISOString().split("T")[0];
        localStorage.setItem(`ultimoRezo_${id}`, hoyString);
    };

    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("service-worker.js")
            .catch(err => console.error("Error al registrar SW:", err));
    }

    window.addEventListener("load", () => {
        const params = new URLSearchParams(window.location.search);
        const novenaParam = params.get("novena");
        if (novenaParam) {
            history.replaceState({}, "", "index.html");
            rezarNovena(novenaParam);
        }
    });
}

function formatearFechaParaInput(fecha){
    const y = fecha.getFullYear();
    const m = String(fecha.getMonth()+1).padStart(2,'0');
    const d = String(fecha.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}T08:00`;
}

function obtenerRecordatorios() {
    return JSON.parse(localStorage.getItem("recordatorios")) || [];
}

function confirmarOtroRecordatorioNovena(id) {
    const ahora = Date.now();
    const activos = obtenerRecordatorios().filter(recordatorio => {
        if (recordatorio.id !== id || !Number.isFinite(recordatorio.inicio)) return false;
        const ultimoAviso = new Date(recordatorio.inicio);
        ultimoAviso.setDate(ultimoAviso.getDate() + getTotalDiasNovena(id) - 1);
        ultimoAviso.setHours(ultimoAviso.getHours() + 2);
        return ultimoAviso.getTime() > ahora;
    });
    if (!activos.length) return true;

    const horarios = activos.map(({ inicio, hora }) =>
        `el ${new Date(inicio).toLocaleDateString("es-ES")} a las ${hora}`
    );
    const aviso = horarios.length === 1
        ? `Ya tiene programado un recordatorio para ${horarios[0]}.`
        : `Ya tiene programados recordatorios para ${horarios.join(", ")}.`;
    return confirm(`${aviso} ¿Quiere añadir otro recordatorio?`);
}

async function desactivarRecordatorioRosario() {
    try {
        await eliminarRecordatorio("rosario");
        mostrarMenuRosario();
    } catch (error) {
        console.error("No se pudo desactivar el recordatorio del Rosario:", error);
        alert("No se pudo desactivar el recordatorio del Rosario.");
    }
}

function programarRecordatorio(id, esSeguimiento = false) {
    const esRosario = id === "rosario";
    if (!esAppNativa) return;
    if (!esRosario && !confirmarOtroRecordatorioNovena(id)) return;
    const recordatorioRosario = esRosario ? obtenerRecordatorios().find(recordatorio => recordatorio.id === id) : null;
    const titulo = esRosario ? "¿A qué hora quieres rezar el Rosario cada día?" : esSeguimiento
        ? "¿A qué hora quieres rezar cada día?"
        : "¿Cuándo quieres empezar la novena?";
    const inputType = esSeguimiento ? "time" : "datetime-local";
    const novena = novenas.find(n => n.id === id);
    let botonFechaOficial = "";
    if(!esSeguimiento && novena && novena.fechaOficial){
        const fechaOficial = calcularFechaOficialInicio(novena);
        if(fechaOficial){
            const valorISO = formatearFechaParaInput(fechaOficial);
            const textoBoton = `Usar fecha oficial de inicio (${fechaOficial.getDate()}/${fechaOficial.getMonth()+1})`;
            botonFechaOficial = `<button onclick="document.getElementById('fechaRecordatorio').value='${valorISO}'">${textoBoton}</button>`;
        }
    }
    app.innerHTML = `
    <div class="container">
        <h1>${esRosario ? "Recordatorio del Rosario" : "Recordatorio"}</h1>
        <p style="color:white; margin-bottom:20px;">${titulo}</p>
        <input type="${inputType}" id="fechaRecordatorio"
               style="padding:10px; border-radius:8px; border:none; width:80%;">
        ${botonFechaOficial}
        <br><br>
        <button onclick="guardarNuevoRecordatorio('${id}', ${esSeguimiento})">Guardar recordatorio</button>
        ${recordatorioRosario ? '<button onclick="desactivarRecordatorioRosario()">Desactivar recordatorio</button>' : ""}
        <button onclick="${esRosario ? "mostrarMenuRosario()" : esSeguimiento ? "mostrarInicio()" : `abrirNovena('${id}')`}">${esRosario ? "Volver" : "Tal vez luego"}</button>
    </div>
    `;
    if (recordatorioRosario) document.getElementById("fechaRecordatorio").value = recordatorioRosario.hora;
}

function mostrarFelicitacion(id) {
    localStorage.removeItem("inicioNovena_" + id);
    localStorage.removeItem(`ultimoRezo_${id}`);
    const novena = novenas.find(n => n.id === id);
    app.innerHTML = `
    <div class="container">
        <h1>¡Novena terminada!</h1>
        <p style="color:white; text-align:center; font-size:1.1em; margin: 20px 0;">
            Has completado la novena <strong>${novena.nombre}</strong>.<br><br>
            Que el Señor te conceda lo que has pedido.
        </p>
        <button onclick="mostrarInicio()">Volver al inicio</button>
    </div>
    `;
    setBackground(novena.imagen);
}

// ══════════════════════════════════════════════════
// FIN DEL BLOQUE DE RECORDATORIOS
// ══════════════════════════════════════════════════

// ══════════════════════════════════════════════════
// OPCIONES Y CONTACTO
// ══════════════════════════════════════════════════
function aplicarTamanoLetra(){
    document.body.style.setProperty("--escala-letra", tamanosLetra[tamanoLetra]);
}

function cambiarTamanoLetra(tamano){
    if (!Object.hasOwn(tamanosLetra, tamano)) return;
    tamanoLetra = tamano;
    aplicarTamanoLetra();
    localStorage.setItem("tamanoLetra", tamanoLetra);
}

function mostrarOpciones(){
    app.innerHTML = `
    <div class="container">
        <h1>Opciones</h1>
        <label for="tamanoLetra">Tamaño de letra</label>
        <select id="tamanoLetra" onchange="cambiarTamanoLetra(this.value)">
            <option value="pequeno">Pequeño</option>
            <option value="normal">Normal</option>
            <option value="grande">Grande</option>
            <option value="muyGrande">Muy grande</option>
        </select>
        <button onclick="mostrarOpcionesFlujoNovena()">Cómo rezar mi novena</button>
        <button onclick="mostrarContacto()">Contáctanos</button>
        <button onclick="mostrarInicio()">Atrás</button>
        <!-- Accesos secundarios al pie de Opciones. -->
        <div class="accesos-opciones">
            ${esAppNativa ? `
                <button type="button" onclick="gestionarAccesoNoMolestar()"
                    title="Gestionar el acceso a No molestar" aria-label="Gestionar el acceso a No molestar">
                    <span class="icono-no-molestar" aria-hidden="true"></span>
                </button>` : ''}
            <button type="button" onclick="mostrarPoliticaPrivacidad()"
                title="Política de privacidad" aria-label="Política de privacidad">
                <span aria-hidden="true">i</span>
            </button>
        </div>
    </div>
    `;
    document.getElementById("tamanoLetra").value = tamanoLetra;
}

// Android gestiona el permiso del sistema desde su propia pantalla de ajustes.
function gestionarAccesoNoMolestar(){
    return Capacitor.Plugins.ModoInmersivo.pedirPermisoNoMolestar();
}

// Se reutiliza el documento público empaquetado con la app y guardado en la caché web.
function mostrarPoliticaPrivacidad(){
    app.innerHTML = `
    <div class="container scroll-interno" data-pantalla="privacidad">
        <iframe class="politica-privacidad" src="privacidad.html" title="Política de privacidad"></iframe>
        <button class="pie-fijo" onclick="mostrarOpciones()">Atrás</button>
    </div>`;
}

function incluirEnFlujoNovena(opcion){
    const valor = localStorage.getItem(`flujoNovena_${opcion.tipo}`);
    return valor === null ? opcion.activadaPorDefecto : valor === "true";
}

function mostrarOpcionesFlujoNovena(){
    const opciones = opcionesFlujoNovena.map(opcion => `
        <label>
            <input type="checkbox" ${incluirEnFlujoNovena(opcion) ? "checked" : ""}
                onchange="localStorage.setItem('flujoNovena_${opcion.tipo}', this.checked)">
            ${opcion.etiqueta}
        </label>`).join("");
    app.innerHTML = `
    <div class="container" data-pantalla="flujo-novena">
        <h1>Cómo rezar mi novena</h1>
        <p>Además de los textos propios del día, ¿Qué quieres rezar cada día en tu novena?</p>
        <div class="opciones-flujo-novena">${opciones}</div>
        <!-- El modo sin distracciones es un ajuste general de la oración. -->
        <div class="opciones-flujo-novena">
            <label>
                <input type="checkbox" ${usarModoSinDistracciones() ? "checked" : ""}
                    onchange="localStorage.setItem(CLAVE_MODO_SIN_DISTRACCIONES, this.checked)">
                Activar el modo sin distracciones al rezar
            </label>
        </div>
        <button onclick="mostrarOpciones()">Atrás</button>
    </div>`;
}

function mostrarContacto(){
    app.innerHTML = `
    <div class="container" data-pantalla="contacto">
        <h1>Contáctanos</h1>
        <p style="color:white; margin-bottom:20px;">
            ¿Alguna sugerencia, una novena que le gustaría ver aquí, o algún fallo que haya encontrado? Cuéntenoslo con confianza, leemos todos los mensajes.
        </p>
        <textarea id="textoContacto" maxlength="500" rows="6"
            style="width:80%; padding:10px; border-radius:8px; border:none; font-family:inherit; font-size:1em; resize:vertical;"
            oninput="actualizarContadorContacto()"></textarea>
        <div id="contadorContacto" style="color:white; font-size:0.85em; margin:6px 0 20px;">500 caracteres restantes</div>
        <button onclick="enviarContacto()">Enviar</button>
        <button onclick="mostrarOpciones()">Atrás</button>
    </div>
    `;
}

function actualizarContadorContacto(){
    const campo = document.getElementById('textoContacto');
    const restantes = 500 - campo.value.length;
    document.getElementById('contadorContacto').textContent = `${restantes} caracteres restantes`;
}

function enviarContacto(){
    const texto = document.getElementById('textoContacto').value.trim();
    if(!texto){
        alert('Escriba algo antes de enviar, por favor.');
        return;
    }
    const asunto = encodeURIComponent('Sugerencia desde Mis Novenas');
    const cuerpo = encodeURIComponent(texto);
    window.location.href = `mailto:p.lombardero@outlook.es?subject=${asunto}&body=${cuerpo}`;
    }
// ══════════════════════════════════════════════════
// FIN BLOQUE CONTACTO
// ══════════════════════════════════════════════════
