import { ContentData } from './types';

export const CONTENT: Record<string, ContentData> = {
  es: {
    nav: {
      home: "Inicio",
      about: "Nosotros",
      services: "Servicios",
      contact: "Contacto",
    },
    hero: {
      title: "Tu aliado estratégico en soluciones jurídicas integrales",
      subtitle: "Expertos en trámites internacionales, inmobiliarios y societarios desde Ecuador para el mundo.",
      cta: "Contáctanos",
    },
    intro: {
      title: "Bienvenidos a Lexdata Services",
      text: `Lexdata Services es una firma ecuatoriana de consultoría legal, concebida para la era digital. Ofrecemos soluciones jurídicas especializadas y de alto valor en las áreas inmobiliaria, notarial, municipal y registral. Brindamos asesoría experta y patrocinio legal para la formalización de escrituras públicas, adaptándonos a las necesidades de un mercado dinámico y globalizado.
      
      Con Lexdata Services, accedes a un servicio personalizado y eficiente. Simplificamos tus trámites, coordinando cada paso con precisión y puntualidad. Te liberamos de todas las filas y resolvemos cualquier complicación y al concluir exitosamente tus gestiones te hacemos llegar tus documentos a cualquier parte de Ecuador o del mundo.`,
    },
    mission: {
      title: "Nuestra Misión",
      text: "Proveer soluciones legales ágiles, seguras y personalizadas, eliminando barreras geográficas y burocráticas para conectar a los ecuatorianos y extranjeros con sus objetivos legales en el país.",
    },
    vision: {
      title: "Nuestra Visión",
      text: "Ser el referente líder en servicios legales digitales y gestión notarial en Ecuador, reconocidos por nuestra eficiencia, transparencia y alcance global.",
    },
    services: {
      title: "Nuestras Áreas de Práctica",
      subtitle: "Soluciones especializadas adaptadas a tus necesidades",
      categories: [
        {
          id: "real-estate",
          title: "Bienes Raíces e Inmobiliarios",
          icon: "Building",
          description: "Gestión integral de propiedades y escrituras.",
          services: [
            {
              id: "compraventa",
              title: "Compraventa",
              description: "Asesoría completa en la adquisición o venta de bienes inmuebles.",
              requirements: ["Cédulas de identidad", "Escritura anterior", "Certificado de gravámenes", "Pago de impuesto predial"],
              procedures: ["Revisión de documentos", "Elaboración de minuta", "Firma en notaría", "Inscripción en Registro de la Propiedad"]
            },
            {
              id: "promesas",
              title: "Promesas de Compraventa",
              description: "Asegura tu negocio inmobiliario con un contrato previo vinculante.",
              requirements: ["Acuerdo de precio y plazos", "Documentos de identidad", "Certificado del bien"],
              procedures: ["Redacción de cláusulas penales", "Firma notarial", "Seguimiento de cumplimiento"]
            },
            {
              id: "donacion",
              title: "Donación",
              description: "Transferencia gratuita de dominio de manera legal y ordenada.",
              requirements: ["Insinuación notarial (si aplica)", "Avalúo del bien", "Identificación de donante y donatario"],
              procedures: ["Declaración de impuestos", "Elaboración de escritura", "Registro"]
            },
            {
              id: "particion",
              title: "Partición y Adjudicación",
              description: "División legal de bienes hereditarios o gananciales.",
              requirements: ["Posesión efectiva", "Levantamiento topográfico (si aplica)", "Acuerdo entre partes"],
              procedures: ["Aprobación municipal", "Sorteo o acuerdo de lotes", "Escritura de partición"]
            }
          ]
        },
        {
          id: "powers",
          title: "Poderes",
          icon: "FileSignature",
          description: "Representación legal segura dentro y fuera del país.",
          services: [
            {
              id: "special-power",
              title: "Poderes Especiales",
              description: "Autorización para actos específicos y determinados.",
              requirements: ["Minuta o detalle exacto del encargo", "Cédula o Pasaporte del mandante", "Datos del apoderado"],
              procedures: ["Validación de identidad", "Firma presencial o telemática", "Apostilla (si es extranjero)"]
            },
            {
              id: "general-power",
              title: "Poderes Generales",
              description: "Mandato amplio para administración de bienes y negocios.",
              requirements: ["Identificación vigente", "Definición de alcances"],
              procedures: ["Redacción legal", "Protocolización notarial"]
            }
          ]
        },
        {
          id: "corporate",
          title: "Societario",
          icon: "Briefcase",
          description: "Constitución y estructuración de empresas.",
          services: [
            {
              id: "limited",
              title: "Constitución Cía. Limitada",
              description: "Ideal para empresas familiares o cerradas.",
              requirements: ["Reserva de nombre", "Capital mínimo $400", "Mínimo 2 socios"],
              procedures: ["Elaboración de estatutos", "Aprobación Superintendencia", "Inscripción Mercantil"]
            },
            {
              id: "anonima",
              title: "Constitución Sociedad Anónima",
              description: "Para empresas de capital abierto y gran escala.",
              requirements: ["Capital mínimo $800", "Accionistas", "Junta directiva"],
              procedures: ["Estatutos sociales", "Integración de capital", "Permiso de funcionamiento"]
            },
            {
              id: "civil",
              title: "Sociedades Civiles y Comerciales",
              description: "Estructuras flexibles para profesionales o negocios específicos.",
              requirements: ["Objeto social claro", "Aportes de socios"],
              procedures: ["Contrato privado o escritura pública", "RUC"]
            }
          ]
        },
        {
          id: "minors",
          title: "Salidas de Menores",
          icon: "Plane",
          description: "Autorizaciones legales para viaje de niños y adolescentes.",
          services: [
            {
              id: "permiso-salida",
              title: "Permiso de Salida",
              description: "Autorización notarial o judicial para viaje al exterior.",
              requirements: ["Partida de nacimiento", "Cédulas de padres", "Datos de viaje"],
              procedures: ["Comparecencia de padres", "Registro en sistema migratorio"]
            }
          ]
        },
        {
          id: "electronic",
          title: "Escrituras Electrónicas",
          icon: "Cpu",
          description: "Modernización y agilidad en tus documentos legales.",
          services: [
            {
              id: "digital-deed",
              title: "Gestión Digital",
              description: "Trámite 100% digital con firma electrónica.",
              requirements: ["Firma electrónica válida", "Documentos digitalizados"],
              procedures: ["Validación remota", "Otorgamiento virtual"]
            }
          ]
        }
      ]
    },
    cta: {
      title: "¿Listo para agilizar tus trámites?",
      text: "Agenda una consulta hoy mismo a través de WhatsApp. Estamos listos para ayudarte.",
      button: "Contactar por WhatsApp",
    },
    footer: {
      rights: "Todos los derechos reservados.",
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      contact: "Contact",
    },
    hero: {
      title: "Your strategic ally in comprehensive legal solutions",
      subtitle: "Experts in international, real estate, and corporate procedures from Ecuador to the world.",
      cta: "Contact Us",
    },
    intro: {
      title: "Welcome to Lexdata Services",
      text: `Lexdata Services is an Ecuadorian legal consulting firm, conceived for the digital era. We offer specialized, high-value legal solutions in real estate, notary, municipal, and registration areas. We provide expert advice and legal sponsorship for the formalization of public deeds, adapting to the needs of a dynamic and globalized market.

      With Lexdata Services, you access a personalized and efficient service. We simplify your procedures, coordinating every step with precision and punctuality. We free you from all the lines, resolve any complications, and upon successfully concluding your management, we deliver your documents to any part of Ecuador or the world.`,
    },
    mission: {
      title: "Our Mission",
      text: "To provide agile, secure, and personalized legal solutions, eliminating geographical and bureaucratic barriers to connect Ecuadorians and foreigners with their legal goals in the country.",
    },
    vision: {
      title: "Our Vision",
      text: "To be the leading benchmark in digital legal services and notary management in Ecuador, recognized for our efficiency, transparency, and global reach.",
    },
    services: {
      title: "Our Practice Areas",
      subtitle: "Specialized solutions adapted to your needs",
      categories: [
        {
          id: "real-estate",
          title: "Real Estate",
          icon: "Building",
          description: "Comprehensive property and deed management.",
          services: [
            {
              id: "compraventa",
              title: "Buying & Selling",
              description: "Complete advice on acquiring or selling real estate.",
              requirements: ["IDs", "Previous deed", "Lien certificate", "Property tax payment"],
              procedures: ["Document review", "Drafting minutes", "Notary signing", "Property Registry Registration"]
            },
            {
              id: "promesas",
              title: "Promises of Sale",
              description: "Secure your real estate business with a binding preliminary contract.",
              requirements: ["Price and deadline agreement", "ID documents", "Property certificate"],
              procedures: ["Drafting penalty clauses", "Notary signing", "Compliance tracking"]
            },
            {
              id: "donacion",
              title: "Donation",
              description: "Free transfer of ownership in a legal and orderly manner.",
              requirements: ["Notarial insinuation (if applicable)", "Property appraisal", "Donor and donee ID"],
              procedures: ["Tax declaration", "Deed drafting", "Registration"]
            },
            {
              id: "particion",
              title: "Partition & Adjudication",
              description: "Legal division of inherited or marital assets.",
              requirements: ["Effective possession", "Topographic survey (if applicable)", "Agreement between parties"],
              procedures: ["Municipal approval", "Lottery or lot agreement", "Partition deed"]
            }
          ]
        },
        {
          id: "powers",
          title: "Powers of Attorney",
          icon: "FileSignature",
          description: "Secure legal representation inside and outside the country.",
          services: [
            {
              id: "special-power",
              title: "Special Powers",
              description: "Authorization for specific and determined acts.",
              requirements: ["Minute or exact detail of the assignment", "ID or Passport", "Agent details"],
              procedures: ["Identity validation", "In-person or telematics signature", "Apostille (if foreign)"]
            },
            {
              id: "general-power",
              title: "General Powers",
              description: "Broad mandate for asset and business administration.",
              requirements: ["Valid ID", "Scope definition"],
              procedures: ["Legal drafting", "Notarial protocolization"]
            }
          ]
        },
        {
          id: "corporate",
          title: "Corporate",
          icon: "Briefcase",
          description: "Constitution and structuring of companies.",
          services: [
            {
              id: "limited",
              title: "Limited Liability Company",
              description: "Ideal for family or closed companies.",
              requirements: ["Name reservation", "Minimum capital $400", "Minimum 2 partners"],
              procedures: ["Statute drafting", "Superintendence Approval", "Mercantile Registration"]
            },
            {
              id: "anonima",
              title: "Corporation (S.A.)",
              description: "For open capital and large-scale companies.",
              requirements: ["Minimum capital $800", "Shareholders", "Board of directors"],
              procedures: ["Social statutes", "Capital integration", "Operating permit"]
            },
            {
              id: "civil",
              title: "Civil & Commercial Societies",
              description: "Flexible structures for professionals or specific businesses.",
              requirements: ["Clear social object", "Partner contributions"],
              procedures: ["Private contract or public deed", "Tax ID (RUC)"]
            }
          ]
        },
        {
          id: "minors",
          title: "Minors Exiting Country",
          icon: "Plane",
          description: "Legal authorizations for travel of children and adolescents.",
          services: [
            {
              id: "permiso-salida",
              title: "Exit Permit",
              description: "Notarial or judicial authorization for travel abroad.",
              requirements: ["Birth certificate", "Parents' IDs", "Trip details"],
              procedures: ["Parents' appearance", "Registration in migratory system"]
            }
          ]
        },
        {
          id: "electronic",
          title: "Electronic Deeds",
          icon: "Cpu",
          description: "Modernization and agility in your legal documents.",
          services: [
            {
              id: "digital-deed",
              title: "Digital Management",
              description: "100% digital process with electronic signature.",
              requirements: ["Valid electronic signature", "Digitized documents"],
              procedures: ["Remote validation", "Virtual granting"]
            }
          ]
        }
      ]
    },
    cta: {
      title: "Ready to streamline your procedures?",
      text: "Schedule a consultation today via WhatsApp. We are ready to help you.",
      button: "Contact via WhatsApp",
    },
    footer: {
      rights: "All rights reserved.",
    }
  }
};