import { useState } from 'react'
import { EvidenceHeader } from '@/components/evidence-header'
import { Button, Dialog, Select, TextField } from '@/lib/foundation'
import type { Route } from './+types/contract-lab'

export const meta: Route.MetaFunction = () => [{ title: 'Contract lab · mahirocoko/ui' }]

const OPTIONS = [
  { value: 'alpha', label: 'Alpha workspace' },
  { value: 'beta', label: 'Beta workspace', description: 'Includes descriptive option text.' },
  { value: 'archived', label: 'Archived workspace', disabled: true },
] as const

export default function ContractLabRoute() {
  const [selected, setSelected] = useState('alpha')

  return (
    <>
      <EvidenceHeader label="State evidence" />
      <main className="proof-page">
        <header className="proof-heading">
          <p className="eyebrow">Frozen contract states</p>
          <h1>The accepted state matrix for the selected foundation.</h1>
          <p>These examples remain behavioral fixtures, not the final visual direction.</p>
        </header>

        <section className="state-section">
          <div className="state-section-heading">
            <span>01</span>
            <h2>Actions</h2>
          </div>
          <div className="state-grid">
            <Button color="primary" variant="solid">
              Primary
            </Button>
            <Button color="neutral" variant="outlined">
              Secondary
            </Button>
            <Button color="neutral" variant="text">
              Quiet
            </Button>
            <Button color="danger" variant="solid">
              Danger
            </Button>
            <Button color="primary" variant="solid" pending pendingLabel="Saving…">
              Save
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        <section className="state-section">
          <div className="state-section-heading">
            <span>02</span>
            <h2>Fields</h2>
          </div>
          <div className="field-grid">
            <TextField
              label="Default field"
              description="Supporting information."
              placeholder="Type a value"
            />
            <TextField label="Read-only field" defaultValue="Stable value" readOnly />
            <TextField
              label="Invalid field"
              defaultValue="x"
              invalid
              errorMessage="Use a longer value."
            />
            <TextField label="Disabled field" defaultValue="Unavailable" disabled />
          </div>
        </section>

        <section className="state-section">
          <div className="state-section-heading">
            <span>03</span>
            <h2>Selection and overlays</h2>
          </div>
          <div className="field-grid">
            <Select
              label="Controlled workspace"
              description="Keyboard, typeahead, and form-value evidence."
              options={OPTIONS}
              value={selected}
              onValueChange={setSelected}
            />
            <Select label="Read-only workspace" options={OPTIONS} defaultValue="beta" readOnly />
            <Select
              label="Invalid workspace"
              options={OPTIONS}
              invalid
              errorMessage="Choose a workspace."
            />
          </div>
          <div className="state-grid overlay-trigger-row">
            <Dialog
              trigger={
                <Button color="neutral" variant="outlined">
                  Open dialog
                </Button>
              }
              title="Foundation dialog"
              description="Focus must remain contained and return to this trigger."
              body={<p>Escape and outside interaction follow the same owned dismiss policy.</p>}
              footer={({ close }) => (
                <Button color="primary" variant="solid" onClick={close}>
                  Done
                </Button>
              )}
            />
            <Dialog
              trigger={
                <Button color="neutral" variant="text">
                  Open locked dialog
                </Button>
              }
              title="Non-dismissible dialog"
              description="Escape and outside press are intentionally blocked."
              dismissible={false}
              footer={({ close }) => (
                <Button color="primary" variant="solid" onClick={close}>
                  Close explicitly
                </Button>
              )}
            />
          </div>
        </section>
      </main>
    </>
  )
}
