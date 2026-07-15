import { VisualCandidatePage } from '@/components/visual-candidate-page'
import { VISUAL_CANDIDATES } from '@/lib/visual-themes'
import type { Route } from './+types/visual.a'

export const meta: Route.MetaFunction = () => [{ title: 'Candidate A · mahirocoko/ui' }]

export default function VisualCandidateARoute() {
  return <VisualCandidatePage candidate={VISUAL_CANDIDATES.a} />
}
