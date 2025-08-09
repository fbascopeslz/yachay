// Estado global mejorado de la aplicación
let estadoApp = {
    usuario: {
        idioma: null,
        nivel: null,
        tiempoEstudio: null,
        progreso: {
            guarani: 0,
            quechua: 0,
            aimara: 0
        },
        logros: [],
        configuracionCompleta: false
    },
    leccionActual: {
        idioma: null,
        numero: 0,
        ejercicios: [],
        ejercicioActual: 0,
        respuestasCorrectas: 0
    },
    chat: {
        activo: false,
        idioma: null,
        mensajes: [],
        preguntasRealizadas: 0
    },
    ui: {
        navegacionActiva: false,
        modalAbierto: false,
        leccionesAbiertas: false,
        chatAbierto: false
    }
};

// Datos expandidos de los idiomas
const datosIdiomas = {
    guarani: {
        nombre: 'Guaraní',
        saludo: 'Mba\'eichapa',
        codigo: 'gn',
        region: 'Tierras Bajas',
        hablantes: '62,000',
        frases: [
            { original: 'Hola', traduccion: 'Mba\'eichapa', pronunciacion: 'mbah-eh-ee-chah-pah', categoria: 'saludos' },
            { original: '¿Cómo estás?', traduccion: 'Mba\'eichátapa nde?', pronunciacion: 'mbah-eh-ee-chah-tah-pah n-deh', categoria: 'saludos' },
            { original: 'Bien, gracias', traduccion: 'Iporã, aguyje', pronunciacion: 'ee-po-rah ah-goo-yeh', categoria: 'saludos' },
            { original: 'Gracias', traduccion: 'Aguyje', pronunciacion: 'ah-goo-yeh', categoria: 'cortesia' },
            { original: 'Por favor', traduccion: 'Mba\'éichapa', pronunciacion: 'mbah-eh-ee-chah-pah', categoria: 'cortesia' },
            { original: 'Perdón', traduccion: 'Chembyasy', pronunciacion: 'chem-bya-sy', categoria: 'cortesia' },
            { original: 'Sí', traduccion: 'Héé', pronunciacion: 'heh-eh', categoria: 'basico' },
            { original: 'No', traduccion: 'Ahániri', pronunciacion: 'ah-hah-nee-ree', categoria: 'basico' },
            { original: 'Buenos días', traduccion: 'Mba\'éichapa ndepyhare', pronunciacion: 'mbah-eh-ee-chah-pah n-deh-py-hah-reh', categoria: 'saludos' },
            { original: 'Buenas noches', traduccion: 'Mba\'éichapa ndekarú', pronunciacion: 'mbah-eh-ee-chah-pah n-deh-ka-roo', categoria: 'saludos' },
            { original: 'Agua', traduccion: 'Y', pronunciacion: 'y', categoria: 'naturaleza' },
            { original: 'Fuego', traduccion: 'Tata', pronunciacion: 'ta-ta', categoria: 'naturaleza' },
            { original: 'Casa', traduccion: 'Óga', pronunciacion: 'oh-ga', categoria: 'familia' },
            { original: 'Familia', traduccion: 'Téta', pronunciacion: 'teh-ta', categoria: 'familia' },
            { original: 'Madre', traduccion: 'Sy', pronunciacion: 'sy', categoria: 'familia' },
            { original: 'Padre', traduccion: 'Túva', pronunciacion: 'too-va', categoria: 'familia' }
        ]
    },
    quechua: {
        nombre: 'Quechua',
        saludo: 'Imaynalla',
        codigo: 'qu',
        region: 'Andes',
        hablantes: '2,800,000',
        frases: [
            { original: 'Hola', traduccion: 'Imaynalla', pronunciacion: 'ee-may-nah-yah', categoria: 'saludos' },
            { original: '¿Cómo estás?', traduccion: 'Imaynalla kanki?', pronunciacion: 'ee-may-nah-yah kahn-kee', categoria: 'saludos' },
            { original: 'Bien, gracias', traduccion: 'Allinmi, sulpayki', pronunciacion: 'ah-yeen-mee sool-pay-kee', categoria: 'saludos' },
            { original: 'Gracias', traduccion: 'Sulpayki', pronunciacion: 'sool-pay-kee', categoria: 'cortesia' },
            { original: 'Por favor', traduccion: 'Mañakuyki', pronunciacion: 'mah-nyah-koo-kee', categoria: 'cortesia' },
            { original: 'Perdón', traduccion: 'Pampachaway', pronunciacion: 'pam-pa-cha-way', categoria: 'cortesia' },
            { original: 'Sí', traduccion: 'Arí', pronunciacion: 'ah-ree', categoria: 'basico' },
            { original: 'No', traduccion: 'Manan', pronunciacion: 'mah-nahn', categoria: 'basico' },
            { original: 'Buenos días', traduccion: 'Allin punchay', pronunciacion: 'ah-yeen poon-chay', categoria: 'saludos' },
            { original: 'Buenas noches', traduccion: 'Allin tuta', pronunciacion: 'ah-yeen too-ta', categoria: 'saludos' },
            { original: 'Agua', traduccion: 'Yaku', pronunciacion: 'ya-koo', categoria: 'naturaleza' },
            { original: 'Fuego', traduccion: 'Nina', pronunciacion: 'nee-na', categoria: 'naturaleza' },
            { original: 'Casa', traduccion: 'Wasi', pronunciacion: 'wa-see', categoria: 'familia' },
            { original: 'Familia', traduccion: 'Ayllu', pronunciacion: 'ay-yoo', categoria: 'familia' },
            { original: 'Madre', traduccion: 'Mama', pronunciacion: 'ma-ma', categoria: 'familia' },
            { original: 'Padre', traduccion: 'Tayta', pronunciacion: 'tay-ta', categoria: 'familia' },
            { original: 'Montaña', traduccion: 'Urqu', pronunciacion: 'oor-qoo', categoria: 'naturaleza' },
            { original: 'Sol', traduccion: 'Inti', pronunciacion: 'een-tee', categoria: 'naturaleza' }
        ]
    },
    aimara: {
        nombre: 'Aimara',
        saludo: 'Kamisaraki',
        codigo: 'ay',
        region: 'Altiplano',
        hablantes: '2,300,000',
        frases: [
            { original: 'Hola', traduccion: 'Kamisaraki', pronunciacion: 'kah-mee-sah-rah-kee', categoria: 'saludos' },
            { original: '¿Cómo estás?', traduccion: 'Kamisaraki?', pronunciacion: 'kah-mee-sah-rah-kee', categoria: 'saludos' },
            { original: 'Bien, gracias', traduccion: 'Waliki, yuspagara', pronunciacion: 'wa-lee-kee yoos-pah-gah-rah', categoria: 'saludos' },
            { original: 'Gracias', traduccion: 'Yuspagara', pronunciacion: 'yoos-pah-gah-rah', categoria: 'cortesia' },
            { original: 'Por favor', traduccion: 'Suma askiwa', pronunciacion: 'soo-mah ahs-kee-wah', categoria: 'cortesia' },
            { original: 'Perdón', traduccion: 'P\'ampacht\'awi', pronunciacion: 'pam-pach-ta-wee', categoria: 'cortesia' },
            { original: 'Sí', traduccion: 'Jisa', pronunciacion: 'hee-sah', categoria: 'basico' },
            { original: 'No', traduccion: 'Janiwa', pronunciacion: 'hah-nee-wah', categoria: 'basico' },
            { original: 'Buenos días', traduccion: 'Suma arumanti', pronunciacion: 'soo-mah ah-roo-man-tee', categoria: 'saludos' },
            { original: 'Buenas noches', traduccion: 'Suma jayp\'u', pronunciacion: 'soo-mah hayp-oo', categoria: 'saludos' },
            { original: 'Agua', traduccion: 'Uma', pronunciacion: 'oo-mah', categoria: 'naturaleza' },
            { original: 'Fuego', traduccion: 'Nina', pronunciacion: 'nee-nah', categoria: 'naturaleza' },
            { original: 'Casa', traduccion: 'Uta', pronunciacion: 'oo-tah', categoria: 'familia' },
            { original: 'Familia', traduccion: 'Wila masiwi', pronunciacion: 'wee-lah mah-see-wee', categoria: 'familia' },
            { original: 'Madre', traduccion: 'Tayka', pronunciacion: 'tay-kah', categoria: 'familia' },
            { original: 'Padre', traduccion: 'Awkí', pronunciacion: 'aw-kee', categoria: 'familia' },
            { original: 'Lago', traduccion: 'Quta', pronunciacion: 'qoo-tah', categoria: 'naturaleza' },
            { original: 'Cielo', traduccion: 'Alax pacha', pronunciacion: 'ah-lax pa-cha', categoria: 'naturaleza' }
        ]
    }
};

