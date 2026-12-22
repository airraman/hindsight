/* Nike workspace — assembles the three intelligence layers, relationships and synthesis. */
import { competitorGrowth, brandMixQ2, channelsQ2, fullStrideTargets, geographyQ2, outlookFY27, q2Headline, quarterlyRevenue, sourcingFY26, statedPosture } from './datasets'
import { findings } from './findings'
import { executiveBrief, interpretations, moduleSummaries, worthSharing } from './interpretations'
import { competitors, profile } from './profile'
import { relationships } from './relationships'
import {
  macroInterpretations,
  noResponseNeeded,
  opportunities,
  signals,
  signalsConsidered,
  swot,
  swotTakeaways,
  swotTensions,
  synthesisSummaries,
} from './synthesis'
import { sources } from './sources'

export const nikeWorkspace = {
  profile,
  competitors,
  sources,
  findings,
  interpretations: [...interpretations, ...macroInterpretations],
  moduleSummaries: { ...moduleSummaries, ...synthesisSummaries },
  relationships,
  signals,
  signalsConsidered,
  swot,
  swotTensions,
  swotTakeaways,
  opportunities,
  noResponseNeeded,
  worthSharing,
  executiveBrief,
  datasets: { quarterlyRevenue, q2Headline, geographyQ2, brandMixQ2, channelsQ2, outlookFY27, fullStrideTargets, competitorGrowth, statedPosture, sourcingFY26 },
}
