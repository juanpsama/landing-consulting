// src/i18n/ui.ts
export const languages = {
  en: 'English',
  es: 'Español',
};

export const showDefaultLang = true;
export const defaultLang = 'es';

export const ui = {
  es: {
    'site.title': 'Grupo Garpe | Desarrollo, Consultoría y Automatización',
    'site.description': 'Consultora de habilitación tecnológica. Ayudamos a las empresas a crecer con tecnología moderna, automatización y asesoría estratégica a medida.',
    // SEO
    'schema.description': 'Consultora de habilitación tecnológica B2B. Ayudamos a las empresas a crecer con tecnología moderna, automatización inteligente y asesoría estratégica a medida. Construimos la infraestructura tecnológica que te permite tomar decisiones informadas, entender tus márgenes y escalar con precisión. Especialistas en ecosistemas SaaS Multi-tenant, Astro, Supabase y arquitecturas Headless Commerce.',
    'schema.slogan': 'Tecnología que escala con tu negocio.',
    'role.gabriel': 'Consultor Tecnológico',
    'role.juan': 'Gestor de Proyectos',
    'role.lorenzo': 'Desarrollador Full-Stack',
    // Hero section
    'hero.title': 'Desarrollo, Consultoría y Automatización digital para empresas',
    'hero.subtitle': 'Impulsa tu negocio con software a medida, automatización de procesos y consultoría tecnológica. Optimizamos tu operación para que te enfoques en crecer.',
    'hero.cta': 'Empezar',
    'hero.services': 'Ver servicios',
    'nav.solutions': 'Soluciones',
    'nav.blog': 'Blog',
    'nav.contact': 'Contacto',
    'nav.customers': 'Clientes',
    'footer.tagline': 'Grupo Garpe — Desarrollo, Consultoría y Automatización',
    'footer.desc': 'Ayudamos a las empresas a crecer con tecnología moderna, automatización inteligente y asesoría estratégica.',
    'footer.pages': 'Páginas',
    'footer.socials': 'Redes sociales',
    'footer.legal': 'Aviso legal',
    'footer.tos': 'Términos del servicio',
    'footer.privacy': 'Política de privacidad',
    'footer.cookies': 'Política de cookies',
    'footer.solutions': 'Soluciones',
    'footer.about': 'Empresa',
    'footer.copyright': '© {year} Grupo Garpe. Todos los derechos reservados.',
    // Team member page
    'member.greeting': '¡Hola! Soy {name}',
    'member.subtitle': 'Guarda mi contacto directo para hablar sobre el motor tecnológico de tu negocio.',
    'member.modal_button': 'Guardar en mis contactos',
    'member.modal_close': 'Cerrar e ir a mi perfil completo',
    'member.slogan': 'Deja de hacer todo a mano!... te ayudamos a automatizar y a adoptar la tecnologia en tu negocio.',
    // 404 page
    '404.title': 'Esta página no existe',
    '404.description': 'El enlace que buscas puede haber cambiado o ya no está disponible. Mientras tanto, te ayudamos a volver a un entorno estable.',
    '404.badge': 'RUTA NO ENCONTRADA',
    '404.highlight': 'todavía',
    '404.primary_btn': 'Volver al inicio',
    '404.secondary_btn': 'Explorar servicios',
    // Contact section
    'contact.title': 'Contáctanos',
    'contact.subtitle': 'Cuéntanos sobre tu proyecto y te ayudaremos a encontrar la mejor solución.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo electrónico',
    'contact.phone': 'Teléfono',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar mensaje',
    'contact.whatsapp': 'WhatsApp',
    'contact.success': '¡Mensaje enviado con éxito!',
    'contact.error': 'Algo salió mal. Inténtalo de nuevo.',
    // Legal pages
    'legal.lastUpdated': 'Última actualización',
    "contactForm": {
      "title": "Cuéntanos qué necesita tu empresa y armamos el plan exacto",
      "subtitle": "Te toma menos de 1 minuto. Sin cotizaciones genéricas.",
      "steps": {
        "progress": "Paso {current} de {total}",
        "back": "Atrás",
        "next": "Siguiente",
        "start": "Comenzar diagnóstico",
        "finish": "Ver mi recomendación"
      },
      "step1": {
        "nameLabel": "Tu nombre",
        "namePlaceholder": "Ej. Laura Méndez",
        "contactLabel": "WhatsApp o correo electrónico",
        "contactPlaceholder": "Ej. 961 123 4567 o correo@empresa.com",
      },
      "step2": {
        "question": "¿Cuál es el reto principal que quieres resolver hoy?",
        "options": {
          "platforms": {
            "title": "Vender más y mejorar mi presencia digital",
            "desc": "Sitios web, landing pages y tiendas en línea"
          },
          "erp": {
            "title": "Centralizar mi operación en un solo lugar",
            "desc": "Ventas, inventario y contabilidad con Odoo"
          },
          "custom_software": {
            "title": "Automatizar procesos o crear software a medida",
            "desc": "Herramientas internas, plataformas propias y automatización"
          },
          "tech_capabilities": {
            "title": "Integraciones, analítica (BI), Cloud o consultoría",
            "desc": "Conectar sistemas, dashboards de datos o migración"
          }
        }
      },
      "step3": {
        "platforms": {
          "question": "¿Qué tipo de negocio operas?",
          "options": [
            { "id": "services", "label": "Vendo servicios profesionales o locales (captar clientes/citas)" },
            { "id": "products", "label": "Vendo productos (catálogo, pedidos o tienda en línea)" },
            { "id": "b2b", "label": "Empresa B2B (sitio corporativo para proyectar autoridad)" }
          ]
        },
        "erp": {
          "question": "¿Cómo llevas hoy tu inventario, ventas y contabilidad?",
          "options": [
            { "id": "manual", "label": "Todo en Excel, libretas o chats" },
            { "id": "disconnected", "label": "Uso varios sistemas que no se conectan entre sí" },
            { "id": "existing_odoo", "label": "Ya uso Odoo, pero necesito optimizarlo o migrarlo" }
          ]
        },
        "custom_software": {
          "question": "¿Qué te está quitando más tiempo hoy?",
          "options": [
            { "id": "manual_tasks", "label": "Tareas repetitivas que mi equipo hace a mano" },
            { "id": "internal_portal", "label": "Necesito una plataforma o portal propio" },
            { "id": "saas", "label": "Quiero lanzar un producto digital / SaaS" }
          ],
          "notesPlaceholder": "Opcional: cuéntanos brevemente qué proceso quieres automatizar..."
        },
        "tech_capabilities": {
          "question": "¿Qué capacidad técnica necesitas implementar?",
          "options": [
            { "id": "integrations", "label": "Integrar herramientas y APIs" },
            { "id": "bi", "label": "Dashboards de datos / Business Intelligence" },
            { "id": "cloud", "label": "Migración Cloud y DevOps" },
            { "id": "consulting", "label": "Consultoría estratégica / Otro" }
          ],
          "notesPlaceholder": "Opcional: describe brevemente tu necesidad..."
        }
      },
      "step4": {
        "question": "¿Para cuándo te gustaría tener esto funcionando?",
        "options": [
          { "id": "high", "label": "Lo antes posible (este mismo mes)" },
          { "id": "medium", "label": "En 1 a 3 meses (estamos planeando)" },
          { "id": "exploring", "label": "Solo estoy explorando opciones" }
        ]
      },
      "step5": {
        "question": "¿Con qué presupuesto aproximado cuentas para arrancar?",
        "ranges": {
          "platforms": [
            { "id": "under_3500", "label": "Menos de $3,500 MXN" },
            { "id": "3500_9500", "label": "Entre $3,500 y $9,500 MXN" },
            { "id": "over_9500", "label": "$9,500 MXN o más" }
          ],
          "b2b": [
            { "id": "under_15k", "label": "Menos de $15,000 MXN" },
            { "id": "15k_45k", "label": "Entre $15,000 y $45,000 MXN" },
            { "id": "over_45k", "label": "Más de $45,000 MXN" },
            { "id": "undefined", "label": "Aún no tengo presupuesto definido" }
          ]
        }
      },
      "results": {
        "ready": {
          "title": "¡Listo, {name}! Ya tenemos claro cómo ayudarte.",
          "desc": "El siguiente paso es una sesión breve de 15 minutos para revisar tu caso y entregarte una propuesta exacta.",
          "cta": "Agendar llamada de diagnóstico"
        },
        "whatsapp": {
          "title": "Tenemos opciones flexibles para arrancar, {name}.",
          "desc": "Escríbenos directo por WhatsApp con tu resumen prellenado para ver cómo estructurarlo por fases.",
          "cta": "Continuar por WhatsApp"
        },
        "exploring": {
          "title": "Gracias por compartir tu proyecto, {name}.",
          "desc": "Guardamos tus respuestas. Cuando estés listo para dar el paso, puedes agendar una llamada sin compromiso.",
          "cta": "Agendar cuando esté listo"
        }
      },
      "errors": {
        "required": "Este campo es obligatorio.",
        "invalidContact": "Ingresa un correo válido o un teléfono de 10 dígitos.",
        "submitFailed": "Hubo un problema al enviar tus datos. Intenta de nuevo."
      },
    }
  },
  en: {
    'site.title': 'Grupo Garpe | Development, Consulting & Automation',
    'site.description': 'Technology enablement consultancy. We help companies grow through modern technology, automation, and tailored strategic advice.',
    // SEO
    'schema.description': 'B2B technology enablement consultancy. We help companies grow through modern technology, intelligent automation, and tailored strategic advice. We build the technology infrastructure that enables you to make informed decisions, understand your margins, and scale with precision. Specialists in multi-tenant SaaS ecosystems, Astro, Supabase, and headless commerce architectures.',
    'schema.slogan': 'Technology that scales with your business.',
    'role.gabriel': 'Tech Consultant',
    'role.juan': 'Project Manager',
    'role.lorenzo': 'Full-Stack Developer',
    // Hero section
    'hero.title': 'Development, Consulting & Automation for SMBs',
    'hero.subtitle': 'Scale your SME with custom software, workflow automation, and strategic tech consulting. We optimize your operations so you can focus on growth.',
    'hero.cta': 'Get started',
    'hero.services': 'Explore services',
    'nav.solutions': 'Solutions',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.customers': 'Customers',
    'footer.tagline': 'Grupo Garpe — Development, Consulting & Automation',
    'footer.desc': 'We help businesses grow with modern technology, smart automation, and strategic consulting.',
    'footer.pages': 'Pages',
    'footer.socials': 'Socials',
    'footer.legal': 'Legal',
    'footer.tos': 'Terms of Service',
    'footer.privacy': 'Privacy Policy',
    'footer.cookies': 'Cookie Policy',
    'footer.solutions': 'Solutions',
    'footer.about': 'Company',
    'footer.copyright': '© {year} Grupo Garpe. All rights reserved.',
    // Team member page
    'member.greeting': 'Hi! I\'m {name}',
    'member.subtitle': 'Save my direct contact to talk about the technological engine of your business.',
    'member.modal_button': 'Save to Contacts',
    'member.modal_close': 'Close and view full profile',
    'member.slogan': 'Leave the manual work behind!... We help you automate and adopt technology in your business.',
    // 404 page
    '404.title': 'This page doesn\'t  exist',
    '404.description': 'The link you are looking for may have changed or is no longer available. In the meantime, we help you return to a stable environment.',
    '404.badge': 'PAGE NOT FOUND',
    '404.highlight': 'yet',
    '404.primary_btn': 'Go back to home',
    '404.secondary_btn': 'Explore services',
    // Contact section
    'contact.title': 'Contact us',
    'contact.subtitle': 'Tell us about your project and we\'ll help you find the best solution.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.whatsapp': 'WhatsApp',
    'contact.success': 'Message sent successfully!',
    'contact.error': 'Something went wrong. Try again.',
    // Legal pages
    'legal.lastUpdated': 'Last updated',
    "contactForm": {
      "title": "Tell us what your business needs and we'll build the exact plan",
      "subtitle": "Takes less than 1 minute. No generic quotes.",
      "steps": {
        "progress": "Step {current} of {total}",
        "back": "Back",
        "next": "Next",
        "start": "Start assessment",
        "finish": "See my recommendation"
      },
      "step1": {
        "nameLabel": "Your name",
        "namePlaceholder": "e.g. Alex Rivera",
        "contactLabel": "WhatsApp or email address",
        "contactPlaceholder": "e.g. +1 555 123 4567 or you@company.com",
      },
      "step2": {
        "question": "What is the main challenge you want to solve today?",
        "options": {
          "platforms": {
            "title": "Sell more and upgrade my digital presence",
            "desc": "Websites, landing pages, and e-commerce stores"
          },
          "erp": {
            "title": "Centralize my operations in one place",
            "desc": "Sales, inventory, and accounting with Odoo"
          },
          "custom_software": {
            "title": "Automate workflows or build custom software",
            "desc": "Internal tools, custom platforms, and automation"
          },
          "tech_capabilities": {
            "title": "Integrations, BI analytics, Cloud, or consulting",
            "desc": "Connect systems, data dashboards, or migration"
          }
        }
      },
      "step3": {
        "platforms": {
          "question": "What type of business do you run?",
          "options": [
            { "id": "services", "label": "Professional or local services (lead generation / bookings)" },
            { "id": "products", "label": "Products (catalog, orders, or online store)" },
            { "id": "b2b", "label": "B2B company (corporate website to build authority)" }
          ]
        },
        "erp": {
          "question": "How do you currently manage inventory, sales, and accounting?",
          "options": [
            { "id": "manual", "label": "Spreadsheets, notebooks, or chats" },
            { "id": "disconnected", "label": "Multiple tools that don't talk to each other" },
            { "id": "existing_odoo", "label": "We already use Odoo, but need optimization or migration" }
          ]
        },
        "custom_software": {
          "question": "What is taking up most of your team's time right now?",
          "options": [
            { "id": "manual_tasks", "label": "Repetitive manual tasks" },
            { "id": "internal_portal", "label": "We need our own internal platform or client portal" },
            { "id": "saas", "label": "We want to launch a digital product / SaaS" }
          ],
          "notesPlaceholder": "Optional: briefly describe the workflow you want to automate..."
        },
        "tech_capabilities": {
          "question": "Which technical capability do you need?",
          "options": [
            { "id": "integrations", "label": "Software & API integrations" },
            { "id": "bi", "label": "Data dashboards / Business Intelligence" },
            { "id": "cloud", "label": "Cloud migration & DevOps" },
            { "id": "consulting", "label": "Strategic consulting / Other" }
          ],
          "notesPlaceholder": "Optional: briefly describe your need..."
        }
      },
      "step4": {
        "question": "How soon would you like this up and running?",
        "options": [
          { "id": "high", "label": "As soon as possible (this month)" },
          { "id": "medium", "label": "In 1 to 3 months (planning phase)" },
          { "id": "exploring", "label": "Just exploring options" }
        ]
      },
      "step5": {
        "question": "What is your estimated starting budget?",
        "ranges": {
          "platforms": [
            { "id": "under_3500", "label": "Under $200 USD" },
            { "id": "3500_9500", "label": "$200 – $550 USD" },
            { "id": "over_9500", "label": "$550 USD or more" }
          ],
          "b2b": [
            { "id": "under_15k", "label": "Under $850 USD" },
            { "id": "15k_45k", "label": "$850 – $2,500 USD" },
            { "id": "over_45k", "label": "Over $2,500 USD" },
            { "id": "undefined", "label": "Not defined yet (need guidance)" }
          ]
        }
      },
      "results": {
        "ready": {
          "title": "All set, {name}! We know how to help.",
          "desc": "The next step is a quick 15-minute call to review your case and send you a tailored proposal.",
          "cta": "Book a discovery call"
        },
        "whatsapp": {
          "title": "We have flexible options to get started, {name}.",
          "desc": "Message us on WhatsApp with your pre-filled summary to explore a phased approach.",
          "cta": "Continue on WhatsApp"
        },
        "exploring": {
          "title": "Thanks for sharing your project, {name}.",
          "desc": "We saved your answers. Whenever you're ready, feel free to book a no-pressure call.",
          "cta": "Book when ready"
        }
      },
      "errors": {
        "required": "This field is required.",
        "invalidContact": "Enter a valid email or phone number.",
        "submitFailed": "Something went wrong. Please try again."
      }
    }
  },
} as const;

export type Lang = keyof typeof ui;
