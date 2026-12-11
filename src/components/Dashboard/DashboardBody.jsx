import { useState, useMemo, useEffect, useCallback } from "react"
import { Plus, Sparkles } from "lucide-react"
import WorkspaceCard from "./WorkspaceCard"
import CreateWorkspaceModal from "./CreateWorkspaceModal"
import useAuth from "../../context/Hooks/AuthHook"
import userService from "../../services/backend/user.service"
import { AxiosError } from "axios"
import { useToast } from "../Toast"
import { useNavigate } from "react-router-dom"


const subtitles = [
  "What are we building today?",
  "Your workspaces are ready to go",
  "Pick up where you left off",
  "Time to turn ideas into reality",
]

const DashboardBody = () => {
  const { user } = useAuth()
  const [workspaces, setWorkspaces] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [fetchError, setFetchError] = useState("")
  const [fetching, setFetching] = useState(true)
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState("")
  const { showToast } = useToast()
  const subtitle = useMemo(() => subtitles[Math.floor(Math.random() * subtitles.length)], [])
  const Navigate = useNavigate()

  const clearCreateError = useCallback(() => setCreateError(""), [])

  const handleDelete = async (id) => {
    try {
      const data = await userService.deleteWorkspace(id)
      showToast(data.message, "success", "top-right")
      setWorkspaces((prev) => prev.filter((w) => w.id !== id))
      setDeleteTarget(null)
    } catch (error) {
      if (error instanceof AxiosError) {
        const data = error.response.data
        showToast(data.message, "error", "top-right")
      }
      else {
        console.error(error);
      }
    }
    finally {
      setDeleteTarget(null)
    }
  }

  const handleCreate = async ({ name, description }) => {
    setCreating(true)
    setCreateError("")
    try {
      const result = await userService.createWorkspace({ name, description })
      const payload = result?.data ?? result
      const created = Array.isArray(payload) ? payload[0] : payload
      const workspace = created?.id ? created : { id: Date.now(), name, description }
      setWorkspaces((prev) => [workspace, ...prev])
      setShowModal(false)
      return true
    } catch (error) {
      const message = error instanceof AxiosError
        ? error.response?.data?.message
        : null
      setCreateError(message || "Workspace could not be created. Try again.")
      return false
    } finally {
      setCreating(false)
    }
  }

  const handleOpen = (id) => {
    Navigate(`/w/${id}`)
  }

  const runFetch = useCallback(async () => {
    setFetching(true)
    setFetchError("")
    try {
      const data = await userService.fetchWorkspaces()
      setWorkspaces(data.data)
    } catch (error) {
      if (error instanceof AxiosError) {
        showToast(error.response?.data?.message, "error", "top-right");
      }
      setFetchError("Workspaces could not be loaded. Check the connection and try again.")
    } finally {
      setFetching(false)
    }
  }, [showToast])

  useEffect(() => {
    runFetch()
  }, [user, runFetch])

  useEffect(() => {
    if (!deleteTarget) return
    const onKey = (e) => {
      if (e.key === "Escape") setDeleteTarget(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [deleteTarget])

  return (
    <main className="dash-main">
      <div className="dash-main__inner">
        <header className="dash-head">
          <div className="dash-head__text">
            <h1 className="dash-greeting">Good to see you, {user.name}</h1>
            <p className="dash-subtitle">{subtitle}</p>
          </div>
          <Sparkles className="dash-head__mark" size={20} aria-hidden="true" />
        </header>

        <section className="ws-section" aria-labelledby="workspaces-title">
          <div className="ws-section__head">
            <h2 className="ws-title" id="workspaces-title">Workspaces</h2>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="btn btn--primary btn--compact"
              aria-label="New workspace"
            >
              <Plus size={16} aria-hidden="true" />
              New
            </button>
          </div>

          {fetchError && (
            <div className="dash-error" role="status">
              <span>{fetchError}</span>
              <button type="button" className="btn btn--quiet" onClick={runFetch}>Try again</button>
            </div>
          )}

          {fetching ? (
            <div className="skeleton-list" role="status" aria-label="Loading workspaces…">
              {[1, 2, 3].map((row) => (
                <div className="skeleton-row" key={row}>
                  <span className="skeleton-cap" />
                  <span>
                    <span className="skeleton-line" />
                    <span className="skeleton-line" />
                  </span>
                </div>
              ))}
            </div>
          ) : workspaces.length > 0 ? (
            <div className="ws-list">
              {workspaces.map((workspace) => (
                <WorkspaceCard
                  key={workspace.id}
                  workspace={workspace}
                  onDelete={setDeleteTarget}
                  onOpen={handleOpen}
                />
              ))}
            </div>
          ) : fetchError ? null : (
            <div className="empty-state">
              <span className="empty-state__cap" aria-hidden="true">
                <Plus size={20} />
              </span>
              <h3 className="empty-state__title">No workspaces yet</h3>
              <p className="empty-state__line">Create your first workspace to get started</p>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="btn btn--primary"
              >
                <Plus size={18} aria-hidden="true" />
                Create Workspace
              </button>
            </div>
          )}
        </section>
      </div>

      <CreateWorkspaceModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onCreate={handleCreate}
        submitting={creating}
        error={createError}
        onClearError={clearCreateError}
      />

      {deleteTarget && (
        <div
          className="overlay"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="panel panel--confirm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel__head">
              <h3 className="panel__title" id="delete-title">Delete workspace?</h3>
            </div>
            <p className="panel__line">
              This will permanently delete this workspace and all its contents.
            </p>
            <div className="panel__actions">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="btn btn--quiet"
                autoFocus
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteTarget)}
                className="btn btn--danger"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default DashboardBody