// Información cultural expandida
const datosCulturales = {
    guarani: {
        titulo: 'El Pueblo Guaraní',
        descripcion: 'El pueblo guaraní es uno de los grupos étnicos más importantes de Bolivia, habitando principalmente en el Chaco boliviano. Su cultura está profundamente conectada con la naturaleza y mantiene tradiciones milenarias que han resistido el paso del tiempo.',
        historia: 'Los guaraníes llegaron al territorio boliviano hace más de 2,000 años, estableciéndose en las tierras bajas orientales. Desarrollaron una sociedad compleja basada en la agricultura, la caza y la recolección.',
        caracteristicas: [
            'Filosofía del "Ñande Reko" (nuestro modo de ser)',
            'Profunda conexión con la naturaleza y los espíritus del bosque',
            'Tradición oral muy rica con mitos y leyendas',
            'Medicina ancestral con plantas del Chaco',
            'Organización social comunitaria y democrática',
            'Arte textil y cestería tradicional',
            'Música y danzas ceremoniales'
        ],
        valores: [
            'Reciprocidad y solidaridad comunitaria',
            'Respeto por los ancianos y su sabiduría',
            'Cuidado del medio ambiente',
            'Transmisión oral del conocimiento'
        ]
    },
    quechua: {
        titulo: 'El Pueblo Quechua',
        descripcion: 'Herederos del gran Imperio Incaico, los quechuas mantienen vivas las tradiciones andinas en Bolivia. Su cosmovisión integra el respeto por la Pachamama (Madre Tierra) y los valores comunitarios ancestrales.',
        historia: 'El quechua fue la lengua oficial del Imperio Incaico (Tawantinsuyu) y se extendió por gran parte de los Andes. En Bolivia, representa la continuidad de una civilización milenaria.',
        caracteristicas: [
            'Concepto del "Ayni" (reciprocidad)',
            'Veneración a la Pachamama (Madre Tierra)',
            'Conocimiento ancestral de la agricultura andina',
            'Textilería tradicional muy elaborada',
            'Filosofía del "Sumak Kawsay" (buen vivir)',
            'Sistema de terrazas agrícolas (andenes)',
            'Astronomía y calendario andino',
            'Medicina tradicional con plantas de altura'
        ],
        valores: [
            'Complementariedad entre opuestos',
            'Trabajo comunitario (minga)',
            'Respeto por los abuelos (achachilas)',
            'Equilibrio con la naturaleza'
        ]
    },
    aimara: {
        titulo: 'El Pueblo Aimara',
        descripcion: 'El pueblo aimara habita el altiplano boliviano desde tiempos precolombinos. Su cultura se caracteriza por una profunda sabiduría sobre la vida en altura y una cosmovisión única del tiempo y el espacio.',
        historia: 'Los aimaras desarrollaron una de las civilizaciones más antiguas de América, con centros ceremoniales como Tiwanaku. Su cultura ha influenciado profundamente la identidad boliviana.',
        caracteristicas: [
            'Concepto circular del tiempo (pasado-futuro)',
            'Dualidad en toda su cosmovisión (chacha-warmi)',
            'Conocimiento avanzado de astronomía',
            'Tradición de la "minga" (trabajo comunitario)',
            'Respeto profundo por los "achachilas" (montañas sagradas)',
            'Arquitectura en piedra ancestral',
            'Textilería con simbolos sagrados',
            'Medicina tradicional del altiplano'
        ],
        valores: [
            'Equilibrio y armonía (suma qamaña)',
            'Reciprocidad (ayni)',
            'Complementariedad (yanantinku)',
            'Respeto por la naturaleza'
        ]
    }
};

