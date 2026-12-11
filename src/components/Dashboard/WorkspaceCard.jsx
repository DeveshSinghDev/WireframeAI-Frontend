import { Trash2, FolderOpen } from "lucide-react"
import { motion } from "motion/react"
import wirePoster from "../../assets/wire-poster.jpg"

const WorkspaceCard = ({ workspace, onDelete, onOpen }) => {
  return (
    <motion.div
      onClick={() => onOpen(workspace.id)}
      className="ws-row"
      style={{ "--ws-art": `url(${wirePoster})` }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <span className="ws-row__cap" aria-hidden="true">
        <FolderOpen size={18} />
      </span>
      <div className="ws-row__body">
        <h3 className="ws-row__name">{workspace.name}</h3>
        {workspace.description && (
          <p className="ws-row__desc">{workspace.description}</p>
        )}
      </div>
      <div className="ws-row__act">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onDelete(workspace.id) }}
          aria-label={`Delete ${workspace.name}`}
          className="icon-btn"
        >
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  )
}

export default WorkspaceCard
