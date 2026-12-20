import type { Post } from "../posts";

export const leadScoringB2b: Post = {
  slug: "lead-scoring-b2b",
  title: "Lead scoring B2B: qué es y cómo armar un modelo simple",
  description:
    "Qué es el lead scoring en B2B, cómo se combinan los datos de perfil y de comportamiento, un modelo de puntuación de ejemplo para empresas de tecnología, cómo definir el umbral para pasar un lead a ventas y errores comunes.",
  category: "Generación de leads",
  date: "2026-12-20",
  readingMinutes: 7,
  answer:
    "El lead scoring es un sistema que asigna puntos a cada lead según qué tan bien encaja con tu cliente ideal (industria, tamaño, cargo) y qué tan interesado está (visitas a la página de precios, respuestas, descargas, pedidos de reunión). Cuando un lead supera un puntaje acordado entre marketing y ventas, pasa a un vendedor. Sirve para que el equipo comercial dedique su tiempo a los leads con más probabilidad de comprar, y conviene empezar con un modelo simple y ajustarlo con datos reales.",
  keywords: [
    "lead scoring",
    "lead scoring B2B",
    "qué es el lead scoring",
    "cómo hacer lead scoring",
    "puntuación de leads",
  ],
  body: [
    {
      type: "p",
      text: "Cuando los leads empiezan a llegar en cantidad, aparece un problema nuevo: no todos valen lo mismo y el equipo comercial no puede llamar a todos el mismo día. Sin un criterio, cada vendedor elige a quién llamar según su intuición, y los mejores leads se enfrían mientras se persigue a los que nunca iban a comprar. El lead scoring pone orden.",
    },
    { type: "h2", text: "Qué es el lead scoring" },
    {
      type: "p",
      text: "Es un método para priorizar leads asignándoles puntos. Cada dato que indica que la empresa encaja con tu cliente ideal o que muestra interés suma; cada señal negativa resta. El puntaje total indica qué tan cerca está el lead de estar listo para una conversación comercial.",
    },
    {
      type: "links",
      items: [{ href: "/blog/generacion-de-leads-b2b", label: "Generación de leads B2B: qué es un MQL, un SQL y cómo funciona el proceso" }],
    },
    { type: "h2", text: "Las dos dimensiones del scoring" },
    { type: "h3", text: "Perfil (fit): ¿es la empresa correcta?" },
    {
      type: "ul",
      items: [
        "Industria y tipo de empresa dentro de tu cliente ideal.",
        "Tamaño: cantidad de empleados o facturación.",
        "País o región donde operás.",
        "Cargo del contacto: si decide, influye o solo investiga.",
        "Tecnología que usa, cuando es relevante para tu solución.",
      ],
    },
    { type: "h3", text: "Comportamiento (interés): ¿está buscando ahora?" },
    {
      type: "ul",
      items: [
        "Visitas a páginas clave: precios, servicios, casos de éxito.",
        "Descargas de guías o inscripción a webinars.",
        "Respuestas a emails o mensajes de LinkedIn.",
        "Pedido de demo o de reunión: la señal más fuerte.",
        "Visitas repetidas en pocos días.",
      ],
    },
    {
      type: "p",
      text: "Las dos dimensiones importan. Un lead muy interesado que no encaja con tu cliente ideal rara vez compra; una empresa perfecta que no muestra ningún interés todavía no está lista para ventas.",
    },
    { type: "h2", text: "Ejemplo de modelo de lead scoring" },
    {
      type: "p",
      text: "Un modelo orientativo para una empresa de software que vende a empresas medianas. Los puntos exactos los ajustás con tus datos.",
    },
    {
      type: "ul",
      items: [
        "Industria dentro del cliente ideal: +15.",
        "Entre 50 y 500 empleados: +10.",
        "Cargo de dirección, gerencia o jefatura del área: +15.",
        "Visitó la página de precios o de servicios: +10.",
        "Visitó un caso de éxito: +5.",
        "Descargó una guía: +5.",
        "Respondió un email o mensaje con interés: +20.",
        "Pidió una demo o reunión: +30.",
        "Estudiante, proveedor o competidor: −50.",
        "Email personal (Gmail, Hotmail) en una venta corporativa: −10.",
        "Sin actividad en 60 días: −10.",
      ],
    },
    {
      type: "quote",
      text: "Con 50 puntos o más, el lead pasa a ventas; por debajo, sigue recibiendo contenido y seguimiento de marketing.",
    },
    { type: "h2", text: "Cómo armar tu modelo paso a paso" },
    {
      type: "ol",
      items: [
        "Mirá tus últimos clientes ganados: qué tenían en común en perfil y qué hicieron antes de comprar.",
        "Mirá también los leads perdidos o descalificados: qué señales los distinguían.",
        "Elegí entre cinco y diez criterios, no más. Un modelo simple se entiende y se usa.",
        "Asigná puntos según cuánto se relaciona cada criterio con las ventas cerradas.",
        "Acordá con ventas el umbral para pasar un lead y qué pasa con los que quedan por debajo.",
        "Configurá el puntaje en tu CRM o herramienta de automatización.",
        "Revisalo cada trimestre comparando puntajes con resultados reales.",
      ],
    },
    {
      type: "links",
      items: [{ href: "/blog/que-es-un-crm-y-cual-elegir", label: "Qué es un CRM y cuál elegir" }],
    },
    { type: "h2", text: "Lead scoring y calificación: no son lo mismo" },
    {
      type: "p",
      text: "El scoring es automático y se basa en datos: ordena la fila. La calificación es una conversación: confirma problema, presupuesto, decisores y momento. Un lead con puntaje alto merece una conversación rápida, pero solo esa conversación confirma si es una oportunidad real.",
    },
    {
      type: "links",
      items: [{ href: "/blog/como-calificar-leads-b2b-bant-champ-meddic", label: "Cómo calificar leads B2B: BANT, CHAMP y MEDDIC" }],
    },
    { type: "h2", text: "Cuándo no hace falta lead scoring" },
    {
      type: "p",
      text: "Si recibís pocos leads por mes, o si trabajás con prospección outbound sobre una lista de cuentas ya elegidas, un modelo de puntaje agrega más trabajo que valor. En esos casos alcanza con un buen cliente ideal y con calificar cada conversación. El scoring empieza a pagar cuando el volumen supera lo que el equipo puede atender con detalle.",
    },
    { type: "h2", text: "Errores comunes" },
    {
      type: "ul",
      items: [
        "Armar el modelo solo desde marketing, sin acordarlo con ventas.",
        "Darle muchos puntos a acciones fáciles, como abrir un email.",
        "Usar solo comportamiento e ignorar si la empresa encaja con el cliente ideal.",
        "No restar puntos por inactividad: un lead de hace seis meses no está caliente.",
        "No revisar nunca el modelo con los resultados reales.",
      ],
    },
    {
      type: "p",
      text: "En ENBI conversamos y calificamos cada lead antes de agendar una reunión, para que las empresas de tecnología con las que trabajamos en Latinoamérica y España reciban oportunidades listas para ventas, con o sin un modelo de scoring propio.",
    },
    {
      type: "links",
      title: "Seguí leyendo",
      items: [
        { href: "/blog/embudo-de-ventas-b2b", label: "Embudo de ventas B2B: etapas, métricas y cómo armarlo" },
        { href: "/servicios/generacion-de-leads-b2b", label: "Servicio de generación de leads B2B" },
      ],
    },
  ],
  faqs: [
    {
      q: "¿Qué es el lead scoring?",
      a: "Es un sistema que asigna puntos a cada lead según qué tan bien encaja con el cliente ideal y qué tan interesado está, para priorizar a quién contacta primero el equipo comercial.",
    },
    {
      q: "¿Qué criterios se usan en el lead scoring B2B?",
      a: "Datos de perfil, como industria, tamaño, país y cargo, y datos de comportamiento, como visitas a la página de precios, descargas, respuestas a emails y pedidos de demo. También se restan puntos por señales negativas o inactividad.",
    },
    {
      q: "¿Cuántos puntos necesita un lead para pasar a ventas?",
      a: "No hay un número universal: el umbral se acuerda entre marketing y ventas según el modelo de cada empresa, y se ajusta comparando los puntajes con las ventas que realmente se cierran.",
    },
    {
      q: "¿Cuál es la diferencia entre lead scoring y calificación de leads?",
      a: "El lead scoring es automático y prioriza leads con datos; la calificación es una conversación que confirma si hay problema, presupuesto, decisores y un momento para comprar.",
    },
    {
      q: "¿Qué herramientas sirven para hacer lead scoring?",
      a: "La mayoría de los CRM y plataformas de automatización de marketing, como HubSpot, Salesforce, Zoho o GoHighLevel, permiten asignar puntos por propiedades y acciones de los contactos.",
    },
  ],
};