// Sistema de logros
const logrosDisponibles = {
    'primer_paso': { nombre: 'Primer Paso', descripcion: 'Completaste tu primera lección', icono: '🎯' },
    'traductor_novato': { nombre: 'Traductor Novato', descripcion: 'Usaste el traductor 10 veces', icono: '🔤' },
    'conversador': { nombre: 'Conversador', descripcion: 'Mantuviste 5 conversaciones en chat', icono: '💬' },
    'explorador_cultural': { nombre: 'Explorador Cultural', descripcion: 'Leíste sobre las 3 culturas', icono: '🏛️' },
    'dedicado': { nombre: 'Dedicado', descripcion: 'Estudiaste 7 días seguidos', icono: '🔥' },
    'maestro_idiomas': { nombre: 'Maestro de Idiomas', descripcion: 'Completaste 50% en los 3 idiomas', icono: '👑' }
};

// Inicialización mejorada
document.addEventListener('DOMContentLoaded', function() {
    inicializarApp();
});

function inicializarApp() {
    mostrarSpinner(true);
    
    // Cargar datos guardados
    cargarProgreso();
    
    // Configurar eventos
    configurarEventListeners();
    
    // Actualizar UI
    actualizarProgresoVisual();
    actualizarNavegacion();
    
    // Verificar configuración inicial
    if (!estadoApp.usuario.configuracionCompleta) {
        setTimeout(() => {
            mostrarConfiguracion();
            mostrarSpinner(false);
        }, 1000);
    } else {
        mostrarSpinner(false);
    }
    
    // Mostrar notificación de bienvenida
    if (estadoApp.usuario.configuracionCompleta) {
        mostrarNotificacion(`¡Bienvenido de vuelta! Sigamos aprendiendo ${datosIdiomas[estadoApp.usuario.idioma]?.nombre || 'idiomas originarios'}.`, 'info');
    }
    
    console.log('✅ Plataforma Yachay inicializada correctamente');
}

// Configuración de event listeners mejorada
function configurarEventListeners() {
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                actualizarNavegacionActiva(this.getAttribute('href').substring(1));
            }
        });
    });

    // Navegación móvil
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            estadoApp.ui.navegacionActiva = !estadoApp.ui.navegacionActiva;
            navMenu.classList.toggle('active');
            navToggle.innerHTML = estadoApp.ui.navegacionActiva ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }

    // Cerrar menú móvil al hacer clic en enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (estadoApp.ui.navegacionActiva) {
                estadoApp.ui.navegacionActiva = false;
                navMenu?.classList.remove('active');
                navToggle && (navToggle.innerHTML = '<i class="fas fa-bars"></i>');
            }
        });
    });

    // Traductor automático
    const textoOrigen = document.getElementById('textoOrigen');
    if (textoOrigen) {
        let timeoutId;
        textoOrigen.addEventListener('input', function() {
            clearTimeout(timeoutId);
            if (this.value.trim()) {
                timeoutId = setTimeout(() => {
                    traducirAutomaticamente();
                }, 800);
            } else {
                document.getElementById('textoDestino').value = '';
            }
        });
    }

    // Chat con Enter
    const chatInput = document.getElementById('chatInputText');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                enviarMensaje();
            }
        });
    }

    // Scroll navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    // Cerrar modales con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (estadoApp.ui.modalAbierto) cerrarModal();
            if (estadoApp.ui.chatAbierto) cerrarChat();
            if (estadoApp.ui.leccionesAbiertas) cerrarLecciones();
        }
    });

    // Selección de idioma en configuración
    document.addEventListener('click', function(e) {
        if (e.target.closest('.idioma-btn')) {
            document.querySelectorAll('.idioma-btn').forEach(btn => btn.classList.remove('active'));
            e.target.closest('.idioma-btn').classList.add('active');
            estadoApp.usuario.idioma = e.target.closest('.idioma-btn').dataset.idioma;
        }
    });

    // Formulario de configuración
    const formConfig = document.getElementById('formConfiguracion');
    if (formConfig) {
        formConfig.addEventListener('submit', procesarConfiguracion);
    }
}

// Sistema de notificaciones mejorado
function mostrarNotificacion(mensaje, tipo = 'info', duracion = 4000) {
    const container = document.getElementById('notificaciones');
    if (!container) return;

    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo}`;
    
    const iconos = {
        'info': 'fas fa-info-circle',
        'success': 'fas fa-check-circle',
        'warning': 'fas fa-exclamation-triangle',
        'error': 'fas fa-times-circle'
    };

    notificacion.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="${iconos[tipo] || iconos.info}" style="color: var(--primary-color);"></i>
            <span>${mensaje}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="margin-left: auto; background: none; border: none; cursor: pointer; color: var(--text-light);">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    container.appendChild(notificacion);

    // Auto-remover después del tiempo especificado
    setTimeout(() => {
        if (notificacion.parentNode) {
            notificacion.style.animation = 'notificationSlideOut 0.4s ease-out';
            setTimeout(() => notificacion.remove(), 400);
        }
    }, duracion);
}

// Spinner de carga
function mostrarSpinner(mostrar) {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.classList.toggle('hidden', !mostrar);
    }
}

// Navegación activa mejorada
function actualizarNavegacion() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                actualizarNavegacionActiva(id);
            }
        });
    }, { threshold: 0.6 });

    sections.forEach(section => observer.observe(section));
}

function actualizarNavegacionActiva(seccionActiva) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${seccionActiva}`) {
            link.classList.add('active');
        }
    });
}

// Modal de configuración mejorado
function mostrarConfiguracion() {
    const modal = document.getElementById('modalConfiguracion');
    if (modal) {
        modal.style.display = 'block';
        estadoApp.ui.modalAbierto = true;
        
        // Enfocar primer campo
        setTimeout(() => {
            const primerIdioma = modal.querySelector('.idioma-btn');
            primerIdioma?.focus();
        }, 100);
    }
}

function cerrarModal() {
    const modal = document.getElementById('modalConfiguracion');
    if (modal) {
        modal.style.display = 'none';
        estadoApp.ui.modalAbierto = false;
    }
}

