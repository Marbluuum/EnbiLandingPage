import type { Post } from "../posts";

export const cacLtvB2b: Post = {
  slug: "cac-y-ltv-b2b",
  title: "CAC y LTV en B2B: qué son, cómo calcularlos y ejemplos",
  description:
    "Qué son el CAC y el LTV, las fórmulas para calcularlos en una empresa de software o servicios B2B, un ejemplo con números, qué relación LTV/CAC buscar, cómo medir el recupero y cómo mejorar los dos.",
  category: "Estrategia comercial",
  date: "2026-12-21",
  readingMinutes: 7,
  answer:
    "El CAC (costo de adquisición de clientes) es todo lo que gastás en marketing y ventas en un período dividido por los clientes nuevos de ese período. El LTV (valor de vida del cliente) es el margen que te deja un cliente durante todo el tiempo que trabaja con vos: ingreso mensual × margen bruto × meses de permanencia. Se miran juntos: como referencia general, un LTV de al menos tres veces el CAC indica que cada cliente deja bastante más de lo que costó conseguirlo.",
  keywords: [
    "CAC y LTV",
    "cómo calcular el CAC",
    "cómo calcular el LTV",
    "costo de adquisición de clientes B2B",
    "relación LTV CAC",
  ],
  body: [
    {
      type: "p",
      text: "¿Cuánto podés gastar para conseguir un cliente? Muchas empresas de tecnología responden a ojo, y por eso frenan inversiones que eran rentables o sostienen otras que pierden plata. El CAC y el LTV contestan esa pregunta con dos cuentas simples.",
    },
    { type: "h2", text: "Qué es el CAC y cómo se calcula" },
    {
      type: "p",
      text: "El CAC es el costo de adquisición de clientes: cuánto te cuesta, en promedio, ganar un cliente nuevo.",
    },
    {
      type: "quote",
      text: "CAC = inversión total en marketing y ventas ÷ clientes nuevos del mismo período",
    },
    { type: "p", text: "La inversión total incluye más que la publicidad:" },
    {
      type: "ul",
      items: [
        "Sueldos y comisiones de marketing y ventas.",
        "Agencias y proveedores externos.",
        "Pauta en Google, LinkedIn u otros canales.",
        "Herramientas: CRM, bases de datos, automatización.",
        "Eventos, viajes y materiales comerciales.",
        "Las horas del fundador, si es quien vende.",
      ],
    },
    { type: "h2", text: "Qué es el LTV y cómo se calcula" },
    {
      type: "p",
      text: "El LTV (lifetime value) es el valor de vida del cliente: cuánto margen te deja desde que firma hasta que se va. Conviene calcularlo sobre el margen bruto y no sobre la facturación, porque entregar el servicio también cuesta.",
    },
    {
      type: "quote",
      text: "LTV = ingreso mensual por cliente × margen bruto × meses promedio de permanencia",
    },
    {
      type: "p",
      text: "Si tenés ingresos recurrentes, la permanencia promedio se puede estimar como 1 dividido por la tasa de cancelación mensual: con un 2% de cancelación por mes, son unos 50 meses. Si vendés proyectos, sumá el margen del primer proyecto y el de los que ese cliente suele contratar después.",
    },
    { type: "h2", text: "Ejemplo con números" },
    {
      type: "p",
      text: "Un ejemplo ficticio de una empresa de software con abono mensual, para ver la cuenta completa:",
    },
    {
      type: "ul",
      items: [
        "Inversión en marketing y ventas del trimestre: USD 24.000.",
        "Clientes nuevos en el trimestre: 6.",
        "CAC: 24.000 ÷ 6 = USD 4.000.",
        "Abono mensual promedio: USD 1.000, con un margen bruto del 60%.",
        "Permanencia promedio: 30 meses.",
        "LTV: 1.000 × 60% × 30 = USD 18.000.",
        "Relación LTV/CAC: 18.000 ÷ 4.000 = 4,5.",
      ],
    },
    { type: "h2", text: "Qué relación LTV/CAC es buena" },
    {
      type: "ul",
      items: [
        "Menos de 1: cada cliente nuevo te hace perder plata.",
        "Entre 1 y 3: ganás, pero queda poco para cubrir estructura e imprevistos.",
        "Alrededor de 3 o más: la referencia más usada en software como negocio saludable.",
        "Muy por encima de 5: puede ser una gran eficiencia o una señal de que podrías invertir más y crecer más rápido.",
      ],
    },
    {
      type: "p",
      text: "Son referencias generales, no reglas. Una empresa que recién arranca, con pocos clientes, tiene números inestables: un solo contrato grande puede cambiar toda la cuenta.",
    },
    { type: "h2", text: "El tercer número: el recupero del CAC" },
    {
      type: "p",
      text: "La relación LTV/CAC no dice cuándo vuelve la plata, y eso define tu flujo de caja. El recupero (payback) lo muestra en meses.",
    },
    {
      type: "quote",
      text: "Meses de recupero = CAC ÷ (ingreso mensual por cliente × margen bruto)",
    },
    {
      type: "p",
      text: "En el ejemplo: 4.000 ÷ 600 = casi 7 meses. Desde ahí, el cliente empieza a dejar ganancia. Cuanto más largo es el recupero, más capital necesitás para crecer.",
    },
    {
      type: "links",
      items: [
        { href: "/blog/metricas-marketing-b2b-roi", label: "Métricas de marketing B2B: cómo medir el ROI" },
        { href: "/blog/cuanto-cuesta-la-generacion-de-leads-b2b-roi", label: "Cuánto cuesta la generación de leads B2B" },
      ],
    },
    { type: "h2", text: "Cómo bajar el CAC" },
    {
      type: "ul",
      items: [
        "Enfocate en un cliente ideal claro: menos reuniones con empresas que nunca iban a comprar.",
        "Calificá antes de la primera reunión para cuidar las horas de tus vendedores.",
        "Mejorá la tasa de cierre: si cerrás el doble con la misma inversión, el CAC baja a la mitad.",
        "Medí el CAC por canal y mové presupuesto hacia los que mejor funcionan.",
        "Pedí referidos a tus clientes conformes.",
        "Invertí en SEO y contenido, que siguen trayendo consultas después de publicados.",
      ],
    },
    {
      type: "links",
      items: [{ href: "/blog/que-es-un-icp-perfil-de-cliente-ideal", label: "Qué es un ICP y cómo definir tu cliente ideal" }],
    },
    { type: "h2", text: "Cómo subir el LTV" },
    {
      type: "ul",
      items: [
        "Cuidá los primeros 90 días: una buena puesta en marcha evita cancelaciones tempranas.",
        "Ofrecé más valor a los clientes actuales: módulos, soporte, nuevos proyectos.",
        "Revisá precios, sobre todo si nunca los actualizaste.",
        "Pasá de proyectos sueltos a contratos recurrentes cuando tenga sentido.",
        "Identificá qué clientes se quedan más tiempo y buscá empresas parecidas.",
      ],
    },
    { type: "h2", text: "Errores comunes" },
    {
      type: "ul",
      items: [
        "Contar solo la pauta y dejar afuera sueldos y herramientas: el CAC parece más bajo de lo que es.",
        "Calcular el LTV sobre facturación en lugar de margen.",
        "Ignorar el ciclo de ventas: si tardás seis meses en cerrar, los clientes de hoy vienen de la inversión de hace seis meses.",
        "Mirar un solo mes: en B2B hay pocos cierres, y un trimestre o un semestre muestra mejor la realidad.",
        "Usar un único promedio cuando tenés segmentos muy distintos, como pymes y grandes empresas.",
      ],
    },
    {
      type: "links",
      items: [{ href: "/blog/ciclo-de-ventas-b2b", label: "Ciclo de ventas B2B: qué es, cuánto dura y cómo acortarlo" }],
    },
    {
      type: "p",
      text: "En ENBI generamos reuniones calificadas con decisores para empresas de tecnología en Latinoamérica y España. Conocer tu CAC y tu LTV antes de empezar ayuda a saber cuánto conviene invertir y a evaluar los resultados con números.",
    },
    {
      type: "links",
      title: "Seguí leyendo",
      items: [
        { href: "/blog/como-conseguir-clientes-saas-b2b", label: "Cómo conseguir clientes para un SaaS B2B" },
        { href: "/servicios/generacion-de-leads-b2b", label: "Servicio de generación de leads B2B" },
      ],
    },
  ],
  faqs: [
    {
      q: "¿Qué significan CAC y LTV?",
      a: "CAC es el costo de adquisición de clientes: lo que gastás en marketing y ventas para ganar un cliente nuevo. LTV es el valor de vida del cliente: el margen que te deja durante todo el tiempo que trabaja con vos.",
    },
    {
      q: "¿Cómo se calcula el CAC?",
      a: "Se divide la inversión total en marketing y ventas de un período, incluidos sueldos, agencias, pauta y herramientas, por la cantidad de clientes nuevos de ese período.",
    },
    {
      q: "¿Cómo se calcula el LTV?",
      a: "Se multiplica el ingreso mensual por cliente por el margen bruto y por los meses promedio de permanencia. Por ejemplo, USD 1.000 por mes con 60% de margen durante 30 meses da un LTV de USD 18.000.",
    },
    {
      q: "¿Cuál es una buena relación LTV/CAC?",
      a: "La referencia más usada en software es de 3 a 1 o más: el cliente deja al menos tres veces lo que costó conseguirlo. Por debajo de 1, cada cliente nuevo genera pérdida.",
    },
    {
      q: "¿Cómo calculo el LTV si vendo proyectos y no abonos?",
      a: "Sumá el margen promedio del primer proyecto y el de los proyectos o servicios de mantenimiento que ese tipo de cliente suele contratar después, según tu historial.",
    },
  ],
};
