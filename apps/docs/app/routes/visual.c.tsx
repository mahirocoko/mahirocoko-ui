import { VisualCandidatePage } from '@/components/visual-candidate-page'
import { VISUAL_CANDIDATES } from '@/lib/visual-themes'
import type { Route } from './+types/visual.c'

export const meta: Route.MetaFunction = () => [{ title: 'Candidate C · mahirocoko/ui' }]

export default function VisualCandidateCRoute() {
  return <VisualCandidatePage candidate={VISUAL_CANDIDATES.c} />
}