function procesarConfiguracion(e) {
    e.preventDefault();
    
    const nivel = document.getElementById('nivel').value;
    const tiempo = document.getElementById('tiempo').value;
    
    if (!estadoApp.usuario.idioma) {
        mostrarNotificacion('Por favor, selecciona un idioma', 'warning');
        return;
    }
    
    if (!nivel || !tiempo) {
        mostrarNotificacion('Por favor, completa todos los campos', 'warning');
        return;
    }
    
    // Guardar configuración
    estadoApp.usuario.nivel = nivel;
    estadoApp.usuario.tiempoEstudio = parseInt(tiempo);
    estadoApp.usuario.configuracionCompleta = true;
    
    guardarProgreso();
    cerrarModal();
    
    // Mostrar mensaje de bienvenida personalizado
    const nombreIdioma = datosIdiomas[estadoApp.usuario.idioma].nombre;
    mostrarNotificacion(`¡Perfecto! Comenzaremos tu viaje aprendiendo ${nombreIdioma}`, 'success');
    
    // Otorgar logro
    otorgarLogro('primer_paso');
    
    // Iniciar lecciones automáticamente
    setTimeout(() => {
        iniciarLecciones(estadoApp.usuario.idioma);
    }, 2000);
}

// Sistema de lecciones mejorado
function iniciarLecciones(idioma) {
    if (!idioma || !datosIdiomas[idioma]) {
        mostrarNotificacion('Error: idioma no válido', 'error');
        return;
    }

    mostrarSpinner(true);
    
    estadoApp.leccionActual.idioma = idioma;
    estadoApp.leccionActual.numero = 0;
    estadoApp.leccionActual.ejercicioActual = 0;
    estadoApp.leccionActual.respuestasCorrectas = 0;
    
    setTimeout(() => {
        generarLecciones(idioma);
        mostrarLecciones();
        mostrarSpinner(false);
    }, 1000);
}

function generarLecciones(idioma) {
    const datos = datosIdiomas[idioma];
    const ejercicios = [];
    
    // Agrupar frases por categoría
    const categorias = ['saludos', 'cortesia', 'basico', 'familia', 'naturaleza'];
    
    categorias.forEach(categoria => {
        const frasesCat = datos.frases.filter(f => f.categoria === categoria);
        
        frasesCat.forEach((frase, index) => {
            // Ejercicio de traducción español -> idioma nativo
            ejercicios.push({
                tipo: 'traduccion',
                categoria: categoria,
                pregunta: `¿Cómo se dice "${frase.original}" en ${datos.nombre}?`,
                respuestaCorrecta: frase.traduccion,
                opciones: generarOpciones(frase.traduccion, datos.frases, 'traduccion'),
                explicacion: `Pronunciación: ${frase.pronunciacion}`,
                audio: `${idioma}-${index}`,
                puntos: 10
            });
            
            // Ejercicio de comprensión idioma nativo -> español
            if (index % 2 === 0) {
                ejercicios.push({
                    tipo: 'comprension',
                    categoria: categoria,
                    pregunta: `¿Qué significa "${frase.traduccion}" en español?`,
                    respuestaCorrecta: frase.original,
                    opciones: generarOpciones(frase.original, datos.frases, 'comprension'),
                    explicacion: `En ${datos.nombre}: ${frase.traduccion} (${frase.pronunciacion})`,
                    puntos: 15
                });
            }
            
            // Ejercicio de pronunciación
            if (index % 3 === 0) {
                ejercicios.push({
                    tipo: 'pronunciacion',
                    categoria: categoria,
                    pregunta: `Escucha y selecciona la pronunciación correcta de "${frase.traduccion}"`,
                    respuestaCorrecta: frase.pronunciacion,
                    opciones: generarOpcionesPronunciacion(frase.pronunciacion, datos.frases),
                    explicacion: `La pronunciación correcta es: ${frase.pronunciacion}`,
                    audio: `${idioma}-${index}`,
                    puntos: 20
                });
            }
        });
    });
    
    // Mezclar ejercicios para variedad
    estadoApp.leccionActual.ejercicios = mezclarArray(ejercicios).slice(0, 15);
}

function generarOpciones(correcta, frases, tipo) {
    const opciones = [correcta];
    const campo = tipo === 'traduccion' ? 'traduccion' : 'original';
    const otras = frases.filter(f => f[campo] !== correcta);
    
    while (opciones.length < 4 && otras.length > 0) {
        const random = Math.floor(Math.random() * otras.length);
        opciones.push(otras[random][campo]);
        otras.splice(random, 1);
    }
    
    return mezclarArray(opciones);
}

function generarOpcionesPronunciacion(correcta, frases) {
    const opciones = [correcta];
    const otras = frases.filter(f => f.pronunciacion !== correcta);
    
    while (opciones.length < 4 && otras.length > 0) {
        const random = Math.floor(Math.random() * otras.length);
        opciones.push(otras[random].pronunciacion);
        otras.splice(random, 1);
    }
    
    return mezclarArray(opciones);
}

function mezclarArray(array) {
    const nuevo = [...array];
    for (let i = nuevo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nuevo[i], nuevo[j]] = [nuevo[j], nuevo[i]];
    }
    return nuevo;
}

function mostrarLecciones() {
    const container = document.getElementById('leccionesContainer');
    if (container) {
        container.classList.remove('hidden');
        estadoApp.ui.leccionesAbiertas = true;
        mostrarEjercicioActual();
        actualizarProgresoLeccion();
    }
}

function mostrarEjercicioActual() {
    const ejercicio = estadoApp.leccionActual.ejercicios[estadoApp.leccionActual.ejercicioActual];
    const container = document.getElementById('leccionContent');
    
    if (!ejercicio || !container) return;

    const tipoIcon = {
        'traduccion': 'fas fa-language',
        'comprension': 'fas fa-lightbulb',
        'pronunciacion': 'fas fa-volume-up'
    };

    container.innerHTML = `
        <div class="ejercicio fade-in">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <i class="${tipoIcon[ejercicio.tipo]}" style="color: var(--primary-color); font-size: 1.5rem;"></i>
                <span style="background: var(--bg-light); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem; color: var(--text-light); text-transform: capitalize;">
                    ${ejercicio.categoria}
                </span>
                <span style="margin-left: auto; color: var(--accent-color); font-weight: 600;">
                    +${ejercicio.puntos} puntos
                </span>
            </div>
            
            <h3>${ejercicio.pregunta}</h3>
            
            ${ejercicio.audio ? `
                <button class="card-btn" onclick="reproducirAudio('${ejercicio.audio}')" style="margin: 1rem 0;">
                    <i class="fas fa-volume-up"></i> Escuchar
                </button>
            ` : ''}
            
            <div class="opciones">
                ${ejercicio.opciones.map((opcion, index) => `
                    <button class="opcion" onclick="seleccionarOpcion(this, '${opcion}', '${ejercicio.respuestaCorrecta}', ${ejercicio.puntos})">${opcion}</button>
                `).join('')}
            </div>
            
            <div id="explicacion" class="explicacion-oculta">
                <div style="background: var(--bg-light); padding: 1rem; border-radius: 12px; border-left: 4px solid var(--primary-color); margin-top: 1rem;">
                    <p><strong>💡 Explicación:</strong> ${ejercicio.explicacion}</p>
                </div>
            </div>
        </div>
    `;
}

