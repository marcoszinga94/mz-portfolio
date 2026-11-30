import type { Carrusel } from "../types";

/**
 * Carruseles educativos para Instagram.
 *
 * Cada carrusel se exporta como una carpeta de placas de 1080x1350 con
 * `npm run generate-carousels`. La portada y el cierre los arma el script
 * a partir de `categoria`, `titulo` y `subtitulo`; los `slides` son el cuerpo.
 */
const carousels: Carrusel[] = [
  {
    id: "errores-web",
    categoria: "Diagnóstico",
    titulo: "5 errores que le cuestan clientes a tu web",
    subtitulo: "Revisá tu sitio con esta lista y corregí lo que te está jugando en contra.",
    slides: [
      {
        tipo: "punto",
        icono: "timer",
        titulo: "Tarda más de 3 segundos en abrir",
        texto:
          "Cada segundo extra de carga hace que se vaya más gente. Si tu web tarda, el visitante vuelve a Google antes de ver lo que ofrecés.",
        nota: "Medí tu web en PageSpeed Insights. Debería cargar en menos de 3 segundos desde el celular.",
      },
      {
        tipo: "punto",
        icono: "device-mobile",
        titulo: "Se ve mal en el celular",
        texto:
          "La mayoría de tu público entra desde el teléfono. Si hay que hacer zoom para leer o los botones quedan chicos, la visita termina ahí.",
      },
      {
        tipo: "punto",
        icono: "whatsapp-logo",
        titulo: "No hay una forma clara de contactarte",
        texto:
          "Si el botón de WhatsApp o el formulario no están a la vista, el cliente le escribe a otro. Un solo toque, sin buscar por toda la página.",
      },
      {
        tipo: "punto",
        icono: "currency-circle-dollar",
        titulo: "No se entiende qué vendés ni a quién",
        texto:
          "Tu portada tiene que decir en una frase qué hacés, para quién y qué tiene que hacer el visitante. Si hay que adivinarlo, perdiste.",
      },
      {
        tipo: "punto",
        icono: "magnifying-glass",
        titulo: "No aparecés en Google",
        texto:
          "Sin títulos, textos y datos técnicos bien puestos, tu web es invisible para las búsquedas de tu zona.",
        nota: "Buscá tu rubro más tu ciudad. Si no aparecés, tu web no está trabajando para vos.",
      },
      {
        tipo: "cierre",
        titulo: "¿Cuántos de estos tiene tu web?",
        texto:
          "Reviso tu sitio sin costo y te digo qué corregir primero. Sin compromiso y con prioridades claras.",
      },
    ],
    caption:
      "Tu web debería traerte consultas, no ahuyentarlas.\n\nEstos son los 5 errores que veo más seguido en sitios de negocios locales: tarda en cargar, se ve mal en el celular, no hay forma clara de contactarte, no se entiende qué vendés y no aparecés en Google.\n\nNinguno es grave si lo corregís a tiempo. ¿Cuántos tiene el tuyo?",
    hashtags: [
      "desarrolloweb",
      "paginaweb",
      "pymes",
      "negocioslocales",
      "lacarlota",
      "cordoba",
      "seo",
      "marketingdigital",
    ],
  },
  {
    id: "cuanto-cuesta",
    categoria: "Presupuesto",
    titulo: "Cuánto cuesta y cuánto tarda una web",
    subtitulo: "Rangos reales y qué hace que un proyecto valga más o menos. Sin vueltas.",
    slides: [
      {
        tipo: "dato",
        valor: "2 a 3",
        etiqueta: "semanas",
        texto: "Una web institucional: portada, servicios, sobre tu negocio y contacto.",
      },
      {
        tipo: "dato",
        valor: "4 a 8",
        etiqueta: "semanas",
        texto: "Un sistema con usuarios, panel de administración y base de datos.",
      },
      {
        tipo: "lista",
        titulo: "Qué mueve el precio",
        texto: "Ningún proyecto cuesta lo mismo que otro. Estas son las variables que más pesan.",
        items: [
          {
            icono: "list-checks",
            titulo: "Cantidad de secciones",
            texto: "No es lo mismo una web de 4 secciones que un catálogo con 40 productos.",
          },
          {
            icono: "database",
            titulo: "Usuarios y datos",
            texto: "Cada rol, permiso y reporte suma desarrollo y pruebas.",
          },
          {
            icono: "image",
            titulo: "Contenido listo o a producir",
            texto: "Si ya tenés textos y fotos, avanza más rápido y cuesta menos.",
          },
          {
            icono: "wrench",
            titulo: "Integraciones",
            texto: "Pagos, turnos, envíos o facturación se cotizan aparte.",
          },
        ],
      },
      {
        tipo: "punto",
        icono: "receipt",
        titulo: "Un presupuesto serio es cerrado",
        texto:
          "Alcance, plazos y precio por escrito antes de empezar. Sin costos escondidos y sin cambios de número a mitad de camino.",
        nota: "Si el número te lo dan recién al final, es una mala señal.",
      },
      {
        tipo: "cierre",
        titulo: "Te paso un número concreto",
        texto:
          "Contame qué necesitás y en menos de 24 horas tenés una propuesta con alcance, plazos y precio.",
      },
    ],
    caption:
      "¿Cuánto sale una web? Depende, pero no deberías quedarte con esa respuesta.\n\nLos plazos reales: una web institucional toma entre 2 y 3 semanas y un sistema con usuarios y panel entre 4 y 8. El precio lo mueven la cantidad de secciones, si hay usuarios y datos, si el contenido está listo y qué integraciones hacen falta.\n\nY una regla simple: un presupuesto serio es cerrado, con alcance y plazos por escrito antes de empezar.",
    hashtags: [
      "presupuesto",
      "desarrolloweb",
      "paginaweb",
      "softwareamedida",
      "emprendedores",
      "pymes",
      "cordoba",
      "argentina",
    ],
  },
  {
    id: "instagram-vs-web",
    categoria: "Estrategia",
    titulo: "Tu Instagram no reemplaza tu página web",
    subtitulo: "Las redes te hacen visible. La web te hace vender.",
    slides: [
      {
        tipo: "punto",
        icono: "hourglass",
        titulo: "En redes, tu contenido dura horas",
        texto:
          "Al día siguiente, esa publicación ya casi no se ve. Tu web sigue ahí, trabajando también mientras dormís.",
      },
      {
        tipo: "punto",
        icono: "magnifying-glass",
        titulo: "Tus clientes te buscan en Google",
        texto:
          "Cuando alguien necesita lo que ofrecés, busca. Si no tenés web, el que aparece en los resultados es tu competencia.",
      },
      {
        tipo: "punto",
        icono: "storefront",
        titulo: "Tu perfil no es tu local",
        texto:
          "Servicios, precios, catálogo, horarios y formas de pago ordenados en un espacio que controlás vos, no un algoritmo.",
      },
      {
        tipo: "lista",
        titulo: "Lo que el perfil no te da",
        items: [
          {
            icono: "shield-check",
            titulo: "Sos dueño del espacio",
            texto: "Nadie te cambia las reglas del día a la mañana.",
          },
          {
            icono: "map-pin",
            titulo: "Aparecés en búsquedas de tu zona",
            texto: "Que te encuentren en tu ciudad, no solo tus seguidores.",
          },
          {
            icono: "chart-line-up",
            titulo: "Métricas reales",
            texto: "Sabés cuántos entran, de dónde vienen y qué miran.",
          },
        ],
      },
      {
        tipo: "cierre",
        titulo: "Sumá tu web al perfil",
        texto:
          "El Instagram te trae la gente. La web la convierte en clientes. Armo la tuya con WhatsApp integrado.",
      },
    ],
    caption:
      "Tu Instagram no reemplaza tu página web. Cumplen funciones distintas.\n\nLas redes te dan alcance: te ve gente que no te conoce y te sigue. La web te da búsqueda, control y datos. Cuando alguien busca tu rubro en su ciudad, ahí no aparece un post, aparece un sitio.\n\nLo ideal es usar las dos: el perfil para atraer y la web para que decidan escribirte.",
    hashtags: [
      "instagramparanegocios",
      "redessociales",
      "paginaweb",
      "estrategiadigital",
      "pymes",
      "negocioslocales",
      "desarrolloweb",
      "marketing",
    ],
  },
  {
    id: "antes-de-contratar",
    categoria: "Antes de contratar",
    titulo: "7 preguntas antes de contratar",
    subtitulo: "Lo que conviene preguntar antes de elegir quién hace tu web. Pedilo por escrito.",
    slides: [
      {
        tipo: "punto",
        icono: "question",
        titulo: "¿El dominio queda a mi nombre?",
        texto:
          "El dominio y el hosting tienen que ser tuyos, no del proveedor. Si mañana cambiás de equipo, te los llevás.",
      },
      {
        tipo: "punto",
        icono: "code",
        titulo: "¿Me entregás el código?",
        texto: "Un trabajo serio no te deja atado. Vos sos dueño de lo que pagaste.",
      },
      {
        tipo: "punto",
        icono: "receipt",
        titulo: "¿Qué incluye el presupuesto?",
        texto: "Alcance, plazos, revisiones incluidas y qué se cotiza aparte. Todo detallado.",
      },
      {
        tipo: "punto",
        icono: "headset",
        titulo: "¿Qué pasa si algo se rompe?",
        texto:
          "Soporte después de la entrega, tiempos de respuesta y si existe un plan de mantenimiento.",
      },
      {
        tipo: "punto",
        icono: "folder-simple",
        titulo: "¿Cómo voy a ver el avance?",
        texto:
          "Entregas parciales para revisar el trabajo en proceso y un canal claro para consultar dudas.",
      },
      {
        tipo: "punto",
        icono: "file-text",
        titulo: "¿Qué necesito darte para empezar?",
        texto: "Textos, logo e imágenes. Si no los tenés, ese trabajo se puede sumar al proyecto.",
      },
      {
        tipo: "punto",
        icono: "eye",
        titulo: "¿Puedo ver trabajos anteriores?",
        texto:
          "Un portfolio real y, si se puede, la opinión de un cliente valen más que cualquier promesa.",
        nota: "Si no te pueden mostrar nada, mejor seguir buscando.",
      },
      {
        tipo: "cierre",
        titulo: "Estas respuestas las tengo claras",
        texto:
          "Escribime y te cuento cómo trabajo: presupuesto cerrado, avances periódicos y el proyecto a tu nombre.",
      },
    ],
    caption:
      "Antes de contratar a alguien para tu web, hacé estas 7 preguntas.\n\nDominio a tu nombre, entrega del código, qué incluye el presupuesto, qué pasa si algo se rompe, cómo vas a ver el avance, qué necesitás tener listo y si podés ver trabajos anteriores.\n\nUn profesional serio las responde sin problema y por escrito. Si alguna esquiva la respuesta, es información valiosa para decidir.",
    hashtags: [
      "consejos",
      "contratar",
      "desarrolloweb",
      "freelance",
      "pymes",
      "emprendedores",
      "proyectos",
      "cordoba",
    ],
  },
  {
    id: "sistema-a-medida",
    categoria: "Sistemas",
    titulo: "5 señales de que tu negocio necesita un sistema",
    subtitulo: "Cuando el Excel y el WhatsApp ya no alcanzan.",
    slides: [
      {
        tipo: "punto",
        icono: "file-text",
        titulo: "Anotás todo en papel o en planillas",
        texto:
          "Turnos, socios, stock o fichas de clientes viven en archivos que entiende una sola persona: vos.",
      },
      {
        tipo: "punto",
        icono: "clock",
        titulo: "Perdés consultas por no responder a tiempo",
        texto:
          "Mensajes que llegan mientras trabajás y quedan sin contestar. Del otro lado, el cliente ya escribió a otro.",
        nota: "Con turnos online y recordatorios automáticos, esa pérdida baja muchísimo.",
      },
      {
        tipo: "punto",
        icono: "coins",
        titulo: "No sabés con claridad quién pagó",
        texto: "Sin un registro central, cobrar y controlar se vuelve un trabajo aparte cada mes.",
      },
      {
        tipo: "punto",
        icono: "chart-line-up",
        titulo: "No tenés números para decidir",
        texto:
          "Cuántos clientes tenés, cuántos vuelven y qué servicio funciona mejor. Datos para decidir, no intuición.",
      },
      {
        tipo: "punto",
        icono: "lock-key",
        titulo: "Todo depende de una sola persona",
        texto:
          "Si el sistema vive en tu cabeza, no podés delegar, tomar vacaciones ni crecer sin que algo se caiga.",
      },
      {
        tipo: "cierre",
        titulo: "Te armo el sistema a medida",
        texto:
          "Panel claro, usuarios con permisos por rol y base de datos en la nube. Contame cómo trabajás hoy.",
      },
    ],
    caption:
      "El Excel funcionó bien hasta que dejó de alcanzar.\n\nEstas son las 5 señales de que tu negocio ya necesita un sistema: todo anotado en planillas, consultas que se pierden por no responder, falta de control sobre los pagos, decisiones sin números y procesos que dependen de una sola persona.\n\nUn sistema a medida ordena eso: turnos, clientes, pagos y reportes en un panel que podés usar vos y tu equipo.",
    hashtags: [
      "sistemas",
      "softwareamedida",
      "gestion",
      "gimnasios",
      "clinicas",
      "pymes",
      "transformaciondigital",
      "cordoba",
    ],
  },
];

export default carousels;
