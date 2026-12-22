import type { Post } from "../posts";

export const pipelineDeVentasB2b: Post = {
  slug: "pipeline-de-ventas-b2b",
  title: "Pipeline de ventas B2B: qué es, etapas y cómo gestionarlo",
  description:
    "Qué es un pipeline de ventas B2B, en qué se diferencia del embudo, qué etapas usar en una empresa de tecnología, cómo calcular cuánto pipeline necesitás, cómo pronosticar ventas y cómo revisarlo cada semana.",
  category: "Estrategia comercial",
  date: "2026-12-22",
  readingMinutes: 7,
  answer:
    "El pipeline de ventas es el conjunto de oportunidades abiertas que tiene tu equipo comercial en un momento dado, ordenadas por etapa, con su valor, su fecha estimada de cierre y su próximo paso. Sirve para saber qué ventas están en juego, dónde se traban y si alcanzan para llegar al objetivo. Para calcular cuánto necesitás, dividí tu objetivo de ventas por tu tasa de cierre: si querés vender USD 50.000 y cerrás una de cada cuatro oportunidades, necesitás unos USD 200.000 en pipeline.",
  keywords: [
    "pipeline de ventas",
    "pipeline de ventas B2B",
    "qué es un pipeline de ventas",
    "etapas del pipeline de ventas",
    "gestión del pipeline comercial",
  ],
  body: [
    {
      type: "p",
      text: "¿Cuánto vas a vender el próximo trimestre? Si la respuesta depende del optimismo de cada vendedor, falta un pipeline bien armado. Con uno ordenado, ves qué oportunidades están vivas, cuáles se frenaron y si hace falta salir a buscar más antes de que el mes se complique.",
    },
    { type: "h2", text: "Qué es un pipeline de ventas" },
    {
      type: "p",
      text: "Es la vista de todas las oportunidades abiertas, ubicadas en la etapa del proceso de venta en la que están. Cada oportunidad debería tener, como mínimo, estos datos:",
    },
    {
      type: "ul",
      items: [
        "Empresa y contactos que participan de la decisión.",
        "Etapa actual.",
        "Valor estimado.",
        "Fecha probable de cierre.",
        "Próximo paso, con fecha y responsable.",
      ],
    },
    { type: "h2", text: "Pipeline y embudo de ventas: la diferencia" },
    {
      type: "p",
      text: "El embudo mide proporciones: de cada 100 contactos, cuántos llegan a reunión, a propuesta y a cierre. El pipeline muestra casos concretos: qué empresas están hoy en cada etapa y cuánto valen. El embudo te dice qué mejorar en el proceso; el pipeline, qué hacer esta semana.",
    },
    {
      type: "links",
      items: [{ href: "/blog/embudo-de-ventas-b2b", label: "Embudo de ventas B2B: etapas, métricas y cómo armarlo" }],
    },
    { type: "h2", text: "Etapas de un pipeline B2B" },
    {
      type: "p",
      text: "Un modelo que funciona como punto de partida para una empresa de software o servicios IT. Lo importante es la condición para avanzar: algo que hizo el comprador, no una sensación del vendedor.",
    },
    {
      type: "ol",
      items: [
        "Reunión agendada: un contacto del cliente ideal aceptó una fecha.",
        "Oportunidad calificada: confirmó un problema real y quiere evaluar cómo resolverlo.",
        "Demo o relevamiento: participó de una demostración o compartió sus requerimientos.",
        "Propuesta presentada: recibió y revisó con vos el alcance y el precio.",
        "Negociación: está discutiendo condiciones, contrato o aprobación interna.",
        "Ganada o perdida: firmó, o quedó registrado el motivo por el que no avanzó.",
      ],
    },
    { type: "h2", text: "Cuánto pipeline necesitás" },
    {
      type: "quote",
      text: "Pipeline necesario = objetivo de ventas ÷ tasa de cierre",
    },
    {
      type: "p",
      text: "Un ejemplo ficticio: el objetivo del trimestre es USD 50.000 y cerrás el 25% del valor que entra en el pipeline. Necesitás USD 200.000 en oportunidades calificadas. Si tu venta promedio es de USD 10.000, son 20 oportunidades.",
    },
    {
      type: "p",
      text: "Se suele repetir que hay que tener tres veces el objetivo, pero eso solo alcanza si cerrás una de cada tres. Usá tu propia tasa, y contá solo las oportunidades que pueden cerrarse dentro del período según lo que dura tu ciclo de ventas.",
    },
    {
      type: "links",
      items: [{ href: "/blog/ciclo-de-ventas-b2b", label: "Ciclo de ventas B2B: qué es, cuánto dura y cómo acortarlo" }],
    },
    { type: "h2", text: "Cómo pronosticar ventas con el pipeline" },
    {
      type: "p",
      text: "Una forma simple es el pipeline ponderado: multiplicás el valor de cada oportunidad por la probabilidad de cierre de su etapa y sumás los resultados.",
    },
    {
      type: "ul",
      items: [
        "Calificadas: USD 60.000 con 20% de probabilidad = USD 12.000.",
        "Con propuesta: USD 40.000 con 40% = USD 16.000.",
        "En negociación: USD 20.000 con 70% = USD 14.000.",
        "Pronóstico ponderado: USD 42.000.",
      ],
    },
    {
      type: "p",
      text: "Los porcentajes son de ejemplo: los tuyos salen de tu historial. Con pocas oportunidades, el promedio engaña, porque un solo contrato grande se gana o se pierde entero. En ese caso conviene revisarlas una por una.",
    },
    { type: "h2", text: "La revisión semanal del pipeline" },
    {
      type: "p",
      text: "Con media hora por semana suele alcanzar, si cada vendedor llega con los datos actualizados. Estas son las preguntas que ordenan la reunión:",
    },
    {
      type: "ul",
      items: [
        "¿Qué oportunidades avanzaron de etapa y cuáles no se movieron?",
        "¿Cuáles no tienen un próximo paso con fecha?",
        "¿Cuáles llevan en la misma etapa mucho más tiempo que lo habitual?",
        "¿Hablamos con quien decide o solo con un contacto?",
        "¿Entraron suficientes oportunidades nuevas para reemplazar las que se cerraron o se perdieron?",
      ],
    },
    {
      type: "links",
      items: [{ href: "/blog/que-es-un-crm-y-cual-elegir", label: "Qué es un CRM y cuál elegir" }],
    },
    { type: "h2", text: "Señales de un pipeline poco sano" },
    {
      type: "ul",
      items: [
        "Está lleno de oportunidades viejas que nadie se anima a cerrar como perdidas.",
        "Casi todo el valor depende de una o dos cuentas.",
        "Hay mucho en propuesta y casi nada en las primeras etapas: en unos meses va a faltar trabajo.",
        "Las fechas de cierre se corren todos los meses.",
        "No se registra por qué se pierden las ventas.",
      ],
    },
    { type: "h2", text: "Cómo mantenerlo lleno" },
    {
      type: "p",
      text: "El error más común es prospectar solo cuando faltan ventas. Como en B2B pasan meses entre la primera reunión y la firma, el hueco de hoy se generó bastante antes. La prospección tiene que ser constante, incluso cuando el equipo está ocupado cerrando.",
    },
    {
      type: "links",
      items: [
        { href: "/blog/como-hacer-prospeccion-de-clientes-b2b", label: "Cómo hacer prospección de clientes B2B" },
        { href: "/blog/como-calificar-leads-b2b-bant-champ-meddic", label: "Cómo calificar leads B2B: BANT, CHAMP y MEDDIC" },
      ],
    },
    {
      type: "p",
      text: "En ENBI nos ocupamos de esa primera parte: generamos reuniones calificadas con decisores para empresas de tecnología en Latinoamérica y España, para que el pipeline reciba oportunidades nuevas mientras tu equipo se dedica a cerrar.",
    },
    {
      type: "links",
      title: "Seguí leyendo",
      items: [
        { href: "/blog/cac-y-ltv-b2b", label: "CAC y LTV en B2B: qué son, cómo calcularlos y ejemplos" },
        { href: "/servicios/generacion-de-leads-b2b", label: "Servicio de generación de leads B2B" },
      ],
    },
  ],
  faqs: [
    {
      q: "¿Qué es un pipeline de ventas?",
      a: "Es el conjunto de oportunidades de venta abiertas en un momento dado, ordenadas por etapa, con su valor, su fecha estimada de cierre y su próximo paso.",
    },
    {
      q: "¿Cuál es la diferencia entre pipeline y embudo de ventas?",
      a: "El embudo mide qué porcentaje de contactos pasa de una etapa a la siguiente. El pipeline muestra las oportunidades concretas que están abiertas hoy, en qué etapa están y cuánto valen.",
    },
    {
      q: "¿Cuáles son las etapas de un pipeline de ventas B2B?",
      a: "Un modelo habitual es: reunión agendada, oportunidad calificada, demo o relevamiento, propuesta presentada, negociación y ganada o perdida. Conviene adaptarlas a tu proceso de venta real.",
    },
    {
      q: "¿Cuánto pipeline necesito para llegar a mi objetivo?",
      a: "Dividí el objetivo de ventas por tu tasa de cierre. Para vender USD 50.000 con una tasa del 25%, necesitás unos USD 200.000 en oportunidades calificadas que puedan cerrarse en el período.",
    },
    {
      q: "¿Cada cuánto hay que revisar el pipeline?",
      a: "Una vez por semana es una buena frecuencia para la mayoría de los equipos B2B: permite detectar oportunidades frenadas y definir próximos pasos antes de que se enfríen.",
    },
  ],
};