function seleccionarOpcion(elemento, seleccionada, correcta, puntos) {
    // Desactivar todas las opciones
    document.querySelectorAll('.opcion').forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correcta) {
            btn.classList.add('correcta');
        } else if (btn === elemento && seleccionada !== correcta) {
            btn.classList.add('incorrecta');
        }
    });
    
    // Mostrar explicación con animación
    const explicacion = document.getElementById('explicacion');
    if (explicacion) {
        explicacion.classList.remove('explicacion-oculta');
        explicacion.style.animation = 'fadeIn 0.5s ease-out';
    }
    
    // Reproducir sonido y mostrar feedback
    const esCorrecta = seleccionada === correcta;
    
    if (esCorrecta) {
        estadoApp.leccionActual.respuestasCorrectas++;
        mostrarNotificacion(`¡Correcto! +${puntos} puntos`, 'success', 2000);
        
        // Actualizar progreso
        const progreso = estadoApp.usuario.progreso[estadoApp.leccionActual.idioma];
        if (progreso < 100) {
            estadoApp.usuario.progreso[estadoApp.leccionActual.idioma] = Math.min(100, progreso + 2);
            guardarProgreso();
            actualizarProgresoVisual();
        }
    } else {
        mostrarNotificacion('Incorrecto. ¡Sigue intentando!', 'warning', 2000);
    }
    
    // Habilitar botón siguiente
    const btnSiguiente = document.getElementById('btnSiguiente');
    if (btnSiguiente) {
        btnSiguiente.disabled = false;
        btnSiguiente.classList.add('pulse');
    }
}

function leccionSiguiente() {
    estadoApp.leccionActual.ejercicioActual++;
    
    if (estadoApp.leccionActual.ejercicioActual >= estadoApp.leccionActual.ejercicios.length) {
        // Lección completada
        completarLeccion();
    } else {
        mostrarEjercicioActual();
        actualizarProgresoLeccion();
    }
    
    // Actualizar controles
    const btnAnterior = document.getElementById('btnAnterior');
    const btnSiguiente = document.getElementById('btnSiguiente');
    
    if (btnAnterior) btnAnterior.disabled = estadoApp.leccionActual.ejercicioActual === 0;
    if (btnSiguiente) {
        btnSiguiente.disabled = true;
        btnSiguiente.classList.remove('pulse');
    }
}

function leccionAnterior() {
    if (estadoApp.leccionActual.ejercicioActual > 0) {
        estadoApp.leccionActual.ejercicioActual--;
        mostrarEjercicioActual();
        actualizarProgresoLeccion();
        
        // Actualizar controles
        const btnAnterior = document.getElementById('btnAnterior');
        const btnSiguiente = document.getElementById('btnSiguiente');
        
        if (btnAnterior) btnAnterior.disabled = estadoApp.leccionActual.ejercicioActual === 0;
        if (btnSiguiente) btnSiguiente.disabled = false;
    }
}

function completarLeccion() {
    const porcentajeCorrectas = (estadoApp.leccionActual.respuestasCorrectas / estadoApp.leccionActual.ejercicios.length) * 100;
    const nombreIdioma = datosIdiomas[estadoApp.leccionActual.idioma].nombre;
    
    let mensaje, tipo;
    if (porcentajeCorrectas >= 80) {
        mensaje = `¡Excelente trabajo! Completaste la lección de ${nombreIdioma} con ${porcentajeCorrectas.toFixed(0)}% de aciertos.`;
        tipo = 'success';
        otorgarLogro('dedicado');
    } else if (porcentajeCorrectas >= 60) {
        mensaje = `¡Bien hecho! Completaste la lección de ${nombreIdioma} con ${porcentajeCorrectas.toFixed(0)}% de aciertos.`;
        tipo = 'info';
    } else {
        mensaje = `Lección completada. Obtuviste ${porcentajeCorrectas.toFixed(0)}% de aciertos. ¡Sigue practicando!`;
        tipo = 'warning';
    }
    
    mostrarNotificacion(mensaje, tipo, 5000);
    
    setTimeout(() => {
        cerrarLecciones();
        // Sugerir usar el chat para practicar
        mostrarNotificacion('💬 ¿Quieres practicar conversación? ¡Prueba nuestro chat interactivo!', 'info', 6000);
    }, 2000);
}

function actualizarProgresoLeccion() {
    const progreso = (estadoApp.leccionActual.ejercicioActual / estadoApp.leccionActual.ejercicios.length) * 100;
    const elementoProgreso = document.getElementById('progresoLeccion');
    const textoProgreso = document.getElementById('progresoTexto');
    
    if (elementoProgreso) elementoProgreso.style.width = `${progreso}%`;
    if (textoProgreso) textoProgreso.textContent = `${estadoApp.leccionActual.ejercicioActual}/${estadoApp.leccionActual.ejercicios.length}`;
}

function cerrarLecciones() {
    const container = document.getElementById('leccionesContainer');
    if (container) {
        container.classList.add('hidden');
        estadoApp.ui.leccionesAbiertas = false;
    }
}

// Sistema de traducción mejorado
function traducirAutomaticamente() {
    const textoOrigen = document.getElementById('textoOrigen').value.trim();
    const idiomaOrigen = document.getElementById('idiomaOrigen').value;
    const idiomaDestino = document.getElementById('idiomaDestino').value;
    
    if (!textoOrigen) {
        document.getElementById('textoDestino').value = '';
        return;
    }
    
    mostrarSpinner(true);
    
    // Simular delay de traducción
    setTimeout(() => {
        const traduccion = realizarTraduccion(textoOrigen, idiomaOrigen, idiomaDestino);
        document.getElementById('textoDestino').value = traduccion;
        mostrarSpinner(false);
        
        // Incrementar contador para logro
        const contadorTraducciones = localStorage.getItem('contador-traducciones') || 0;
        localStorage.setItem('contador-traducciones', parseInt(contadorTraducciones) + 1);
        
        if (parseInt(contadorTraducciones) + 1 >= 10) {
            otorgarLogro('traductor_novato');
        }
    }, 500);
}

