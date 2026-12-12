import { useState } from "react"
import Sidebar from "../components/Dashboard/sidebar"
import DashboardBody from "../components/Dashboard/DashboardBody"

const DashboardPage = () => {
  const [theme, settheme] = useState("dark")

  return (
    <div className="dashboard" data-mode={theme}>
      <Sidebar theme={theme} settheme={settheme} />
      <DashboardBody />
    </div>
  )
}

export default DashboardPage
