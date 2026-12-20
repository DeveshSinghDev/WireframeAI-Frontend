import { motion } from "motion/react"
import Sidebar from "../components/Console/sidebar"
import ConsoleBody from "../components/Console/Consolebody"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import userService from "../services/backend/user.service"
import { AxiosError } from "axios"
const Console = () => {
  const [theme, settheme] = useState("dark");
  const { id } = useParams()
  const [state, setState] = useState({
    loading: true,
    error: null
  })

  useEffect(() => {
    document.documentElement.className = theme
  }, [theme])

  useEffect(() => {
    const fetch = async () => {
      try {
        setState({
          loading: true,
          error: null
        })
        const data = await userService.fetchAWorkspace(id); // for future requirement when components can be stored in database
        console.log(data);

        setState({
          loading: false,
          error: null
        })
      } catch (error) {
        if (error instanceof AxiosError) {
          const errorData = error.response.data
          setState({
            loading: false,
            error: errorData.message
          })
        }
        else {
          setState({
            loading: false,
            error: "some error occured"
          })
        }
      }
    }
    fetch()
  }, [id])
  if (state.loading) return <div>Loading...</div>
  else if (state.error) return <div>{state.error}</div>
  else {
    return (
      <div className="flex bg-(--bg-dark)">
        <section>
          <Sidebar theme={theme} settheme={settheme} />
        </section>
        <section className="flex-1">
          <ConsoleBody theme={theme} workspaceId={id} />
        </section>
      </div>
    )
  }
}
export default Console