function traducir() {
    traducirAutomaticamente();
}

function realizarTraduccion(texto, origen, destino) {
    const textoLower = texto.toLowerCase().trim();
    
    // Diccionario expandido
    const diccionarios = {
        'es-guarani': crearDiccionario(datosIdiomas.guarani.frases, 'original', 'traduccion'),
        'es-quechua': crearDiccionario(datosIdiomas.quechua.frases, 'original', 'traduccion'),
        'es-aimara': crearDiccionario(datosIdiomas.aimara.frases, 'original', 'traduccion'),
        'guarani-es': crearDiccionario(datosIdiomas.guarani.frases, 'traduccion', 'original'),
        'quechua-es': crearDiccionario(datosIdiomas.quechua.frases, 'traduccion', 'original'),
        'aimara-es': crearDiccionario(datosIdiomas.aimara.frases, 'traduccion', 'original')
    };
    
    const claveDiccionario = `${origen}-${destino}`;
    const diccionario = diccionarios[claveDiccionario];
    
    if (diccionario) {
        // Buscar coincidencia exacta
        for (const [clave, valor] of Object.entries(diccionario)) {
            if (clave.toLowerCase() === textoLower) {
                return valor;
            }
        }
        
        // Buscar coincidencias parciales
        for (const [clave, valor] of Object.entries(diccionario)) {
            if (textoLower.includes(clave.toLowerCase()) || clave.toLowerCase().includes(textoLower)) {
                return valor;
            }
        }
    }
    
    // Si no se encuentra traducción
    const idiomas = {
        'es': 'español',
        'guarani': 'guaraní',
        'quechua': 'quechua',
        'aimara': 'aimara'
    };
    
    return `[No encontré traducción de "${texto}" de ${idiomas[origen]} a ${idiomas[destino]}. ¡Sigue aprendiendo para expandir tu vocabulario!]`;
}

function crearDiccionario(frases, campoOrigen, campoDestino) {
    const diccionario = {};
    frases.forEach(frase => {
        diccionario[frase[campoOrigen].toLowerCase()] = frase[campoDestino];
    });
    return diccionario;
}

function intercambiarIdiomas() {
    const origen = document.getElementById('idiomaOrigen');
    const destino = document.getElementById('idiomaDestino');
    const textoOrigen = document.getElementById('textoOrigen');
    const textoDestino = document.getElementById('textoDestino');
    
    // Intercambiar selecciones
    const tempIdioma = origen.value;
    origen.value = destino.value;
    destino.value = tempIdioma;
    
    // Intercambiar textos
    const tempTexto = textoOrigen.value;
    textoOrigen.value = textoDestino.value;
    textoDestino.value = tempTexto;
    
    // Traducir nuevamente si hay texto
    if (textoOrigen.value.trim()) {
        setTimeout(traducirAutomaticamente, 100);
    }
}

function mostrarTraductor() {
    document.querySelector('#traductor').scrollIntoView({ behavior: 'smooth' });
}

// Sistema de chat conversacional mejorado
function abrirChat() {
    if (!estadoApp.usuario.configuracionCompleta) {
        mostrarConfiguracion();
        mostrarNotificacion('Primero completa tu configuración para usar el chat', 'info');
        return;
    }
    
    estadoApp.chat.activo = true;
    estadoApp.chat.idioma = estadoApp.usuario.idioma;
    estadoApp.ui.chatAbierto = true;
    
    const chatContainer = document.getElementById('chatContainer');
    const chatFab = document.querySelector('.chat-fab');
    
    if (chatContainer) chatContainer.classList.remove('hidden');
    if (chatFab) chatFab.style.display = 'none';
    
    // Configurar el chat
    const chatIdioma = document.getElementById('chatIdioma');
    if (chatIdioma) chatIdioma.textContent = datosIdiomas[estadoApp.usuario.idioma].nombre;
    
    // Mensaje de bienvenida si es la primera vez
    if (estadoApp.chat.mensajes.length === 0) {
        iniciarConversacion();
    }
    
    // Enfocar input
    const chatInput = document.getElementById('chatInputText');
    if (chatInput) {
        setTimeout(() => chatInput.focus(), 100);
    }
}

function cerrarChat() {
    const chatContainer = document.getElementById('chatContainer');
    const chatFab = document.querySelector('.chat-fab');
    
    if (chatContainer) chatContainer.classList.add('hidden');
    if (chatFab) chatFab.style.display = 'flex';
    
    estadoApp.chat.activo = false;
    estadoApp.ui.chatAbierto = false;
}

function iniciarConversacion() {
    const nombreIdioma = datosIdiomas[estadoApp.usuario.idioma].nombre;
    const saludo = datosIdiomas[estadoApp.usuario.idioma].saludo;
    
    agregarMensajeBot(`¡Hola! Soy tu asistente para practicar ${nombreIdioma}. 👋`);
    
    setTimeout(() => {
        agregarMensajeBot(`Vamos a tener una conversación. Te haré preguntas y tú responderás en ${nombreIdioma}. ¿Estás listo?`);
    }, 1000);
    
    setTimeout(() => {
        agregarMensajeBot(`Empecemos con algo básico. ¿Sabes cómo decir "hola" en ${nombreIdioma}? 🤔`);
    }, 2000);
}

function enviarMensaje() {
    const input = document.getElementById('chatInputText');
    const mensaje = input.value.trim();
    
    if (!mensaje) return;
    
    agregarMensajeUsuario(mensaje);
    input.value = '';
    
    // Mostrar indicador de escritura
    mostrarIndicadorEscritura();
    
    // Procesar respuesta del bot
    setTimeout(() => {
        ocultarIndicadorEscritura();
        procesarRespuestaBot(mensaje);
    }, 1500);
}

function agregarMensajeUsuario(mensaje) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = 'message user';
    mensajeDiv.textContent = mensaje;
    chatMessages.appendChild(mensajeDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    estadoApp.chat.mensajes.push({ tipo: 'usuario', contenido: mensaje, timestamp: Date.now() });
}

