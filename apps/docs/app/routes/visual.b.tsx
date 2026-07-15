import { VisualCandidatePage } from '@/components/visual-candidate-page'
import { VISUAL_CANDIDATES } from '@/lib/visual-themes'
import type { Route } from './+types/visual.b'

export const meta: Route.MetaFunction = () => [{ title: 'Candidate B · mahirocoko/ui' }]

export default function VisualCandidateBRoute() {
  return <VisualCandidatePage candidate={VISUAL_CANDIDATES.b} />
}
