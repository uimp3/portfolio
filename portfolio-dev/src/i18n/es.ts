export default {
    webpageTitle: "Portafolio - Edwin Muñoz",
    webpageDescription: "Ingeniero de Sistemas enfocado en backend: construyo sistemas de inventario, trazabilidad y operaciones con Python y Django. Portafolio bilingüe con proyectos y capturas reales.",
    "home": {
        "name": "Edwin Muñoz",
        "photoUrl": "favicon.svg",
        "intro": "Construyo sistemas backend con Python y Django: inventario, trazabilidad y herramientas de operación. Me importan las APIs limpias, los datos confiables y el software que resiste el uso real.",
        "introHtml": "Ingeniero de Sistemas apasionado por el <span class='text-white font-bold'>desarrollo backend</span>, la <span class='text-white font-bold'>IA</span> y la creación de <span class='text-white font-bold'>soluciones escalables</span>. Especializado en Python, Django y desarrollo Full Stack.",
        "webpageTitle": "Edwin Muñoz - Ingeniero de Sistemas",
        "resumeUrl": "cv/Edwin-Munoz-CV.pdf",

        "_comment": "Agrega tus enlaces sociales a continuación. Deja el 'url' vacío para ocultar el icono. Establece 'showInContact' en true o false para controlar si aparece en la sección de Contacto.",
        "socials": [
            {
                "name": "GitHub",
                "url": "https://github.com/uimp3",
                "icon": "mdi:github",
                "showInContact": true,
                "hint": "Explora mis repositorios"
            },
            {
                "name": "LinkedIn",
                "url": "https://linkedin.com/in/edmdev",
                "icon": "mdi:linkedin",
                "showInContact": true,
                "hint": "Conecta o escríbeme"
            },
            {
                "name": "Email",
                "url": "mailto:edwindanilo1110@gmail.com",
                "icon": "mdi:email",
                "showInContact": true
            },
            {
                "name": "WhatsApp",
                "url": "https://wa.link/5qqplp",
                "icon": "mdi:whatsapp",
                "showInContact": true,
                "hint": "Envíame un mensaje"
            }
        ]
    },
    nav: {
        home: "Inicio",
        projects: "Proyectos",
        tech: "Tecnologías",
        contact: "Contacto",
        switchLanguage: "Cambiar a inglés",
        themeToLight: "Cambiar al tema claro",
        themeToDark: "Cambiar al tema oscuro"
    },
    hero: {
        name: "Edwin Muñoz",
        title: "Ingeniero de Sistemas",
        subtitle: "Desarrollador Backend | IA | Python",
        portraitAlt: "Retrato de Edwin Muñoz",
        ctaPrimary: "Ver proyectos",
        ctaSecondary: "Descargar CV",
        title1: "Sobre mí",
        text: "Ingeniero de Sistemas con experiencia en desarrollo backend y full stack enfocado en automatización de procesos empresariales, optimización de operaciones y transformación digital. Sólidos conocimientos en Python, Django REST Framework, Spring Boot, Angular, PostgreSQL, Docker y desarrollo de API REST, con fuerte interés en arquitectura de software escalable y herramientas de desarrollo impulsadas por inteligencia artificial."
    },
    career: {
        employers: [
            {
                "company": "ECOMINDALA S.A.S.",
                "role": "Desarrollador Full Stack",
                "period": "Oct 2024 - Nov 2025",
                "type": "Tiempo completo",
                "description": "Diseñé y construí un sistema de gestión de inventarios y trazabilidad del café con Django, cubriendo los procesos de recepción y transformación. Automaticé flujos operativos y participé en el desarrollo de la tienda virtual de la empresa.",
                "skills": ["Python", "Django", "Django REST Framework", "PostgreSQL", "Git", "Automatización"]
            }
        ]
    },

    projects: {
        title: "Proyectos",
        subtitle: "Una selección de mis proyectos recientes",
        galleryLabel: "Capturas",
        galleryAriaLabel: "Abrir la galería de capturas de {name}",
        repoLabel: "Código",
        repoAriaLabel: "Abrir el repositorio de {name} en GitHub",
        emptyState: "No se pudieron cargar los proyectos destacados desde GitHub.",
        emptyStateCta: "Ver mis proyectos en GitHub",
        screenshotAlt: "Captura {index} de {name}",
        modal: {
            close: "Cerrar galería",
            prev: "Imagen anterior",
            next: "Imagen siguiente",
            openProject: "Abrir proyecto",
            counter: "Captura {current} de {total}",
        },
        titles: {
            "portfolio": "Portafolio",
            "Retro-Car-Racing": "Retro Car Racing",
            "la_cosecha": "La Cosecha",
            "TaskManagerIA": "Task Manager AI",
            "CanchasSinteticas": "Gestor de canchas sintéticas",
            "reto_unidad1_edwin_munoz": "Ejercicios de Data Science",
            "ecomindala-coffee-traceability-case-study": "Plataforma de trazabilidad de café"
        },
        cardTags: {
            "ecomindala-coffee-traceability-case-study": ["Django", "DRF", "PostgreSQL"],
            "la_cosecha": ["FastAPI", "PostgreSQL", "API REST"],
            "Retro-Car-Racing": ["Python", "PyGame", "POO"],
            "portfolio": ["Astro", "Tailwind CSS", "TypeScript"]
        },
        descriptions: {
            "portfolio": "Mi portafolio personal, construido con Astro y Tailwind CSS.",
            "Retro-Car-Racing": "Un juego de carreras de autos 2D creado con Python y la biblioteca PyGame, inspirado en el clásico \"Brick Game Classic Car Race\".",
            "la_cosecha": "API de inventario y ventas con tienda web para gestionar productos, stock, usuarios, roles y cargas desde Excel.",
            "TaskManagerIA": "Un gestor de tareas con funciones asistidas por IA.",
            "CanchasSinteticas": "Una plataforma para la gestión de un negocio de canchas sintéticas.",
            "reto_unidad1_edwin_munoz": "Una serie de ejercicios resueltos para el curso \"Fundamentos de Data Science e Ingeniería de Datos\" de Dev Senior Code.",
            "ecomindala-coffee-traceability-case-study": "Una aplicación web para la gestión de los procesos de recepción y transformación del café, construida con Django y Django REST Framework."
        }
    },
    tech: {
        title: "Tecnologías",
        subtitle: "Herramientas y tecnologías que utilizo",
        categories: [
            {
                "title": "Lenguajes",
                "skills": [
                    { "name": "Python", "level": 3, "icon": "devicon-plain:python" },
                    { "name": "JavaScript", "level": 2, "icon": "devicon-plain:javascript" },
                    { "name": "Java", "level": 2, "icon": "devicon-plain:java" }
                ]
            },
            {
                "title": "Frameworks y Librerías",
                "skills": [
                    { "name": "Django", "level": 3, "icon": "devicon-plain:django" },
                    { "name": "Django REST Framework", "level": 3, "icon": "devicon-plain:django" },
                    { "name": "FastAPI", "level": 3, "icon": "devicon-plain:fastapi" },
                    { "name": "Spring Boot", "level": 2, "icon": "devicon-plain:spring" },
                    { "name": "Angular", "level": 2, "icon": "devicon-plain:angularjs" }
                ]
            },
            {
                "title": "Bases de Datos",
                "skills": [
                    { "name": "PostgreSQL", "level": 3, "icon": "devicon-plain:postgresql" },
                    { "name": "MySQL", "level": 2, "icon": "devicon-plain:mysql" }
                ]
            },
            {
                "title": "Herramientas y Plataformas",
                "skills": [
                    { "name": "Git", "level": 3, "icon": "devicon-plain:git" },
                    { "name": "Docker", "level": 2, "icon": "devicon-plain:docker" },
                    { "name": "Linux", "level": 2, "icon": "devicon-plain:linux" },
                    { "name": "API REST", "level": 3, "icon": "devicon-plain:fastapi" }
                ]
            },
            {
                "title": "IA y ML",
                "skills": [
                    { "name": "PyTorch", "level": 2, "icon": "devicon-plain:pytorch-wordmark" },
                    { "name": "Deep Learning", "level": 2, "icon": "mdi:brain" },
                    { "name": "NLP", "level": 2, "icon": "mdi:chat-processing" }
                ]
            },
            {
                "title": "Metodologías",
                "skills": [
                    { "name": "Scrum", "level": 3, "icon": "devicon-plain:trello" },
                    { "name": "Kanban", "level": 3, "icon": "devicon-plain:trello" }
                ]
            }
        ]
    },

    contact: {
        title: "Contacto",
        subtitle: "Elige el canal que prefieras.",
        availability: "Abierto a nuevas oportunidades",
        resumeLabel: "Descargar CV",
        resumeHint: "PDF",
        whatsapp: "https://wa.link/5qqplp",
        email: "edwindanilo1110@gmail.com",
        linkedin: "https://www.linkedin.com/in/edmdev",
        github: "https://github.com/uimp3"
    },

    footer: {
        copyright: "© 2026 Edwin Muñoz. Todos los derechos reservados",
        builtWith: "Construido con Astro y Tailwind CSS",
        sourceCode: "Ver el código en GitHub",
        repo: "https://github.com/uimp3/portfolio"
    }
};