function agregarMensajeBot(mensaje) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = 'message bot';
    mensajeDiv.innerHTML = mensaje; // Permitir HTML para emojis y formato
    chatMessages.appendChild(mensajeDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    estadoApp.chat.mensajes.push({ tipo: 'bot', contenido: mensaje, timestamp: Date.now() });
}

function mostrarIndicadorEscritura() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const indicador = document.createElement('div');
    indicador.className = 'message bot typing-indicator';
    indicador.id = 'typingIndicator';
    indicador.innerHTML = '<span>●</span><span>●</span><span>●</span> Escribiendo...';
    chatMessages.appendChild(indicador);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function ocultarIndicadorEscritura() {
    const indicador = document.getElementById('typingIndicator');
    if (indicador) indicador.remove();
}

function procesarRespuestaBot(mensajeUsuario) {
    const idioma = estadoApp.chat.idioma;
    const datos = datosIdiomas[idioma];
    const mensajeLower = mensajeUsuario.toLowerCase().trim();
    
    estadoApp.chat.preguntasRealizadas++;
    
    let respuestaBot = '';
    let esCorrecta = false;
    let fraseEncontrada = null;
    
    // Buscar coincidencias en las frases conocidas
    for (let frase of datos.frases) {
        const traduccionLower = frase.traduccion.toLowerCase();
        const originalLower = frase.original.toLowerCase();
        
        if (mensajeLower.includes(traduccionLower) || 
            traduccionLower.includes(mensajeLower) ||
            mensajeLower.includes(originalLower)) {
            esCorrecta = true;
            fraseEncontrada = frase;
            break;
        }
    }
    
    if (esCorrecta && fraseEncontrada) {
        const respuestasPositivas = [
            `¡Excelente! 🎉 "${fraseEncontrada.traduccion}" es correcto.`,
            `¡Muy bien! 👏 Pronunciación: ${fraseEncontrada.pronunciacion}`,
            `¡Perfecto! ✨ Estás aprendiendo rápido.`,
            `¡Correcto! 🌟 Esa es la respuesta exacta.`
        ];
        respuestaBot = respuestasPositivas[Math.floor(Math.random() * respuestasPositivas.length)];
        
        // Añadir información extra ocasionalmente
        if (Math.random() > 0.7) {
            respuestaBot += ` Esta palabra pertenece a la categoría de ${fraseEncontrada.categoria}.`;
        }
    } else {
        const frasesAyuda = datos.frases.filter(f => f.categoria === 'saludos' || f.categoria === 'basico');
        const fraseAyuda = frasesAyuda[Math.floor(Math.random() * frasesAyuda.length)];
        
        respuestaBot = `Hmm, no exactamente. 🤔 Te doy una pista: "${fraseAyuda.original}" se dice "${fraseAyuda.traduccion}". ¡Inténtalo de nuevo!`;
    }
    
    agregarMensajeBot(respuestaBot);
    
    // Siguiente pregunta después de un tiempo
    setTimeout(() => {
        if (estadoApp.chat.activo) {
            hacerSiguientePregunta();
        }
    }, 2500);
    
    // Otorgar logro por conversaciones
    if (estadoApp.chat.preguntasRealizadas >= 5) {
        otorgarLogro('conversador');
    }
}

function hacerSiguientePregunta() {
    const datos = datosIdiomas[estadoApp.chat.idioma];
    const preguntasVariadas = [
        () => {
            const frase = datos.frases[Math.floor(Math.random() * datos.frases.length)];
            return `¿Cómo se dice "${frase.original}" en ${datos.nombre}? 🤓`;
        },
        () => {
            const frase = datos.frases[Math.floor(Math.random() * datos.frases.length)];
            return `¿Qué significa "${frase.traduccion}" en español? 🧐`;
        },
        () => {
            const categoria = ['familia', 'naturaleza', 'cortesia'][Math.floor(Math.random() * 3)];
            const fraseCat = datos.frases.find(f => f.categoria === categoria);
            return `Dime una palabra relacionada con ${categoria} en ${datos.nombre}. Por ejemplo: "${fraseCat.traduccion}" 🌿`;
        },
        () => {
            return `¡Vamos a practicar pronunciación! Escribe cualquier palabra que sepas en ${datos.nombre} y te ayudo con la pronunciación 🗣️`;
        }
    ];
    
    const preguntaFn = preguntasVariadas[Math.floor(Math.random() * preguntasVariadas.length)];
    const pregunta = preguntaFn();
    
    agregarMensajeBot(pregunta);
    
    // Actualizar badge del chat
    const badge = document.getElementById('chatBadge');
    if (badge && !estadoApp.chat.activo) {
        badge.classList.remove('hidden');
        badge.textContent = '!';
    }
}

