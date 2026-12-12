import { motion } from "motion/react"
import { BoxesIcon, HomeIcon, LeafIcon, Search, Settings, Sun, User } from "lucide-react"
import { BiQuestionMark } from "react-icons/bi"
import { RiAiGenerate } from "react-icons/ri"
import { useNavigate } from "react-router-dom"

const Sidebar = ({ theme, settheme }) => {
  const navigate = useNavigate()
  const handleDarkmode = () => {
    theme == "dark" ? settheme("light") : settheme("dark")
  }
  return (
    <div className=" bg-(--bg-dark) border-r border-(--border) flex flex-col w-15 py-5 h-screen justify-between items-center">
      <div className="flex flex-col gap-5 *:bg-(--bg)   dark:*:border-t dark:*:border-t-(--highlight) dark:*:border-(--border)  *:shadow-(--shadow-btn) *:rounded-2xl  *:h-10 *:w-10 *:flex *:justify-center *:items-center">
        <motion.button onClick={() => { navigate('/dashboard') }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <HomeIcon color="grey" className="dark:invert" />
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <Search color="grey" className="dark:invert" />
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <BoxesIcon color="grey" className="dark:invert" />
        </motion.button>

        <motion.button onClick={handleDarkmode} whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <Sun color="grey" className="dark:invert" />

        </motion.button>
      </div>
      <div className="flex flex-col gap-5 *:bg-(--bg) dark:*:border-t dark:*:border-(--highlight) *:shadow-(--shadow-btn) *:rounded-2xl  *:h-10 *:w-10 *:flex *:justify-center *:items-center">

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <Settings color="grey" className="dark:invert" />
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <BiQuestionMark color="grey" className="dark:invert" />
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 1 }} className="cursor-pointer">
          <User color="grey" className="dark:invert" />
        </motion.button>
      </div>
    </div>
  )
}
export default Sidebar