import { useEffect, useState } from "react"
import { LayoutDashboard, Settings, Moon, Sun, HelpCircle, LogOut, ChevronUp, User, Menu } from "lucide-react"
import useAuth from "../../context/Hooks/AuthHook"
import { LogOutReq } from "../../services/backend/auth"
import { useNavigate } from "react-router-dom"
import { AxiosError } from "axios"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
]

const Sidebar = ({ theme, settheme }) => {
  const navigate = useNavigate()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, setuser } = useAuth()

  const handleDarkmode = () => {
    theme == "dark" ? settheme("light") : settheme("dark")
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])

  async function handleLogout() {
    try {
      const data = await LogOutReq()
      if (data.success) {
        setuser(null)
        navigate('/')
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <aside className="dash-rail">
      <div className="rail-head">
        <span className="wordmark">WireframeAI</span>
        <button
          type="button"
          className="icon-btn rail-toggle"
          aria-expanded={menuOpen}
          aria-controls="rail-drawer"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={18} aria-hidden="true" />
        </button>
      </div>

      {menuOpen && (
        <button
          type="button"
          className="rail-scrim"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="rail-drawer" id="rail-drawer" data-open={menuOpen}>
        <nav className="rail-nav" aria-label="Main">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              aria-current={item.active ? "page" : undefined}
              className={`rail-item${item.active ? " rail-item--active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              <item.icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="rail-foot">
          <button
            type="button"
            role="switch"
            aria-checked={theme === "light"}
            onClick={handleDarkmode}
            className="rail-utility switch"
          >
            <span className="rail-utility__label">
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </span>
            <span className="switch__track" aria-hidden="true">
              <span className="switch__knob" />
            </span>
          </button>
          <button type="button" className="rail-utility">
            <Settings size={18} aria-hidden="true" />
            <span>Settings</span>
          </button>
          <button type="button" className="rail-utility">
            <HelpCircle size={18} aria-hidden="true" />
            <span>Help</span>
          </button>

          <div className="rail-user">
            <button
              type="button"
              aria-expanded={showUserMenu}
              aria-haspopup="menu"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="rail-utility"
            >
              <span className="rail-avatar" aria-hidden="true">
                <User size={14} />
              </span>
              <span className="rail-avatar__name">{user.name}</span>
              <ChevronUp size={14} aria-hidden="true" />
            </button>

            {showUserMenu && (
              <div className="user-popover" role="menu">
                <button type="button" role="menuitem" className="rail-utility">
                  <User size={16} aria-hidden="true" />
                  <span>Account</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="rail-utility rail-utility--danger"
                  onClick={handleLogout}
                >
                  <LogOut size={16} aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