// Información cultural mejorada
function mostrarCultura(idioma) {
    const datos = datosCulturales[idioma];
    const datosIdioma = datosIdiomas[idioma];
    
    if (!datos) return;
    
    const modalContent = `
        <div class="modal">
            <div class="modal-content" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">
                        ${idioma === 'guarani' ? '🌿' : idioma === 'quechua' ? '⛰️' : '☀️'}
                    </div>
                    <h2 style="color: var(--primary-color); margin-bottom: 0.5rem;">${datos.titulo}</h2>
                    <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 1rem;">
                        <span style="background: var(--bg-light); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem;">
                            📍 ${datosIdioma.region}
                        </span>
                        <span style="background: var(--bg-light); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem;">
                            👥 ${datosIdioma.hablantes} hablantes
                        </span>
                    </div>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <p style="line-height: 1.6; color: var(--text-light);">${datos.descripcion}</p>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: var(--text-color); margin-bottom: 1rem;">📜 Historia</h3>
                    <p style="line-height: 1.6; color: var(--text-light);">${datos.historia}</p>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: var(--text-color); margin-bottom: 1rem;">✨ Características principales</h3>
                    <ul style="list-style: none; padding: 0;">
                        ${datos.caracteristicas.map(car => `
                            <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-light); display: flex; align-items: center;">
                                <span style="color: var(--primary-color); margin-right: 0.5rem;">•</span>
                                ${car}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <h3 style="color: var(--text-color); margin-bottom: 1rem;">💫 Valores fundamentales</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        ${datos.valores.map(valor => `
                            <div style="background: var(--bg-light); padding: 1rem; border-radius: 8px; text-align: center;">
                                <span style="font-size: 0.875rem; color: var(--text-light);">${valor}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 2rem;">
                    <button class="btn-primary" onclick="iniciarLecciones('${idioma}'); this.parentElement.parentElement.parentElement.remove();">
                        <i class="fas fa-play"></i> Aprender ${datosIdioma.nombre}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = modalContent;
    modalDiv.firstElementChild.style.display = 'block';
    document.body.appendChild(modalDiv.firstElementChild);
    
    // Marcar logro de explorador cultural
    const culturasVistas = JSON.parse(localStorage.getItem('culturas-vistas') || '[]');
    if (!culturasVistas.includes(idioma)) {
        culturasVistas.push(idioma);
        localStorage.setItem('culturas-vistas', JSON.stringify(culturasVistas));
        
        if (culturasVistas.length >= 3) {
            otorgarLogro('explorador_cultural');
        }
    }
}

// Sistema de logros
function otorgarLogro(logro) {
    if (estadoApp.usuario.logros.includes(logro)) return;
    
    estadoApp.usuario.logros.push(logro);
    guardarProgreso();
    
    const datoLogro = logrosDisponibles[logro];
    if (datoLogro) {
        mostrarNotificacion(
            `🏆 ¡Logro desbloqueado! ${datoLogro.icono} ${datoLogro.nombre}: ${datoLogro.descripcion}`, 
            'success', 
            6000
        );
    }
}

// Audio (simulado)
function reproducirAudio(audioId) {
    // Simular reproducción de audio
    mostrarNotificacion('🔊 Reproduciendo audio...', 'info', 1500);
    
    // En una implementación real, aquí reproduciríamos el archivo de audio
    console.log(`Reproduciendo audio: ${audioId}`);
}

// Sistema de progreso mejorado
function actualizarProgresoVisual() {
    for (let [idioma, progreso] of Object.entries(estadoApp.usuario.progreso)) {
        const card = document.querySelector(`[data-idioma="${idioma}"]`);
        if (card) {
            const barraProgreso = card.querySelector('.progreso');
            const textoProgreso = card.querySelector('.progreso-text');
            const boton = card.querySelector('.idioma-action-btn');
            
            if (barraProgreso) {
                barraProgreso.style.width = `${progreso}%`;
                barraProgreso.setAttribute('data-progreso', progreso);
            }
            
            if (textoProgreso) {
                textoProgreso.textContent = `${progreso}% completado`;
            }
            
            if (boton) {
                if (progreso > 0) {
                    boton.innerHTML = '<i class="fas fa-play"></i> Continuar';
                } else {
                    boton.innerHTML = '<i class="fas fa-rocket"></i> Comenzar';
                }
            }
        }
    }
    
    // Verificar logro de maestro de idiomas
    const progresos = Object.values(estadoApp.usuario.progreso);
    if (progresos.every(p => p >= 50)) {
        otorgarLogro('maestro_idiomas');
    }
}

function guardarProgreso() {
    try {
        localStorage.setItem('yachay-progreso', JSON.stringify(estadoApp.usuario));
        localStorage.setItem('yachay-timestamp', Date.now().toString());
    } catch (error) {
        console.error('Error al guardar progreso:', error);
        mostrarNotificacion('Error al guardar el progreso', 'error');
    }
}

function cargarProgreso() {
    try {
        const progreso = localStorage.getItem('yachay-progreso');
        const timestamp = localStorage.getItem('yachay-timestamp');
        
        if (progreso) {
            const datosGuardados = JSON.parse(progreso);
            estadoApp.usuario = { ...estadoApp.usuario, ...datosGuardados };
            
            // Verificar si han pasado más de 24 horas para el logro de dedicación
            if (timestamp) {
                const ultimaVisita = parseInt(timestamp);
                const ahora = Date.now();
                const diferencia = ahora - ultimaVisita;
                const unDia = 24 * 60 * 60 * 1000;
                
                if (diferencia < unDia * 2) { // Menos de 2 días
                    // Incrementar racha de estudio
                    const racha = parseInt(localStorage.getItem('racha-estudio') || '0') + 1;
                    localStorage.setItem('racha-estudio', racha.toString());
                    
                    if (racha >= 7) {
                        otorgarLogro('dedicado');
                    }
                } else {
                    // Reiniciar racha
                    localStorage.setItem('racha-estudio', '1');
                }
            }
        }
    } catch (error) {
        console.error('Error al cargar progreso:', error);
        // Continuar con valores por defecto
    }
}

// Cerrar modales al hacer clic fuera
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
            estadoApp.ui.modalAbierto = false;
        }
    });
}

// Manejo de errores globales
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
    mostrarNotificacion('Ha ocurrido un error inesperado. La página se recargará automáticamente.', 'error');
    
    // Recargar después de 3 segundos
    setTimeout(() => {
        window.location.reload();
    }, 3000);
});

// Prevenir pérdida de datos
window.addEventListener('beforeunload', function(e) {
    if (estadoApp.ui.leccionesAbiertas && estadoApp.leccionActual.ejercicioActual > 0) {
        e.preventDefault();
        e.returnValue = '¿Estás seguro de que quieres salir? Perderás el progreso de la lección actual.';
        return e.returnValue;
    }
});

// Optimización de rendimiento
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pausar animaciones cuando la pestaña no está visible
        document.body.classList.add('paused');
    } else {
        // Reanudar animaciones
        document.body.classList.remove('paused');
        
        // Actualizar datos si es necesario
        if (estadoApp.usuario.configuracionCompleta) {
            actualizarProgresoVisual();
        }
    }
});

// Funciones de utilidad adicionales
function formatearTiempo(minutos) {
    if (minutos < 60) return `${minutos} min`;
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return `${horas}h ${mins}min`;
}

function obtenerSaludoPorHora() {
    const hora = new Date().getHours();
    if (hora < 12) return 'Buenos días';
    if (hora < 18) return 'Buenas tardes';
    return 'Buenas noches';
}

function esDispositivoMovil() {
    return window.innerWidth <= 768;
}

// Inicialización de animaciones CSS personalizadas
const style = document.createElement('style');
style.textContent = `
    .explicacion-oculta {
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        pointer-events: none;
    }
    
    .paused * {
        animation-play-state: paused !important;
    }
    
    @keyframes notificationSlideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

console.log('🚀 Script mejorado de Yachay cargado correctamente');
console.log('📊 Estado inicial:', estadoApp);