import type { ReactNode } from 'react'
import { Button, Collapsible, Dialog, Select, Tabs, TextField } from '@/lib/foundation'
import { useAppI18n } from '@/lib/i18n'

type ComponentExampleId =
  | 'button-variants'
  | 'button-states'
  | 'text-field-states'
  | 'select-options'
  | 'select-states'
  | 'dialog-basic'
  | 'dialog-policy'
  | 'tabs-states'
  | 'collapsible-states'

interface IComponentExampleDefinition {
  title: string
  code: string
  preview: ReactNode
}

const EXAMPLE_TITLES: Record<ComponentExampleId, { th: string; en: string }> = {
  'button-variants': { th: 'Button variants', en: 'Button variants' },
  'button-states': { th: 'ขนาดและ state ของ Button', en: 'Button sizes and states' },
  'text-field-states': { th: 'state ของ Text Field', en: 'Text Field states' },
  'select-options': { th: 'ตัวเลือกของ Select', en: 'Select options' },
  'select-states': { th: 'state ของ Select', en: 'Select states' },
  'dialog-basic': { th: 'Dialog พื้นฐาน', en: 'Basic Dialog' },
  'dialog-policy': { th: 'นโยบายการปิดแบบกำหนดเอง', en: 'Explicit dismissal policy' },
  'tabs-states': {
    th: 'selection และ disabled state ของ Tabs',
    en: 'Tabs selection and disabled state',
  },
  'collapsible-states': { th: 'การเปิดปิด Collapsible', en: 'Collapsible disclosure' },
}

const SELECT_OPTIONS = [
  {
    value: 'react-router',
    label: 'React Router',
    description: 'Framework mode with SSR, actions, and hydration.',
  },
  {
    value: 'vite',
    label: 'Vite',
    description: 'Client application with explicit package boundaries.',
  },
  {
    value: 'tanstack-start',
    label: 'TanStack Start',
    description: 'Not supported by a mahirocoko/ui integration yet.',
    disabled: true,
  },
] as const

