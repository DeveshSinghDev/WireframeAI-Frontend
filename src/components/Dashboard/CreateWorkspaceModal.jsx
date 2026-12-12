import { useEffect, useState } from "react"
import { X } from "lucide-react"

const CreateWorkspaceModal = ({ isOpen, onClose, onCreate, submitting, error, onClearError }) => {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [touched, setTouched] = useState(false)

  const handleCreate = async () => {
    setTouched(true)
    if (!name.trim() || submitting) return
    const created = await onCreate({ name: name.trim(), description: description.trim() || undefined })
    if (created) {
      setName("")
      setDescription("")
      setTouched(false)
    }
  }

  useEffect(() => {
    if (!name && !description) return
    onClearError?.()
  }, [name, description, onClearError])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="overlay" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-title"
        className="panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel__head">
          <h2 className="panel__title" id="create-title">New Workspace</h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close"
            onClick={onClose}
            disabled={submitting}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {error && <p className="panel__error" role="alert">{error}</p>}

        <form onSubmit={(e) => e.preventDefault()} noValidate>
          <div className="field">
            <label className="field__label" htmlFor="workspace-name">Name</label>
            <input
              id="workspace-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="My Awesome Project"
              className="input"
              autoFocus
              aria-required="true"
              aria-invalid={touched && !name.trim() ? "true" : undefined}
              aria-describedby="workspace-name-help"
            />
            <p className="field__help" id="workspace-name-help">
              {touched && !name.trim() ? "Give the workspace a name." : ""}
            </p>
          </div>

          <div className="field">
            <label className="field__label" htmlFor="workspace-description">Description (optional)</label>
            <textarea
              id="workspace-description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this workspace about?"
              rows={3}
              className="input"
            />
          </div>

          <div className="panel__actions">
            <button type="button" onClick={onClose} className="btn btn--quiet" disabled={submitting}>Cancel</button>
            <button type="submit" onClick={handleCreate} className="btn btn--primary" disabled={submitting} aria-busy={submitting}>
              {submitting && <span className="btn__spinner" aria-hidden="true" />}
              {submitting ? "Creating…" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateWorkspaceModal
