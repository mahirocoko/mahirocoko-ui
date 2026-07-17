import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { BUTTON_COLORS, BUTTON_VARIANTS, Button, Dialog, Select, TextField } from '../src'

const OPTIONS = [
  { value: 'alpha', label: 'Alpha' },
  { value: 'beta', label: 'Beta' },
  { value: 'gamma', label: 'Gamma', disabled: true },
] as const

describe('Button', () => {
  it('renders every supported color and emphasis cell through normalized data hooks', () => {
    for (const color of BUTTON_COLORS) {
      for (const variant of BUTTON_VARIANTS) {
        const { unmount } = render(
          <Button color={color} variant={variant}>
            {color} {variant}
          </Button>,
        )
        const button = screen.getByRole('button', { name: `${color} ${variant}` })
        expect(button).toHaveAttribute('data-color', color)
        expect(button).toHaveAttribute('data-variant', variant)
        expect(button).toHaveClass('mk-button')
        unmount()
      }
    }
  })

  it('uses native form semantics and blocks interaction while pending', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const ref = createRef<HTMLButtonElement>()

    render(
      <form id="settings">
        <Button
          ref={ref}
          type="submit"
          name="intent"
          value="save"
          form="settings"
          pending
          pendingLabel="Saving"
          color="primary"
          variant="solid"
          onClick={onClick}
        >
          Save
        </Button>
      </form>,
    )

    const button = screen.getByRole('button', { name: 'Saving' })
    expect(button).toBe(ref.current)
    expect(button).not.toBeDisabled()
    expect(button).toHaveAttribute('aria-disabled', 'true')
    expect(button).toHaveAttribute('type', 'submit')
    expect(button).toHaveAttribute('name', 'intent')
    expect(button).toHaveAttribute('value', 'save')
    expect(button).toHaveAttribute('form', 'settings')
    expect(button).toHaveAttribute('data-pending')
    expect(button).toHaveAttribute('data-color', 'primary')
    expect(button).toHaveAttribute('data-variant', 'solid')
    expect(screen.queryByText('Save')).not.toBeInTheDocument()

    button.focus()
    expect(button).toHaveFocus()

    await user.click(button)
    expect(button).toHaveFocus()
    expect(onClick).not.toHaveBeenCalled()
  })

  it('lets caller utilities replace the matching internal Button variant utilities', () => {
    render(
      <Button className="rounded-none px-8 text-lg sm:px-8 sm:text-lg" size="md" variant="solid">
        Override variant
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Override variant' })
    expect(button).toHaveClass('rounded-none', 'px-8', 'text-lg', 'sm:px-8', 'sm:text-lg')
    expect(button.className).not.toContain('px-[calc(')
    expect(button.className).not.toContain('text-[15px]')
    expect(button.className).not.toContain('sm:px-[var(')
    expect(button.className).not.toContain('sm:text-[14px]')
  })
})

describe('TextField', () => {
  it('associates support text and serializes its value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const ref = createRef<HTMLInputElement>()

    render(
      <form data-testid="form">
        <TextField
          ref={ref}
          label="Display name"
          description="Shown publicly"
          errorMessage="Choose another name"
          name="displayName"
          defaultValue="M"
          required
          invalid
          onValueChange={onValueChange}
        />
      </form>,
    )

    const input = screen.getByRole('textbox', { name: 'Display name' })
    expect(input).toBe(ref.current)
    expect(input).toHaveAccessibleDescription('Shown publicly Choose another name')
    expect(input).toHaveAttribute('aria-invalid', 'true')

    await user.type(input, 'ahiro')
    expect(onValueChange).toHaveBeenLastCalledWith('Mahiro')
    expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('displayName')).toBe(
      'Mahiro',
    )
  })

  it('supports a controlled value', async () => {
    const user = userEvent.setup()
    function ControlledField() {
      const [value, setValue] = useState('A')
      return <TextField label="Name" value={value} onValueChange={setValue} />
    }

    render(<ControlledField />)
    const input = screen.getByRole('textbox', { name: 'Name' })
    await user.type(input, 'B')
    expect(input).toHaveValue('AB')
  })
})

