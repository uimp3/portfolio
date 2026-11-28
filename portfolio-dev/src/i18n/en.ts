export default {
    webpageTitle: "Portfolio - Edwin Muñoz",
    webpageDescription: "Backend-focused Systems Engineer building inventory, traceability and operations systems with Python and Django. Bilingual portfolio with real projects and screenshots.",
    home: {
        "name": "Edwin Danilo Muñoz",
        "photoUrl": "favicon.svg",
        "intro": "I build backend systems with Python and Django: inventory, traceability, and operations tooling. I care about clean APIs, reliable data, and software that survives real-world use.",
        "introHtml": "Systems Engineer passionate about <span class='text-white font-bold'>backend development</span>, <span class='text-white font-bold'>AI</span>, and building <span class='text-white font-bold'>scalable solutions</span>. Specialized in Python, Django, and Full Stack development.",
        "webpageTitle": "Edwin Muñoz - Systems Engineer",
        "resumeUrl": "cv/Edwin-Munoz-CV.pdf",

        "_comment": "Add your social links below. Leave the 'url' empty to hide the icon. Set 'showInContact' to true or false to control if it appears in the Contact section.",
        "socials": [
            {
                "name": "GitHub",
                "url": "https://github.com/uimp3",
                "icon": "mdi:github",
                "showInContact": true,
                "hint": "Browse my repositories"
            },
            {
                "name": "LinkedIn",
                "url": "https://linkedin.com/in/edmdev",
                "icon": "mdi:linkedin",
                "showInContact": true,
                "hint": "Connect or message"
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
                "hint": "Send me a message"
            }
        ]
    },
    hero: {
        name: "Edwin Muñoz",
        title: "Systems Engineer",
        subtitle: "Backend Developer | AI | Python",
        portraitAlt: "Portrait of Edwin Muñoz",
        ctaPrimary: "View projects",
        ctaSecondary: "Download CV"
    },
    
    nav: {
        home: "Home",
        projects: "Projects",
        tech: "Technologies",
        contact: "Contact",
        switchLanguage: "Switch to Spanish",
        themeToLight: "Switch to light theme",
        themeToDark: "Switch to dark theme"
    },

    // about: {
    //     title: "About Me",
    //     text: "Systems Engineer with experience in backend and full stack development focused on business process automation, operational optimization, and digital transformation. Strong expertise in Python, Django REST Framework, Spring Boot, Angular, PostgreSQL, Docker, and REST API development, with keen interest in scalable software architecture and AI-driven development tools."
    // },

    career: {
        employers: [
            {
                "company": "ECOMINDALA S.A.S.",
                "role": "Full Stack Developer",
                "period": "Oct 2024 - Nov 2025",
                "type": "Full time",
                "description": "Designed and built an inventory management and coffee traceability system with Django, covering reception and transformation processes. Automated operational workflows and contributed to the company's virtual store.",
                "skills": ["Python", "Django", "Django REST Framework", "PostgreSQL", "Git", "Automation"]
            }
        ]
    },

    projects: {
        title: "Projects",
        subtitle: "A selection of my recent projects",
        galleryLabel: "Screenshots",
        galleryAriaLabel: "Open the screenshot gallery for {name}",
        repoLabel: "Code",
        repoAriaLabel: "Open the {name} repository on GitHub",
        emptyState: "Featured projects couldn't load from GitHub.",
        emptyStateCta: "Browse my projects on GitHub",
        screenshotAlt: "Screenshot {index} of {name}",
        modal: {
            close: "Close gallery",
            prev: "Previous image",
            next: "Next image",
            openProject: "Open project",
            counter: "Screenshot {current} of {total}",
        },
        titles: {
            "portfolio": "Portfolio",
            "Retro-Car-Racing": "Retro Car Racing",
            "la_cosecha": "La Cosecha",
            "TaskManagerIA": "Task Manager AI",
            "CanchasSinteticas": "Synthetic Fields Manager",
            "reto_unidad1_edwin_munoz": "Data Science Exercises",
            "ecomindala-coffee-traceability-case-study": "Coffee Traceability Platform"
        },
        cardTags: {
            "ecomindala-coffee-traceability-case-study": ["Django", "DRF", "PostgreSQL"],
            "la_cosecha": ["FastAPI", "PostgreSQL", "REST API"],
            "Retro-Car-Racing": ["Python", "PyGame", "OOP"],
            "portfolio": ["Astro", "Tailwind CSS", "TypeScript"]
        },
        descriptions: {
            "portfolio": "My personal portfolio, built with Astro and Tailwind CSS.",
            "Retro-Car-Racing": "A 2D car racing game built with Python and PyGame, inspired by the classic \"Brick Game Classic Car Race\".",
            "la_cosecha": "Inventory and sales API with a web store for managing products, stock, users, roles, and Excel imports.",
            "TaskManagerIA": "A task manager with AI-assisted features.",
            "CanchasSinteticas": "A management platform for a synthetic sports fields business.",
            "reto_unidad1_edwin_munoz": "A set of solved exercises for the \"Data Science & Data Engineering Fundamentals\" course by Dev Senior Code.",
            "ecomindala-coffee-traceability-case-study": "A web application for managing coffee reception and transformation processes, built with Django and Django REST Framework."
        }
    },

    tech: {
        title: "Technologies",
        subtitle: "Tools and technologies I work with",
        categories: [
            {
                "title": "Languages",
                "skills": [
                    { "name": "Python", "level": 3, "icon": "devicon-plain:python" },
                    { "name": "JavaScript", "level": 2, "icon": "devicon-plain:javascript" },
                    { "name": "Java", "level": 2, "icon": "devicon-plain:java" }
                ]
            },
            {
                "title": "Frameworks & Libraries",
                "skills": [
                    { "name": "Django", "level": 3, "icon": "devicon-plain:django" },
                    { "name": "Django REST Framework", "level": 3, "icon": "devicon-plain:django" },
                    { "name": "FastAPI", "level": 3, "icon": "devicon-plain:fastapi" },
                    { "name": "Spring Boot", "level": 2, "icon": "devicon-plain:spring" },
                    { "name": "Angular", "level": 2, "icon": "devicon-plain:angularjs" }
                ]
            },
            {
                "title": "Databases",
                "skills": [
                    { "name": "PostgreSQL", "level": 3, "icon": "devicon-plain:postgresql" },
                    { "name": "MySQL", "level": 2, "icon": "devicon-plain:mysql" }
                ]
            },
            {
                "title": "Tools & Platforms",
                "skills": [
                    { "name": "Git", "level": 3, "icon": "devicon-plain:git" },
                    { "name": "Docker", "level": 2, "icon": "devicon-plain:docker" },
                    { "name": "Linux", "level": 2, "icon": "devicon-plain:linux" },
                    { "name": "REST API", "level": 3, "icon": "devicon-plain:fastapi" }
                ]
            },
            {
                "title": "AI & ML",
                "skills": [
                    { "name": "PyTorch", "level": 2, "icon": "devicon-plain:pytorch-wordmark" },
                    { "name": "Deep Learning", "level": 2, "icon": "mdi:brain" },
                    { "name": "NLP", "level": 2, "icon": "mdi:chat-processing" }
                ]
            },
            {
                "title": "Methodologies",
                "skills": [
                    { "name": "Scrum", "level": 3, "icon": "devicon-plain:trello" },
                    { "name": "Kanban", "level": 3, "icon": "devicon-plain:trello" }
                ]
            }
        ]
    },

    contact: {
        title: "Contact",
        subtitle: "Pick the channel that suits you.",
        availability: "Open to new opportunities",
        resumeLabel: "Download CV",
        resumeHint: "PDF",
        whatsapp: "https://wa.link/5qqplp",
        email: "edwindanilo1110@gmail.com",
        linkedin: "https://www.linkedin.com/in/edmdev",
        github: "https://github.com/uimp3"
    },
    footer: {
        copyright: "© 2026 Edwin Muñoz. All rights reserved.",
        builtWith: "Built with Astro and Tailwind CSS.",
        sourceCode: "View the source on GitHub",
        repo: "https://github.com/uimp3/portfolio"
    }
};