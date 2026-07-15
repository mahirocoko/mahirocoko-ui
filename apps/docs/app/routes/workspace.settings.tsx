import { DestructiveConfirmation } from '@mahirocoko/recipe-workspace-settings'
import { useEffect, useRef } from 'react'
import { data, Form, useNavigation } from 'react-router'
import { EvidenceHeader } from '@/components/evidence-header'
import { Button, Select, TextField } from '@/lib/foundation'
import type { Route } from './+types/workspace.settings'

const LANGUAGE_OPTIONS = [
  { value: 'th', label: 'ไทย', description: 'Default for new workspace content.' },
  { value: 'en', label: 'English', description: 'Use English for new workspace content.' },
] as const

interface WorkspaceValues {
  workspaceName: string
  language: string
}

interface ActionResult {
  ok: boolean
  deleted?: boolean
  message?: string
  values?: WorkspaceValues
  errors?: Partial<Record<keyof WorkspaceValues, string>>
}

export function loader() {
  return {
    workspace: {
      workspaceName: 'Mahiro Studio',
      language: 'th',
    } satisfies WorkspaceValues,
  }
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData()
  const intent = String(formData.get('_intent') ?? 'save')

  await new Promise((resolve) => setTimeout(resolve, 220))

  if (intent === 'delete') {
    return data<ActionResult>({
      ok: true,
      deleted: true,
      message: 'Workspace deletion was accepted by the fixture action.',
    })
  }

  const values: WorkspaceValues = {
    workspaceName: String(formData.get('workspaceName') ?? '').trim(),
    language: String(formData.get('language') ?? ''),
  }
  const errors: ActionResult['errors'] = {}

  if (values.workspaceName.length < 3) {
    errors.workspaceName = 'Use at least three characters.'
  }
  if (!LANGUAGE_OPTIONS.some((option) => option.value === values.language)) {
    errors.language = 'Choose one of the available languages.'
  }

  if (Object.keys(errors).length > 0) {
    return data<ActionResult>({ ok: false, values, errors }, { status: 400 })
  }

  return data<ActionResult>({
    ok: true,
    values,
    message: 'Workspace settings passed the route action.',
  })
}

export default function WorkspaceSettingsRoute({ loaderData, actionData }: Route.ComponentProps) {
  const navigation = useNavigation()
  const workspaceNameRef = useRef<HTMLInputElement>(null)
  const isSaving = navigation.state !== 'idle' && navigation.formData?.get('_intent') === 'save'
  const isDeleting = navigation.state !== 'idle' && navigation.formData?.get('_intent') === 'delete'
  const values = actionData?.values ?? loaderData.workspace

  useEffect(() => {
    if (actionData?.errors?.workspaceName) workspaceNameRef.current?.focus()
  }, [actionData])

  return (
    <>
      <EvidenceHeader label="Real surface" />
      <main className="proof-page">
        <header className="proof-heading">
          <p className="eyebrow">Workspace Settings · real React Router action</p>
          <h1>Settings that remain useful before and after hydration.</h1>
          <p>
            This route exercises native form serialization, pending navigation, action-returned
            errors, Select form values, and a destructive Dialog recipe.
          </p>
        </header>

        <section className="settings-layout" aria-labelledby="workspace-section-title">
          <div className="settings-context">
            <p className="eyebrow">General</p>
            <h2 id="workspace-section-title">Workspace identity</h2>
            <p>Values submit through a framework form rather than client-only state.</p>
          </div>

          <Form className="settings-panel" method="post" aria-label="Workspace settings">
            <input type="hidden" name="_intent" value="save" />
            <TextField
              ref={workspaceNameRef}
              name="workspaceName"
              label="Workspace name"
              description="Shown in project navigation and exports."
              defaultValue={values.workspaceName}
              invalid={Boolean(actionData?.errors?.workspaceName)}
              errorMessage={actionData?.errors?.workspaceName}
              required
            />
            <Select
              name="language"
              label="Default language"
              description="Used for newly created workspace content."
              options={LANGUAGE_OPTIONS}
              defaultValue={values.language}
              invalid={Boolean(actionData?.errors?.language)}
              errorMessage={actionData?.errors?.language}
              required
            />

            {actionData?.message && !actionData.deleted ? (
              <p className="action-status" role="status">
                {actionData.message}
              </p>
            ) : null}

            <div className="settings-actions">
              <Button
                type="submit"
                color="primary"
                variant="solid"
                pending={isSaving}
                pendingLabel="Saving…"
              >
                Save changes
              </Button>
            </div>
          </Form>
        </section>

        <section className="settings-layout danger-section" aria-labelledby="danger-section-title">
          <div className="settings-context">
            <p className="eyebrow">Danger zone</p>
            <h2 id="danger-section-title">Delete workspace</h2>
            <p>The confirmation is source-owned composition built on the shared Dialog contract.</p>
          </div>
          <div className="settings-panel">
            <Form id="delete-workspace-form" method="post" hidden>
              <input type="hidden" name="_intent" value="delete" />
            </Form>
            <DestructiveConfirmation
              triggerLabel="Delete workspace"
              title="Delete this workspace?"
              description="This fixture demonstrates destructive confirmation and focus return."
              body={
                <p>
                  Projects, settings, and local history associated with this workspace will be
                  removed.
                </p>
              }
              confirmLabel="Delete workspace"
              confirmForm="delete-workspace-form"
              pending={isDeleting}
              pendingLabel="Deleting…"
            />
            {actionData?.deleted ? (
              <p className="action-status" role="status">
                {actionData.message}
              </p>
            ) : null}
          </div>
        </section>
      </main>
    </>
  )
}