describe('Select', () => {
  it('selects with the keyboard, serializes, and returns focus', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const ref = createRef<HTMLButtonElement>()

    render(
      <form data-testid="form">
        <Select
          ref={ref}
          label="Workspace"
          description="Current workspace"
          options={OPTIONS}
          name="workspace"
          placeholder="Choose"
          onValueChange={onValueChange}
        />
      </form>,
    )

    const trigger = screen.getByRole('combobox', { name: 'Workspace' })
    expect(trigger).toBe(ref.current)
    act(() => trigger.focus())
    await user.keyboard('{Enter}')
    await screen.findByRole('option', { name: 'Alpha' })
    await user.keyboard('{ArrowDown}{Enter}')

    expect(onValueChange).toHaveBeenCalledWith('beta')
    expect(trigger).toHaveTextContent('Beta')
    expect(trigger).toHaveFocus()
    expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('workspace')).toBe(
      'beta',
    )
  })

  it('does not change a read-only selection', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <Select
        label="Workspace"
        options={OPTIONS}
        defaultValue="alpha"
        readOnly
        onValueChange={onValueChange}
      />,
    )

    const trigger = screen.getByRole('combobox', { name: 'Workspace' })
    act(() => trigger.focus())
    expect(trigger).toHaveAttribute('data-readonly')
    expect(trigger).toHaveAttribute('aria-readonly', 'true')
    await user.keyboard('{ArrowDown}{Enter}')

    expect(onValueChange).not.toHaveBeenCalled()
    expect(trigger).toHaveTextContent('Alpha')
  })
})

describe('Dialog', () => {
  it('mounts a default-open portal inside the nearest scoped theme root', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <section data-mahiro-theme="default-open-scope">
        <Dialog defaultOpen trigger="Default-open trigger" title="Default-open dialog" />
      </section>,
    )

    const themeRoot = container.querySelector('[data-mahiro-theme]')
    const dialog = await screen.findByRole('dialog', { name: 'Default-open dialog' })

    expect(themeRoot).toContainElement(dialog)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('mounts a controlled-open portal inside the nearest scoped theme root', async () => {
    const view = render(
      <section data-mahiro-theme="controlled-open-scope">
        <Dialog open trigger="Controlled-open trigger" title="Controlled-open dialog" />
      </section>,
    )

    const themeRoot = view.container.querySelector('[data-mahiro-theme]')
    const dialog = await screen.findByRole('dialog', { name: 'Controlled-open dialog' })

    expect(themeRoot).toContainElement(dialog)
    view.rerender(
      <section data-mahiro-theme="controlled-open-scope">
        <Dialog open={false} trigger="Controlled-open trigger" title="Controlled-open dialog" />
      </section>,
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('keeps portal content inside the nearest scoped theme root', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <section data-mahiro-theme="scoped-test">
        <Dialog trigger="Open scoped dialog" title="Scoped dialog" />
      </section>,
    )

    await user.click(screen.getByRole('button', { name: 'Open scoped dialog' }))
    const themeRoot = container.querySelector('[data-mahiro-theme]')
    const dialog = await screen.findByRole('dialog', { name: 'Scoped dialog' })

    expect(themeRoot).toContainElement(dialog)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('composes an owned Button trigger without nesting buttons', () => {
    render(
      <Dialog
        trigger={
          <Button color="danger" variant="solid">
            Delete workspace
          </Button>
        }
        title="Delete"
      />,
    )

    const trigger = screen.getByRole('button', { name: 'Delete workspace' })
    expect(trigger.querySelector('button')).toBeNull()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  it('contains focus, closes on Escape, and returns focus to its trigger', async () => {
    const user = userEvent.setup()

    render(
      <Dialog
        trigger="Open settings"
        title="Settings"
        description="Workspace preferences"
        body={<input aria-label="Inside dialog" />}
        footer={<button type="button">Last action</button>}
      />,
    )

    const trigger = screen.getByRole('button', { name: 'Open settings' })
    await user.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: 'Settings' })
    expect(dialog).toHaveAttribute('data-open')
    await waitFor(() => expect(screen.getByLabelText('Inside dialog')).toHaveFocus())

    await user.tab()
    expect(screen.getByRole('button', { name: 'Last action' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus()
    await user.tab()
    await waitFor(() => expect(screen.getByLabelText('Inside dialog')).toHaveFocus())

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(trigger).toHaveFocus()
  })

  it('applies the same non-dismissible policy to outside press and Escape', async () => {
    const user = userEvent.setup()

    render(
      <Dialog
        trigger="Open locked dialog"
        title="Locked"
        dismissible={false}
        footer={({ close }) => (
          <button type="button" onClick={close}>
            Done
          </button>
        )}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open locked dialog' }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('dialog', { name: 'Locked' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Done' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })
})
