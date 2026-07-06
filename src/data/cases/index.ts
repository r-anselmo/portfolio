export type {
  CaseData,
  CaseSection,
  CaseProcessPhase,
  CaseResultMetric,
  LocalizedCaseData,
} from "./types";
export { localizeCase } from "./localize";

import georgiapro from "./georgiapro";
import plataformaDeLicitacoes from "./cliente-licitacoes";
import aionSolution from "./aion-solution";
import eadtech from "./eadtech";

import type { LocalizedCaseData } from "./types";

export const cases: LocalizedCaseData[] = [
  georgiapro,
  plataformaDeLicitacoes,
  aionSolution,
  eadtech,
];
