import type { Post } from "../posts";
import { accountBasedMarketing } from "./abm";
import { agenciaLeadsSoftwareLatam } from "./agencia-leads-software-latam";
import { agenciaMarketingEmpresasSoftware } from "./agencia-marketing-empresas-software";
import { agenciaVsSdr } from "./agencia-vs-sdr";
import { calentamientoEmails } from "./calentamiento-emails";
import { calificarLeadsB2b } from "./calificar-leads-b2b";
import { clientesConsultoraIt } from "./clientes-consultora-it";
import { clientesSaasB2b } from "./clientes-saas-b2b";
import { coldEmailB2b } from "./cold-email-b2b";
import { comoHacerProspeccion } from "./como-hacer-prospeccion";
import { convertirUsuariosClientesSaas } from "./convertir-usuarios-clientes-saas";
import { costoRoiGeneracionLeads } from "./costo-roi-generacion-leads";
import { casoSoftwareFactoryColombia } from "./caso-software-factory-colombia";
import { casoInzaiq } from "./caso-inzaiq";
import { decisoresVentasB2b } from "./decisores-ventas-b2b";
import { playbookDeVentasB2b } from "./playbook-de-ventas-b2b";
import { pipelineDeVentasB2b } from "./pipeline-de-ventas-b2b";
import { cacLtvB2b } from "./cac-ltv-b2b";
import { leadScoringB2b } from "./lead-scoring-b2b";
import { cicloDeVentasB2b } from "./ciclo-de-ventas-b2b";
import { embudoDeVentasB2b } from "./embudo-de-ventas-b2b";
import { propuestaDeValorB2b } from "./propuesta-de-valor-b2b";
import { objecionesVentasB2b } from "./objeciones-ventas-b2b";
import { estrategiaContenidosB2b } from "./estrategia-contenidos-b2b";
import { iaMarketingInbound } from "./ia-marketing-inbound";
import { generacionDeLeadsB2b } from "./generacion-de-leads-b2b";
import { inboundVsOutbound } from "./inbound-vs-outbound";
import { linkedinVentasB2b } from "./linkedin-ventas-b2b";
import { marketingEmpresasTecnologia } from "./marketing-empresas-tecnologia";
import { marketingSoftwareFactories } from "./marketing-software-factories";
import { metricasMarketingB2b } from "./metricas-marketing-b2b";
import { nearshoreEstadosUnidosEspana } from "./nearshore-estados-unidos-espana";
import { prescriptoresSaas } from "./prescriptores-saas";
import { prospeccionB2bConIa } from "./prospeccion-b2b-con-ia";
import { queEsMarketingB2b } from "./que-es-marketing-b2b";
import { queEsSoftwareB2b } from "./que-es-software-b2b";
import { queEsUnCrm } from "./que-es-un-crm";
import { queEsUnSdr } from "./que-es-un-sdr";
import { seoEmpresasSoftware } from "./seo-empresas-software";
import { seoSoftwareFactories } from "./seo-software-factories";
import { venderSoftwareEmpresas } from "./vender-software-empresas";
import { venderSoftwareErp } from "./vender-software-erp";
import { venderPorLinkedin } from "./vender-por-linkedin";
import { venderSoftwarePymes } from "./vender-software-pymes";

/** Articles kept one per file (the original three live in posts.ts). */
export const newPosts: Post[] = [
  // Marketing para empresas de tecnología (topic cluster: pillar + supporting guides)
  propuestaDeValorB2b,
  inboundVsOutbound,
  iaMarketingInbound,
  seoSoftwareFactories,
  queEsMarketingB2b,
  agenciaMarketingEmpresasSoftware,
  marketingEmpresasTecnologia,
  marketingSoftwareFactories,
  estrategiaContenidosB2b,
  seoEmpresasSoftware,
  accountBasedMarketing,
  metricasMarketingB2b,
  // Generación de leads, prospección y ventas
  casoInzaiq,
  decisoresVentasB2b,
  playbookDeVentasB2b,
  pipelineDeVentasB2b,
  cacLtvB2b,
  leadScoringB2b,
  casoSoftwareFactoryColombia,
  cicloDeVentasB2b,
  objecionesVentasB2b,
  embudoDeVentasB2b,
  queEsUnSdr,
  queEsSoftwareB2b,
  venderPorLinkedin,
  venderSoftwarePymes,
  costoRoiGeneracionLeads,
  venderSoftwareErp,
  prescriptoresSaas,
  convertirUsuariosClientesSaas,
  calentamientoEmails,
  comoHacerProspeccion,
  queEsUnCrm,
  prospeccionB2bConIa,
  venderSoftwareEmpresas,
  agenciaLeadsSoftwareLatam,
  calificarLeadsB2b,
  nearshoreEstadosUnidosEspana,
  generacionDeLeadsB2b,
  coldEmailB2b,
  linkedinVentasB2b,
  clientesSaasB2b,
  clientesConsultoraIt,
  agenciaVsSdr,
];