const EXAMPLES: Record<ComponentExampleId, IComponentExampleDefinition> = {
  'button-variants': {
    title: 'Button variants',
    code: `<Button variant="outlined">Secondary</Button>
<Button color="primary" variant="solid">Continue</Button>
<Button color="primary" variant="filled">Preview</Button>
<Button variant="text">Learn more</Button>`,
    preview: (
      <div className="component-example-row">
        <Button variant="outlined">Secondary</Button>
        <Button color="primary" variant="solid">
          Continue
        </Button>
        <Button color="primary" variant="filled">
          Preview
        </Button>
        <Button variant="text">Learn more</Button>
      </div>
    ),
  },
  'button-states': {
    title: 'Button sizes and states',
    code: `<Button size="sm">Small</Button>
<Button size="lg" color="danger" variant="outlined">Remove</Button>
<Button pending pendingLabel="Saving changes">Save changes</Button>
<Button disabled>Unavailable</Button>`,
    preview: (
      <div className="component-example-row">
        <Button size="sm">Small</Button>
        <Button size="lg" color="danger" variant="outlined">
          Remove
        </Button>
        <Button pending pendingLabel="Saving changes">
          Save changes
        </Button>
        <Button disabled>Unavailable</Button>
      </div>
    ),
  },
  'text-field-states': {
    title: 'Text Field states',
    code: `<TextField
  label="Display name"
  description="Shown in project navigation."
  defaultValue="Mahiro Studio"
/>
<TextField
  label="Workspace handle"
  defaultValue="x"
  invalid
  errorMessage="Use at least three characters."
/>`,
    preview: (
      <div className="component-example-grid">
        <TextField
          label="Display name"
          description="Shown in project navigation."
          defaultValue="Mahiro Studio"
        />
        <TextField
          label="Workspace handle"
          defaultValue="x"
          invalid
          errorMessage="Use at least three characters."
        />
        <TextField label="Stable identifier" defaultValue="mahiro-studio" readOnly />
        <TextField label="Unavailable value" defaultValue="Archived" disabled />
      </div>
    ),
  },
  'select-options': {
    title: 'Select options',
    code: `<Select
  label="Framework"
  description="Choose the application runtime."
  options={FRAMEWORK_OPTIONS}
  defaultValue="react-router"
/>`,
    preview: (
      <div className="component-example-control">
        <Select
          label="Framework"
          description="Choose the application runtime."
          options={SELECT_OPTIONS}
          defaultValue="react-router"
        />
      </div>
    ),
  },
  'select-states': {
    title: 'Select states',
    code: `<Select label="Read-only framework" options={options} defaultValue="vite" readOnly />
<Select
  label="Required framework"
  options={options}
  invalid
  errorMessage="Choose an available framework."
/>`,
    preview: (
      <div className="component-example-grid">
        <Select label="Read-only framework" options={SELECT_OPTIONS} defaultValue="vite" readOnly />
        <Select
          label="Required framework"
          options={SELECT_OPTIONS}
          invalid
          errorMessage="Choose an available framework."
        />
        <Select
          label="Unavailable framework"
          options={SELECT_OPTIONS}
          defaultValue="react-router"
          disabled
        />
      </div>
    ),
  },
  'dialog-basic': {
    title: 'Basic Dialog',
    code: `<Dialog
  trigger={<Button>Open dialog</Button>}
  title="Review component contract"
  description="Confirm the current public surface."
  body={<p>The package keeps primitive details private.</p>}
  footer={({ close }) => <Button onClick={close}>Done</Button>}
/>`,
    preview: (
      <Dialog
        trigger={<Button>Open dialog</Button>}
        title="Review component contract"
        description="Confirm the current public surface."
        body={<p>The package keeps primitive details private.</p>}
        footer={({ close }) => (
          <Button color="primary" variant="solid" onClick={close}>
            Done
          </Button>
        )}
      />
    ),
  },
  'dialog-policy': {
    title: 'Explicit dismissal policy',
    code: `<Dialog
  trigger={<Button variant="outlined">Open locked dialog</Button>}
  title="Finish this decision"
  description="Escape and outside press are intentionally blocked."
  dismissible={false}
  footer={({ close }) => <Button onClick={close}>Close explicitly</Button>}
/>`,
    preview: (
      <Dialog
        trigger={<Button variant="outlined">Open locked dialog</Button>}
        title="Finish this decision"
        description="Escape and outside press are intentionally blocked."
        body={<p>Use this policy only when abandoning the flow would be unsafe or ambiguous.</p>}
        dismissible={false}
        footer={({ close }) => (
          <Button color="primary" variant="solid" onClick={close}>
            Close explicitly
          </Button>
        )}
      />
    ),
  },
  'tabs-states': {
    title: 'Tabs selection and disabled state',
    code: `<Tabs
  label="Settings section"
  defaultValue="profile"
  items={[
    { value: 'profile', label: 'Profile', content: <ProfileSettings /> },
    { value: 'notifications', label: 'Notifications', content: <NotificationSettings /> },
    { value: 'billing', label: 'Billing', content: <BillingSettings />, disabled: true },
  ]}
/>`,
    preview: (
      <div className="component-example-control component-example-tabs-demo">
        <Tabs
          label="Settings section"
          items={[
            {
              value: 'profile',
              label: 'Profile',
              content: <p>Profile preferences stay in this panel.</p>,
            },
            {
              value: 'notifications',
              label: 'Notifications',
              content: <p>Notification controls are independently selectable.</p>,
            },
            {
              value: 'billing',
              label: 'Billing',
              content: <p>Billing is unavailable.</p>,
              disabled: true,
            },
          ]}
        />
      </div>
    ),
  },
  'collapsible-states': {
    title: 'Collapsible disclosure',
    code: `<Collapsible
  trigger="Advanced options"
  defaultOpen
  discoverable
>
  <p>Optional settings remain available to browser find-in-page.</p>
</Collapsible>`,
    preview: (
      <div className="component-example-control">
        <Collapsible trigger="Advanced options" defaultOpen discoverable>
          <p>Optional settings remain available to browser find-in-page.</p>
        </Collapsible>
      </div>
    ),
  },
}

const ComponentExample = ({ example }: { example: ComponentExampleId }) => {
  const { locale, isThai } = useAppI18n()
  const definition = EXAMPLES[example]
  const title = EXAMPLE_TITLES[example][locale]

  return (
    <section className="component-example" aria-label={title}>
      <span className="component-example-title">{title}</span>
      <Tabs
        className="component-example-tabs"
        label={isThai ? `มุมมอง ${title}` : `${title} view`}
        items={[
          {
            value: 'preview',
            label: isThai ? 'ตัวอย่าง' : 'Preview',
            content: (
              <div className="component-example-panel" data-view="preview">
                {definition.preview}
              </div>
            ),
          },
          {
            value: 'code',
            label: isThai ? 'โค้ด' : 'Code',
            content: (
              <div className="component-example-panel" data-view="code">
                <pre>
                  <code>{definition.code}</code>
                </pre>
              </div>
            ),
          },
        ]}
      />
    </section>
  )
}

export type { ComponentExampleId }
export { ComponentExample }
