// ========================================
// SVG ICONS - Professional Legal Icons
// ========================================
const ICONS = {
    scales: `<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(30, 20)">
            <!-- Envelope -->
            <rect x="20" y="90" width="200" height="110" rx="12" fill="none" />
            <polyline points="20,90 120,155 220,90" fill="none" />
            <!-- Legal base -->
            <line x1="60" y1="215" x2="180" y2="215" />
            <line x1="80" y1="215" x2="80" y2="245" />
            <line x1="120" y1="215" x2="120" y2="245" />
            <line x1="160" y1="215" x2="160" y2="245" />
            <!-- Check -->
            <polyline points="75,150 105,175 165,115" stroke="#D4AF37" stroke-width="15" />
        </g>
    </svg>`,

    dashboard: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,

    bell: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,

    folder: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,

    search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,

    document: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,

    message: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,

    email: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,

    audio: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,

    whatsapp: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,

    checkCircle: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,

    clock: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,

    alertCircle: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,

    briefcase: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,

    gavel: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2l6 6-4 4-6-6z"/><path d="M4 12l6 6-4 4-6-6z"/><path d="M8 8l8 8"/><path d="M3 21h18"/></svg>`,

    plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,

    menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`
};

// ========================================
// TRANSLATIONS
// ========================================
const translations = {
    es: {
        app_title: "LexInbox",
        app_subtitle: "Integra tus comunicaciones",
        nav_dashboard: "Panel Principal",
        nav_urgencies: "Urgencias",
        nav_cases: "Expedientes",
        nav_search: "Búsqueda Avanzada",
        nav_docs: "Documentación",
        dashboard_title: "Panel de Control",
        dashboard_subtitle: "Visión general de la actividad del despacho",
        stat_urgent: "Asuntos Urgentes",
        stat_pending: "Comunicaciones Pendientes",
        stat_active_cases: "Expedientes Activos",
        stat_recent_docs: "Documentos Recientes",
        urgent_matters: "Asuntos Prioritarios",
        see_all_urgencies: "Ver Todas las Urgencias",
        advanced_search: "Búsqueda Avanzada",
        manage_cases: "Gestionar Expedientes",
        case_title_prefix: "Custodia – ",
        client_label: "Cliente: ",
        tab_summary: "Resumen Ejecutivo",
        tab_timeline: "Cronología",
        tab_docs: "Documentación",
        whatsapp_msgs: "Mensajes WhatsApp",
        email_correspondence: "Correspondencia Email",
        pending_actions: "Acciones Pendientes",
        timeline_title: "Cronología Completa del Expediente",
        timeline_subtitle: "Todas las comunicaciones unificadas",
        doc_archive: "Archivo Documental",
        search_title: "Búsqueda Avanzada",
        search_subtitle: "Sistema de búsqueda inteligente en todas las comunicaciones",
        search_placeholder: "Buscar en WhatsApp, Email, Transcripciones y Documentos...",
        search_min_chars: "Introduzca al menos 3 caracteres para iniciar la búsqueda",
        results_found: "resultados encontrados",
        urgencies_title: "Asuntos Urgentes",
        urgencies_subtitle: "Comunicaciones que requieren atención inmediata",
        priority_tray: "Bandeja de Prioridades",
        cases_title: "Expedientes Activos",
        cases_subtitle: "Gestión integral de casos",
        urgency_count: "urgencia(s)",
        message_count: "mensaje(s)",
        login_title: "Acceso Profesional",
        login_subtitle: "Introduce tus credenciales",
        login_user: "Usuario",
        login_pass: "Contraseña",
        login_btn: "Acceder al Panel",
        login_footer: "LexInbox · Sistema de Gestión Legal Seguro",
        btn_new_case: "Nuevo Expediente",
        new_case_title: "Alta de Nuevo Expediente",
        new_case_subtitle: "Configure los datos y fuentes de comunicación del caso",
        field_case_name: "Nombre del Expediente / Asunto",
        field_case_name_placeholder: "Ej: Divorcio - Garcia vs Perez",
        field_client: "Cliente",
        field_client_placeholder: "Nombre completo del cliente",
        field_phones: "Teléfonos Vinculados (WhatsApp)",
        field_phones_hint: "Añada los números de móvil para importar chats automáticamente",
        field_emails: "Emails Vinculados",
        field_emails_hint: "Añada direcciones de email para sincronizar correspondencia",
        btn_add: "Añadir",
        btn_save: "Guardar Expediente",
        btn_cancel: "Cancelar",
        login_features: [
            "Centraliza WhatsApp + Email + documentos en un solo panel jurídico.",
            "Clasifica automáticamente cada mensaje, foto, PDF o nota de voz en el caso correcto.",
            "Transcribe audios y los convierte en texto buscable y resumido.",
            "Detecta urgencias y plazos del juzgado de manera automática.",
            "Genera resúmenes para no tener que leer todas las conversaciones o correos.",
            "Construye la línea temporal del caso con toda la información fusionada.",
            "Buscador inteligente: encuentra cualquier dato en segundos.",
            "Gestiona documentos y los ordena sin que el abogado tenga que hacer nada.",
            "Reduce errores y olvidos, aumentando el control sobre los casos.",
            "Acceso seguro con usuario y contraseña, pensado para confidencialidad jurídica."
        ]
    },
    ca: {
        app_title: "LexInbox",
        app_subtitle: "Integra les teves comunicacions",
        nav_dashboard: "Tauler Principal",
        nav_urgencies: "Urgències",
        nav_cases: "Expedients",
        nav_search: "Cerca Avançada",
        nav_docs: "Documentació",
        dashboard_title: "Tauler de Control",
        dashboard_subtitle: "Visió general de l'activitat del despatx",
        stat_urgent: "Assumptes Urgents",
        stat_pending: "Comunicacions Pendents",
        stat_active_cases: "Expedients Actius",
        stat_recent_docs: "Documents Recents",
        urgent_matters: "Assumptes Prioritaris",
        see_all_urgencies: "Veure Totes les Urgències",
        advanced_search: "Cerca Avançada",
        manage_cases: "Gestionar Expedients",
        case_title_prefix: "Custòdia – ",
        client_label: "Client: ",
        tab_summary: "Resum Executiu",
        tab_timeline: "Cronologia",
        tab_docs: "Documentació",
        whatsapp_msgs: "Missatges WhatsApp",
        email_correspondence: "Correspondència Email",
        pending_actions: "Accions Pendents",
        timeline_title: "Cronologia Completa de l'Expedient",
        timeline_subtitle: "Totes les comunicacions unificades",
        doc_archive: "Arxiu Documental",
        search_title: "Cerca Avançada",
        search_subtitle: "Sistema de cerca intel·ligent en totes les comunicacions",
        search_placeholder: "Cerca a WhatsApp, Email, Transcripcions i Documents...",
        search_min_chars: "Introdueixi almenys 3 caràcters per iniciar la cerca",
        results_found: "resultats trobats",
        urgencies_title: "Assumptes Urgents",
        urgencies_subtitle: "Comunicacions que requereixen atenció immediata",
        priority_tray: "Safata de Prioritats",
        cases_title: "Expedients Actius",
        cases_subtitle: "Gestió integral de casos",
        urgency_count: "urgència(es)",
        message_count: "missatge(s)",
        login_title: "Accés Professional",
        login_subtitle: "Introdueix les teves credencials",
        login_user: "Usuari",
        login_pass: "Contrasenya",
        login_btn: "Accedir al Tauler",
        login_footer: "LexInbox · Sistema de Gestió Legal Segur",
        btn_new_case: "Nou Expedient",
        new_case_title: "Alta de Nou Expedient",
        new_case_subtitle: "Configuri les dades i fonts de comunicació del cas",
        field_case_name: "Nom de l'Expedient / Assumpte",
        field_case_name_placeholder: "Ex: Divorci - Garcia vs Perez",
        field_client: "Client",
        field_client_placeholder: "Nom complet del client",
        field_phones: "Telèfons Vinculats (WhatsApp)",
        field_phones_hint: "Afegeixi els números de mòbil per importar xats automàticament",
        field_emails: "Emails Vinculats",
        field_emails_hint: "Afegeixi adreces d'email per sincronitzar correspondència",
        btn_add: "Afegir",
        btn_save: "Guardar Expedient",
        btn_cancel: "Cancel·lar",
        login_features: [
            "Centralitza WhatsApp + Email + documents en un sol panell jurídic.",
            "Classifica automàticament cada missatge, foto, PDF o nota de veu al cas correcte.",
            "Transcriu àudios i els converteix en text cercable i resumit.",
            "Detecta urgències i terminis del jutjat de manera automàtica.",
            "Genera resums perquè no calgui llegir totes les converses o correos.",
            "Construeix la línia temporal del cas amb tota la informació fusionada.",
            "Cercador intel·ligent: troba qualsevol dada en segons.",
            "Gestiona documents i els ordena sense que l'advocat hagi de fer res.",
            "Redueix errors i oblits, augmentant el control sobre els casos.",
            "Accés segur amb usuari i contrasenya, pensat per confidencialitat jurídica."
        ]
    }
};

// ========================================
// MOCK DATA (SINGLE SOURCE OF TRUTH)
// ========================================
const mockData = {
    dashboard: {
        urgencias: [
            {
                id: 1,
                caso: "Custodia – María R.",
                fuente: "WhatsApp",
                mensaje: "He recibido una citación para mañana.",
                fecha: "2025-02-03 09:10"
            },
            {
                id: 2,
                caso: "Penal – A. Gómez",
                fuente: "Nota de voz",
                mensaje: "La policia m'ha citat aquest divendres. (Audio en catalán)",
                fecha: "2025-02-03 08:47"
            },
            {
                id: 3,
                caso: "Laboral – J. Martínez",
                fuente: "Email",
                mensaje: "Despido improcedente. Necesito asesoramiento urgente.",
                fecha: "2025-02-03 07:30"
            }
        ],
        mensajes_pendientes: 17,
        casos_activos: 14,
        documentos_nuevos: 5
    },

    caso_maria: {
        caso: "Custodia – María R.",
        cliente: "María Rodríguez",
        estado: "Activo",
        timeline: [
            {
                hora: "08:59",
                tipo: "email",
                contenido: "Notificación del juzgado (PDF adjunto)",
                icono: ICONS.email
            },
            {
                hora: "09:05",
                tipo: "audio",
                contenido: "Transcripción de nota de voz: Preocupación por las visitas. El padre no permite ver a los niños desde el sábado.",
                icono: ICONS.audio
            },
            {
                hora: "09:10",
                tipo: "whatsapp",
                contenido: "No me deja ver a los niños desde el sábado. ¿Qué puedo hacer?",
                icono: ICONS.whatsapp
            },
            {
                hora: "10:22",
                tipo: "email",
                contenido: "Correo del juzgado confirmando plazo de 48h para presentar el escrito.",
                icono: ICONS.email
            },
            {
                hora: "11:15",
                tipo: "whatsapp",
                contenido: "¿Has podido revisar la notificación? Estoy muy preocupada.",
                icono: ICONS.whatsapp
            }
        ],
        documentos: [
            {
                nombre: "Notificación Juzgado.pdf",
                fecha: "03/02/2025 08:59",
                tipo: "PDF",
                tamaño: "245 KB"
            },
            {
                nombre: "Convenio Regulador.pdf",
                fecha: "28/01/2025 14:30",
                tipo: "PDF",
                tamaño: "1.2 MB"
            },
            {
                nombre: "Sentencia Divorcio.pdf",
                fecha: "15/01/2025 10:00",
                tipo: "PDF",
                tamaño: "890 KB"
            }
        ],
        resumen: {
            ultimos_mensajes: [
                {
                    fuente: "WhatsApp",
                    hora: "11:15",
                    texto: "¿Has podido revisar la notificación? Estoy muy preocupada."
                },
                {
                    fuente: "WhatsApp",
                    hora: "09:10",
                    texto: "No me deja ver a los niños desde el sábado. ¿Qué puedo hacer?"
                }
            ],
            ultimos_emails: [
                {
                    asunto: "Confirmación plazo presentación",
                    hora: "10:22",
                    remitente: "Juzgado de Familia nº3"
                },
                {
                    asunto: "Notificación judicial",
                    hora: "08:59",
                    remitente: "Juzgado de Familia nº3"
                }
            ],
            proximas_acciones: [
                "Presentar escrito antes del viernes 05/02/2025",
                "Contactar con María para reunión preparatoria",
                "Revisar convenio regulador vigente"
            ]
        }
    },

    searchResults: [
        {
            fuente: "Email del Juzgado",
            hora: "10:22",
            contenido: "Plazo máximo 48h para presentar el escrito de alegaciones.",
            tipo: "email",
            highlight: "plazo"
        },
        {
            fuente: "WhatsApp – María R.",
            hora: "09:10",
            contenido: "He recibido una notificación del juzgado esta mañana.",
            tipo: "whatsapp",
            highlight: "juzgado"
        },
        {
            fuente: "PDF adjunto – Página 2",
            hora: "08:59",
            contenido: "Presentar antes del viernes 5 de febrero de 2025 a las 14:00h.",
            tipo: "documento",
            highlight: "plazo"
        },
        {
            fuente: "Transcripción audio",
            hora: "09:05",
            contenido: "El juzgado me ha enviado un papel que no entiendo bien.",
            tipo: "audio",
            highlight: "juzgado"
        }
    ],

    casos_list: [
        {
            id: 1,
            titulo: "Custodia – María R.",
            cliente: "María Rodríguez",
            urgencias: 3,
            mensajes: 5
        },
        {
            titulo: "Penal – A. Gómez",
            cliente: "Antonio Gómez",
            urgencias: 1,
            mensajes: 0
        },
        {
            titulo: "Laboral – J. Martínez",
            cliente: "Juan Martínez",
            urgencias: 1,
            mensajes: 2
        }
    ]
};

// ========================================
// APP STATE
// ========================================
let currentView = 'dashboard';
let currentLanguage = 'es';
let isLoggedIn = false;
let tempPhones = [];
let tempEmails = [];

function t(key) {
    return translations[currentLanguage][key] || key;
}

// ========================================
// SECURITY FUNCTIONS
// ========================================

function handleLogin(event) {
    if (event) event.preventDefault();
    isLoggedIn = true;
    render();
}

function handleLogout() {
    isLoggedIn = false;
    currentView = 'dashboard';
    render();
}

function renderLogin() {
    // Get the features list for selected language
    const features = translations[currentLanguage].login_features;

    return `
        <div class="login-container">
            <div class="login-card fade-in">
                <div class="login-form-side">
                    <div class="login-header">
                        <div class="login-logo">${ICONS.scales}</div>
                        <h1 class="login-title">LexInbox</h1>
                        <p class="login-subtitle">${t('login_subtitle')}</p>
                    </div>
                    
                    <form onsubmit="handleLogin(event)">
                        <div class="login-form-group">
                            <label class="login-label">${t('login_user')}</label>
                            <input type="text" class="login-input" placeholder="admin" required>
                        </div>
                        
                        <div class="login-form-group">
                            <label class="login-label">${t('login_pass')}</label>
                            <input type="password" class="login-input" placeholder="••••••••" required>
                        </div>
                        
                        <button type="submit" class="login-btn">
                            ${t('login_btn')}
                        </button>
                    </form>

                    <div class="login-footer">
                        <p style="margin-bottom: 1rem;">${t('login_footer')}</p>
                        
                        <div style="display: flex; justify-content: center; gap: 0.5rem; margin-top: 1rem;">
                            <button onclick="setLanguage('es')" 
                                style="border: 1px solid var(--accent-gold); padding: 4px 12px; border-radius: 4px; cursor: pointer; color: var(--text-gray); ${currentLanguage === 'es' ? 'background: var(--bg-light-gray); font-weight: bold;' : 'background: white; opacity: 0.6;'}">
                                ES
                            </button>
                            <button onclick="setLanguage('ca')" 
                                style="border: 1px solid var(--accent-gold); padding: 4px 12px; border-radius: 4px; cursor: pointer; color: var(--text-gray); ${currentLanguage === 'ca' ? 'background: var(--bg-light-gray); font-weight: bold;' : 'background: white; opacity: 0.6;'}">
                                CA
                            </button>
                        </div>
                    </div>
                </div>

                <div class="login-info-side">
                    <h3 style="font-family: var(--font-serif); font-size: 1.75rem; margin-bottom: 2rem; color: var(--accent-gold-light); border-bottom: 1px solid rgba(212,175,55,0.3); padding-bottom: 1rem;">
                        ${currentLanguage === 'es' ? '¿Por qué LexInbox?' : 'Per què LexInbox?'}
                    </h3>
                    <ul class="feature-list">
                        ${features.map(feature => `
                            <li class="feature-item">
                                <span class="feature-icon">✓</span>
                                <span>${feature}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// ========================================
// RENDER FUNCTIONS
// ========================================

function setLanguage(lang) {
    currentLanguage = lang;
    render();
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
}

function renderSidebar() {
    const activeLangStyle = "color: var(--primary-navy); font-weight: bold; background: var(--accent-gold-light);";
    const inactiveLangStyle = "color: rgba(255,255,255,0.7); background: transparent;";

    return `
        <div class="mobile-overlay" onclick="closeSidebar()"></div>
        <aside class="sidebar">
            <div class="sidebar-logo">
                <h1>${ICONS.scales} ${t('app_title')}</h1>
                <p>${t('app_subtitle')}</p>
            </div>

            <div style="padding: 0 2rem 1.5rem 2rem; display: flex; gap: 0.5rem;">
                <button onclick="setLanguage('es')" 
                    style="border: 1px solid var(--accent-gold); padding: 4px 8px; border-radius: 4px; cursor: pointer; flex: 1; ${currentLanguage === 'es' ? activeLangStyle : inactiveLangStyle}">
                    ES
                </button>
                <button onclick="setLanguage('ca')" 
                    style="border: 1px solid var(--accent-gold); padding: 4px 8px; border-radius: 4px; cursor: pointer; flex: 1; ${currentLanguage === 'ca' ? activeLangStyle : inactiveLangStyle}">
                    CA
                </button>
            </div>

            <nav>
                <ul class="sidebar-nav">
                    <li class="sidebar-nav-item">
                        <a href="#" class="sidebar-nav-link ${currentView === 'dashboard' ? 'active' : ''}" onclick="navigateTo('dashboard')">
                            <span class="sidebar-nav-icon">${ICONS.dashboard}</span>
                            ${t('nav_dashboard')}
                        </a>
                    </li>
                    <li class="sidebar-nav-item">
                        <a href="#" class="sidebar-nav-link ${currentView === 'urgencias' ? 'active' : ''}" onclick="navigateTo('urgencias')">
                            <span class="sidebar-nav-icon">${ICONS.bell}</span>
                            ${t('nav_urgencies')}
                        </a>
                    </li>
                    <li class="sidebar-nav-item">
                        <a href="#" class="sidebar-nav-link ${currentView === 'casos' || currentView === 'nuevo_caso' ? 'active' : ''}" onclick="navigateTo('casos')">
                            <span class="sidebar-nav-icon">${ICONS.briefcase}</span>
                            ${t('nav_cases')}
                        </a>
                    </li>
                    <li class="sidebar-nav-item">
                        <a href="#" class="sidebar-nav-link ${currentView === 'buscar' ? 'active' : ''}" onclick="navigateTo('buscar')">
                            <span class="sidebar-nav-icon">${ICONS.search}</span>
                            ${t('nav_search')}
                        </a>
                    </li>
                    <li class="sidebar-nav-item">
                        <a href="#" class="sidebar-nav-link" onclick="navigateTo('documentos')">
                            <span class="sidebar-nav-icon">${ICONS.document}</span>
                            ${t('nav_docs')}
                        </a>
                    </li>
                </ul>
            </nav>
            
            <div style="padding: 2rem; position: absolute; bottom: 0; width: 100%;">
                <button onclick="handleLogout()" style="background: transparent; border: 1px solid rgba(255,255,255,0.2); color: rgba(255,255,255,0.6); padding: 8px 16px; border-radius: 4px; cursor: pointer; width: 100%; font-family: var(--font-accent);">
                    Cerrar Sesión
                </button>
            </div>
        </aside>
    `;
}

function renderDashboard() {
    const { urgencias, mensajes_pendientes, casos_activos, documentos_nuevos } = mockData.dashboard;

    return `
        <div class="page-header">
            <h1 class="page-title">${t('dashboard_title')}</h1>
            <p class="page-subtitle">${t('dashboard_subtitle')}</p>
        </div>
        
        <div class="stats-grid">
            <div class="stat-card" onclick="navigateTo('urgencias')" style="cursor: pointer;">
                <div class="stat-card-header">
                    <div>
                        <div class="stat-value">${urgencias.length}</div>
                        <div class="stat-label">${t('stat_urgent')}</div>
                    </div>
                    <div class="stat-icon urgent">${ICONS.alertCircle}</div>
                </div>
            </div>
            
            <div class="stat-card">
                <div class="stat-card-header">
                    <div>
                        <div class="stat-value">${mensajes_pendientes}</div>
                        <div class="stat-label">${t('stat_pending')}</div>
                    </div>
                    <div class="stat-icon messages">${ICONS.message}</div>
                </div>
            </div>
            
            <div class="stat-card" onclick="navigateTo('casos')" style="cursor: pointer;">
                <div class="stat-card-header">
                    <div>
                        <div class="stat-value">${casos_activos}</div>
                        <div class="stat-label">${t('stat_active_cases')}</div>
                    </div>
                    <div class="stat-icon cases">${ICONS.briefcase}</div>
                </div>
            </div>
            
            <div class="stat-card" onclick="navigateTo('documentos')" style="cursor: pointer;">
                <div class="stat-card-header">
                    <div>
                        <div class="stat-value">${documentos_nuevos}</div>
                        <div class="stat-label">${t('stat_recent_docs')}</div>
                    </div>
                    <div class="stat-icon documents">${ICONS.document}</div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">${t('urgent_matters')}</h2>
                <span class="card-badge">${urgencias.length}</span>
            </div>
            <ul class="urgency-list">
                ${urgencias.map(urgencia => `
                    <li class="urgency-item" onclick="navigateTo('caso', ${urgencia.id})">
                        <div class="urgency-header">
                            <span class="urgency-case">${urgencia.caso}</span>
                            <span class="urgency-source">
                                ${urgencia.fuente === 'WhatsApp' ? ICONS.whatsapp : urgencia.fuente === 'Email' ? ICONS.email : ICONS.audio}
                                ${urgencia.fuente}
                            </span>
                        </div>
                        <p class="urgency-message">${urgencia.mensaje}</p>
                        <span class="urgency-time">${ICONS.clock} ${urgencia.fecha}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
            <button class="btn btn-primary" onclick="navigateTo('urgencias')">
                ${ICONS.bell} ${t('see_all_urgencies')}
            </button>
            <button class="btn btn-secondary" onclick="navigateTo('buscar')">
                ${ICONS.search} ${t('advanced_search')}
            </button>
            <button class="btn btn-secondary" onclick="navigateTo('casos')">
                ${ICONS.briefcase} ${t('manage_cases')}
            </button>
        </div>
    `;
}

function renderCasos() {
    const casos = mockData.casos_list;

    return `
        <div class="page-header" style="display: flex; justify-content: space-between; align-items: start; border-bottom: 2px solid var(--border-gold);">
            <div>
                <h1 class="page-title">${t('cases_title')}</h1>
                <p class="page-subtitle">${t('cases_subtitle')}</p>
            </div>
            <button class="btn btn-primary" onclick="navigateTo('nuevo_caso')">
                ${ICONS.plus} ${t('btn_new_case')}
            </button>
        </div>
        
        <div style="display: grid; gap: 1.25rem;">
            ${casos.map(caso => `
                <div class="card" onclick="navigateTo('caso', ${caso.id || 1})" style="cursor: pointer;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <h3 style="font-size: 1.375rem; font-weight: 700; margin-bottom: 0.625rem; font-family: var(--font-serif); color: var(--primary-navy);">${caso.titulo}</h3>
                            <p style="color: var(--text-gray); margin-bottom: 0.75rem; font-size: 1.0625rem;">${t('client_label')}${caso.cliente}</p>
                            <div style="display: flex; gap: 0.625rem; flex-wrap: wrap;">
                                ${caso.urgencias > 0 ? `
                                    <span style="background: linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%); color: var(--danger-burgundy); padding: 0.375rem 0.875rem; border-radius: 999px; font-size: 0.875rem; font-weight: 700; font-family: var(--font-accent);">${ICONS.alertCircle} ${caso.urgencias} ${t('urgency_count')}</span>
                                ` : ''}
                                ${caso.mensajes > 0 ? `
                                    <span style="background: linear-gradient(135deg, #E6F2FF 0%, #CCE5FF 100%); color: var(--primary-navy); padding: 0.375rem 0.875rem; border-radius: 999px; font-size: 0.875rem; font-weight: 700; font-family: var(--font-accent);">${ICONS.message} ${caso.mensajes} ${t('message_count')}</span>
                                ` : ''}
                            </div>
                        </div>
                        <div style="font-size: 2.5rem; opacity: 0.7;">${ICONS.scales}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function handleAddTag(type) {
    const inputId = type === 'phone' ? 'input-phone' : 'input-email';
    const input = document.getElementById(inputId);
    const value = input.value.trim();

    if (value) {
        if (type === 'phone') {
            tempPhones.push(value);
        } else {
            tempEmails.push(value);
        }
        input.value = '';
        renderTags(type);
    }
}

function handleRemoveTag(type, index) {
    if (type === 'phone') {
        tempPhones.splice(index, 1);
    } else {
        tempEmails.splice(index, 1);
    }
    renderTags(type);
}

function renderTags(type) {
    const containerId = type === 'phone' ? 'phones-container' : 'emails-container';
    const container = document.getElementById(containerId);
    const data = type === 'phone' ? tempPhones : tempEmails;

    container.innerHTML = data.map((item, index) => `
        <span class="tag">
            ${item}
            <span class="tag-remove" onclick="handleRemoveTag('${type}', ${index})">×</span>
        </span>
    `).join('');
}

function handleSaveCaso() {
    const title = document.getElementById('input-title').value;
    const client = document.getElementById('input-client').value;

    if (title && client) {
        mockData.casos_list.unshift({
            titulo: title,
            cliente: client,
            urgencias: 0,
            mensajes: 0
        });

        // Reset temp data
        tempPhones = [];
        tempEmails = [];

        navigateTo('casos');
    } else {
        alert('Por favor, complete al menos el título y el cliente.');
    }
}

function renderNuevoCaso() {
    // Ensuring temp arrays are clean when opening form
    // Note: in a real framework we'd use state/hooks properly

    return `
        <div class="page-header">
            <h1 class="page-title">${t('new_case_title')}</h1>
            <p class="page-subtitle">${t('new_case_subtitle')}</p>
        </div>
        
        <div class="card fade-in">
            <div class="form-grid">
                <div class="form-column">
                    <h3 style="font-family: var(--font-serif); color: var(--primary-navy); margin-bottom: 1.5rem; font-size: 1.5rem;">Datos del Expediente</h3>
                    
                    <div class="form-group">
                        <label class="form-label">${t('field_case_name')}</label>
                        <input type="text" id="input-title" class="form-input" placeholder="${t('field_case_name_placeholder')}">
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">${t('field_client')}</label>
                        <input type="text" id="input-client" class="form-input" placeholder="${t('field_client_placeholder')}">
                    </div>
                </div>
                
                <div class="form-column">
                    <h3 style="font-family: var(--font-serif); color: var(--primary-navy); margin-bottom: 1.5rem; font-size: 1.5rem;">Fuentes de Comunicación</h3>
                    
                    <div class="form-group">
                        <label class="form-label">${ICONS.whatsapp} ${t('field_phones')}</label>
                        <p style="font-size: 0.875rem; color: var(--text-light); margin-bottom: 0.5rem;">${t('field_phones_hint')}</p>
                        <div class="input-with-button">
                            <input type="text" id="input-phone" class="form-input" placeholder="+34 600 000 000">
                            <button type="button" class="btn btn-secondary btn-sm" onclick="handleAddTag('phone')">${t('btn_add')}</button>
                        </div>
                        <div id="phones-container" class="tag-container"></div>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">${ICONS.email} ${t('field_emails')}</label>
                        <p style="font-size: 0.875rem; color: var(--text-light); margin-bottom: 0.5rem;">${t('field_emails_hint')}</p>
                        <div class="input-with-button">
                            <input type="email" id="input-email" class="form-input" placeholder="cliente@email.com">
                            <button type="button" class="btn btn-secondary btn-sm" onclick="handleAddTag('email')">${t('btn_add')}</button>
                        </div>
                        <div id="emails-container" class="tag-container"></div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 2rem; display: flex; gap: 1rem; justify-content: flex-end; border-top: 1px solid var(--border-color); padding-top: 2rem;">
                <button class="btn btn-secondary" onclick="navigateTo('casos')">${t('btn_cancel')}</button>
                <button class="btn btn-primary" onclick="handleSaveCaso()">${t('btn_save')}</button>
            </div>
        </div>
    `;
}

function renderCasoDetalle() {
    const { caso, cliente, timeline, documentos, resumen } = mockData.caso_maria;

    return `
        <div class="page-header">
            <h1 class="page-title">${caso}</h1>
            <p class="page-subtitle">${t('client_label')}${cliente}</p>
        </div>
        
        <div class="tabs">
            <button class="tab active" onclick="switchTab('resumen')">${t('tab_summary')}</button>
            <button class="tab" onclick="switchTab('timeline')">${t('tab_timeline')}</button>
            <button class="tab" onclick="switchTab('documentos')">${t('tab_docs')}</button>
        </div>
        
        <div id="tab-content">
            ${renderResumenTab()}
        </div>
    `;
}

function renderResumenTab() {
    const { resumen } = mockData.caso_maria;

    return `
        <div class="fade-in">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">${ICONS.whatsapp} ${t('whatsapp_msgs')}</h3>
                    </div>
                    ${resumen.ultimos_mensajes.map(msg => `
                        <div style="padding: 0.875rem; background: var(--bg-light-gray); border-radius: var(--radius-md); margin-bottom: 0.75rem; border-left: 3px solid var(--accent-gold);">
                            <div style="font-size: 0.875rem; color: var(--text-light); margin-bottom: 0.375rem; font-style: italic;">${ICONS.clock} ${msg.hora}</div>
                            <div style="color: var(--text-gray); line-height: 1.6;">${msg.texto}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">${ICONS.email} ${t('email_correspondence')}</h3>
                    </div>
                    ${resumen.ultimos_emails.map(email => `
                        <div style="padding: 0.875rem; background: var(--bg-light-gray); border-radius: var(--radius-md); margin-bottom: 0.75rem; border-left: 3px solid var(--accent-gold);">
                            <div style="font-weight: 700; color: var(--primary-navy); margin-bottom: 0.375rem; font-family: var(--font-serif);">${email.asunto}</div>
                            <div style="font-size: 0.9375rem; color: var(--text-gray);">${email.remitente}</div>
                            <div style="font-size: 0.875rem; color: var(--text-light); margin-top: 0.375rem; font-style: italic;">${ICONS.clock} ${email.hora}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${ICONS.checkCircle} ${t('pending_actions')}</h3>
                </div>
                <ul style="list-style: none;">
                    ${resumen.proximas_acciones.map(accion => `
                        <li style="padding: 0.875rem; background: var(--bg-light-gray); border-radius: var(--radius-md); margin-bottom: 0.75rem; border-left: 4px solid var(--accent-gold); display: flex; align-items: center; gap: 0.75rem;">
                            ${ICONS.gavel}
                            <span>${accion}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;
}

function renderTimelineTab() {
    const { timeline } = mockData.caso_maria;

    return `
        <div class="card fade-in">
            <div class="card-header">
                <h3 class="card-title">${ICONS.clock} ${t('timeline_title')}</h3>
                <p style="color: var(--text-gray); font-size: 0.9375rem; font-style: italic;">${t('timeline_subtitle')}</p>
            </div>
            <div class="timeline">
                ${timeline.map(item => `
                    <div class="timeline-item">
                        <div class="timeline-time">${item.hora}</div>
                        <div class="timeline-content">
                            <div class="timeline-type">
                                ${item.icono} ${item.tipo.toUpperCase()}
                            </div>
                            <div class="timeline-text">${item.contenido}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderDocumentosTab() {
    const { documentos } = mockData.caso_maria;

    return `
        <div class="card fade-in">
            <div class="card-header">
                <h3 class="card-title">${ICONS.document} ${t('doc_archive')}</h3>
                <span class="card-badge">${documentos.length}</span>
            </div>
            <ul class="document-list">
                ${documentos.map(doc => `
                    <li class="document-item">
                        <div class="document-icon">${ICONS.document}</div>
                        <div class="document-info">
                            <div class="document-name">${doc.nombre}</div>
                            <div class="document-meta">${ICONS.clock} ${doc.fecha} • ${doc.tamaño}</div>
                        </div>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
}

function renderBusqueda() {
    return `
        <div class="page-header">
            <h1 class="page-title">${t('search_title')}</h1>
            <p class="page-subtitle">${t('search_subtitle')}</p>
        </div>
        
        <div class="search-container">
            <div class="search-input-wrapper">
                <span class="search-icon">${ICONS.search}</span>
                <input 
                    type="text" 
                    class="search-input" 
                    placeholder="${t('search_placeholder')}"
                    oninput="performSearch(this.value)"
                >
            </div>
        </div>
        
        <div id="search-results"></div>
    `;
}

function renderSearchResults(query) {
    if (!query || query.length < 3) {
        return `
            <div style="text-align: center; padding: 4rem; color: var(--text-gray);">
                <div style="font-size: 4rem; margin-bottom: 1.5rem; opacity: 0.3;">${ICONS.search}</div>
                <p style="font-size: 1.125rem; font-family: var(--font-accent);">${t('search_min_chars')}</p>
            </div>
        `;
    }

    const results = mockData.searchResults;

    return `
        <div class="search-results fade-in">
            <h3 style="margin-bottom: 1.5rem; color: var(--primary-navy); font-family: var(--font-serif); font-size: 1.5rem;">
                ${results.length} ${t('results_found')}
            </h3>
            ${results.map((result, index) => `
                <div class="search-result-item">
                    <div class="search-result-header">
                        <span class="search-result-source">
                            ${result.tipo === 'email' ? ICONS.email : result.tipo === 'whatsapp' ? ICONS.whatsapp : result.tipo === 'audio' ? ICONS.audio : ICONS.document}
                            ${result.fuente}
                        </span>
                        <span class="search-result-time">${ICONS.clock} ${result.hora}</span>
                    </div>
                    <p class="search-result-text">
                        ${highlightText(result.contenido, query)}
                    </p>
                </div>
            `).join('')}
        </div>
    `;
}

function renderUrgencias() {
    const { urgencias } = mockData.dashboard;

    return `
        <div class="page-header">
            <h1 class="page-title">${t('urgencies_title')}</h1>
            <p class="page-subtitle">${t('urgencies_subtitle')}</p>
        </div>
        
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">${t('priority_tray')}</h2>
                <span class="card-badge">${urgencias.length}</span>
            </div>
            <ul class="urgency-list">
                ${urgencias.map(urgencia => `
                    <li class="urgency-item" onclick="navigateTo('caso', ${urgencia.id})">
                        <div class="urgency-header">
                            <span class="urgency-case">${urgencia.caso}</span>
                            <span class="urgency-source">
                                ${urgencia.fuente === 'WhatsApp' ? ICONS.whatsapp : urgencia.fuente === 'Email' ? ICONS.email : ICONS.audio}
                                ${urgencia.fuente}
                            </span>
                        </div>
                        <p class="urgency-message">${urgencia.mensaje}</p>
                        <span class="urgency-time">${ICONS.clock} ${urgencia.fecha}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
}

function renderDocumentos() {
    // For demo purposes, we aggregate documents from the mock case
    const documentos = mockData.caso_maria.documentos;

    return `
        <div class="page-header">
            <h1 class="page-title">${t('nav_docs')}</h1>
            <p class="page-subtitle">${t('doc_archive')}</p>
        </div>
        
        <div class="card fade-in">
            <div class="card-header">
                <h3 class="card-title">${ICONS.document} ${t('doc_archive')}</h3>
                <span class="card-badge">${documentos.length}</span>
            </div>
            <ul class="document-list">
                ${documentos.map(doc => `
                    <li class="document-item">
                        <div class="document-icon">${ICONS.document}</div>
                        <div class="document-info">
                            <div class="document-name">${doc.nombre}</div>
                            <div class="document-meta">${ICONS.clock} ${doc.fecha} • ${doc.tamaño}</div>
                        </div>
                        <button class="btn btn-secondary btn-sm" style="margin-left: auto;">
                            Descargar
                        </button>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
}

// ========================================
// NAVIGATION & INTERACTION
// ========================================

function navigateTo(view, id = null) {
    currentView = view;
    // Auto close sidebar on mobile when navigating
    closeSidebar();

    if (view === 'caso') {
        currentView = 'caso';
    } else if (view === 'nuevo_caso') {
        // Clear temp data when opening form
        tempPhones = [];
        tempEmails = [];
    }

    render();
}

function switchTab(tabName) {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    const tabContent = document.getElementById('tab-content');

    if (tabName === 'resumen') {
        tabContent.innerHTML = renderResumenTab();
    } else if (tabName === 'timeline') {
        tabContent.innerHTML = renderTimelineTab();
    } else if (tabName === 'documentos') {
        tabContent.innerHTML = renderDocumentosTab();
    }
}

function performSearch(query) {
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = renderSearchResults(query);
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

// ========================================
// MAIN RENDER
// ========================================

function render() {
    const app = document.getElementById('app');

    // If user is not logged in, show login screen
    if (!isLoggedIn) {
        app.innerHTML = renderLogin();
        return;
    }

    // If logged in, show the main application
    let content = '';

    switch (currentView) {
        case 'dashboard':
            content = renderDashboard();
            break;
        case 'caso':
            content = renderCasoDetalle();
            break;
        case 'buscar':
            content = renderBusqueda();
            break;
        case 'urgencias':
            content = renderUrgencias();
            break;
        case 'casos':
            content = renderCasos();
            break;
        case 'nuevo_caso':
            content = renderNuevoCaso();
            break;
        case 'documentos':
            content = renderDocumentos();
            break;
        default:
            content = renderDashboard();
    }

    app.innerHTML = `
        <div class="app-container">
            ${renderSidebar()}
            <main class="main-content">
                <button class="mobile-menu-btn" onclick="toggleSidebar()">
                    ${ICONS.menu}
                </button>
                ${content}
            </main>
        </div>
    `;
}

// ========================================
// INITIALIZE APP
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Check if there is a saved preference
    const savedLang = localStorage.getItem('lexinbox_lang');
    if (savedLang && (savedLang === 'es' || savedLang === 'ca')) {
        currentLanguage = savedLang;
    }

    // Override setLanguage to save to localStorage
    const originalSetLanguage = setLanguage;
    window.setLanguage = function (lang) {
        localStorage.setItem('lexinbox_lang', lang);
        originalSetLanguage(lang);
    };

    render();
});
