import mydoseDoseScale from "./mydose-dose-scale";
import mydoseDoseHabits from "./mydose-dose-habits";
import mercadoFarma from "./mercado-farma";
import vitamineSe from "./vitamine-se";
import pieracciani from "./pieracciani";
import pierX from "./pier-x";
import radarDaInovacao from "./radar-da-inovacao";
import moodbe from "./moodbe";
import sara from "./sara";
import georgiapro from "./georgiapro";
import aionSolution from "./aion-solution";
import eadtech from "./eadtech";
import portalDeLicitacoes from "./portal-de-licitacoes";
import type { CaseStory } from "./types";

export type {
  CaseStory,
  StoryChange,
  StoryContent,
  StoryFigure,
} from "./types";

/** Na ordem da home. Têm prioridade sobre os cases antigos de ../index.ts. */
export const stories: CaseStory[] = [
  mydoseDoseScale,
  mydoseDoseHabits,
  mercadoFarma,
  vitamineSe,
  pieracciani,
  pierX,
  radarDaInovacao,
  moodbe,
  sara,
  georgiapro,
  aionSolution,
  eadtech,
  portalDeLicitacoes,
];

export function findStory(slug: string): CaseStory | undefined {
  return stories.find((story) => story.slug === slug);
}
