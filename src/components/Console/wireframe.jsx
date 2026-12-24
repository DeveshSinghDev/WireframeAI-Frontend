import { motion } from "motion/react";
import 'tldraw/tldraw.css'
import { Tldraw } from "tldraw";
import { Send } from "lucide-react";
import { useState } from "react"
import { Generate } from "../../services/backend/generate";
import { useToast } from "../Toast";
import { appendResetTime } from "../../utils/usage";
const Wireframe = ({ WireframePrompt, setEditorValue, isHidden, TLeditorRef, isGenerating, setisGenerating, setLeftWindowMode, usage, refreshUsage }) => {
  const [text, settext] = useState(WireframePrompt.current)
  const { showToast } = useToast()

  //? Sends generation request to the server
  async function handleGenerate() {
    const shapes = TLeditorRef.current.getCurrentPageShapeIds();
    if (shapes.size === 0) {
      alert("No shapes on the canvas")
      return
    }
    setisGenerating(true)
    const { blob } = await TLeditorRef.current.toImage([...shapes], {
      format: "png",
      background: "true"
    })

    try {
      await Generate(blob, text, setEditorValue)
      setLeftWindowMode(0)
      await refreshUsage?.()
    } catch (error) {
      console.error(error.message)
      const latestUsage = await refreshUsage?.()
      const resetAt = latestUsage?.resetAt ?? usage?.resetAt
      showToast(appendResetTime(error.message, resetAt), "error", "bottom-right")
    }
    finally {
      setisGenerating(false)
    }
  }

  return (
    <div className={`w-full h-full ${isHidden ? "hidden" : "flex"} flex-col items-center justify-between px-10 py-5`}>
      <div className=" w-full h-full rounded-2xl py-10 relative z-0">
        <Tldraw className="rounded-2xl" persistenceKey="DefaultKeyForNow" onMount={(e) => {
          TLeditorRef.current = e;
        }} />
      </div>
      <div className="bg-linear-to-b from-(--bg-light)  to-(--bg) dark:border-t dark:outline outline-(--border) dark:border-(--highlight) shadow-(--shadow-btn)  w-full max-w-200 rounded-2xl flex flex-col gap-5 p-5">
        <div className="flex items-end gap-5" >
          <textarea name="" className="text-(--text-muted) resize-none outline-none w-full " value={text}
            onChange={(e) => {
              settext(e.target.value);
              WireframePrompt.current = e.target.value
              e.target.style.height = "auto";
              e.target.style.height = `${Math.min(e.target.scrollHeight, 100)}px`
            }} id="" placeholder="Describe Your Design(Optional)"></textarea>
          <motion.button onClick={handleGenerate} disabled={isGenerating} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.8 }} className={`bg-blue-400 p-1 rounded-md ${isGenerating ? "hover:cursor-not-allowed opacity-50" : "hover:cursor-pointer "}`}><Send fill="white" /></motion.button>
        </div>
      </div>
    </div>
  )
}
export default Wireframe