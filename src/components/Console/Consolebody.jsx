import { motion } from "motion/react"
import { Editor } from "@monaco-editor/react"
import { useCallback, useEffect, useRef, useState } from "react"
import { Check, Code, Code2, Info, Loader2, PlusIcon } from "lucide-react"
import Preview from "./preview"
import Wireframe from "./wireframe"
import AIModelSelector from "./modelDropdownbtn"
import { TldrawEditor } from "tldraw"
import EditorLoadingScreen from "./EditorLoading"
import UsageLimits from "./UsageLimits"
import userService from "../../services/backend/user.service"

const DefaultEditorValue = `
import React from 'react';

const Welcome = () => {
    return (
        <section className={"h-screen flex justify-center items-center flex-col bg-white p-6 text-center"}>
            <div className={"space-y-4 max-w-2xl"}>
                <h1 className={"text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tighter"}>
                    wireframeAI
                </h1>
                <p className={"text-lg md:text-xl text-slate-500 font-medium tracking-wide"}>
                    Start building your vision.
                </p>
            </div>
        </section>
    )
}
export default Welcome`
const getLocallyStoredTabs = (workspaceId) => {
  const tabs = localStorage.getItem(workspaceId)
  const defaultArray = [{
    title: "tab1",
    code: DefaultEditorValue
  }]
  return tabs ? JSON.parse(tabs) : defaultArray
}


const ConsoleBody = ({ theme, workspaceId }) => {
  const [leftwidth, setleftwidth] = useState(50)
  const [leftwindowMode, setleftwinndowMode] = useState(0)
  const [isGenerating, setisGenerating] = useState(false)
  const [isEditing, setisEditing] = useState(false)
  const WireframePrompt = useRef("");
  const EditPrompt = useRef("");
  const TLeditorRef = useRef(null) //the editor instance 
  const iframe = useRef(null)
  const [tab, setTabs] = useState(getLocallyStoredTabs(workspaceId))
  const [EditorValue, setEditorValue] = useState(tab[0].code)
  const [currentTab, setCurrentTab] = useState(0)
  const [usage, setUsage] = useState(null)
  const [usageLoading, setUsageLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const refreshUsage = useCallback(async () => {
    try {
      const response = await userService.fetchUsage()
      const nextUsage = response?.data ?? null
      setUsage(nextUsage)
      return nextUsage
    } catch (error) {
      console.error("Failed to fetch usage", error)
      return null
    } finally {
      setUsageLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUsage()
  }, [refreshUsage])

  const handleMouseDown = () => {
    const handleMouseMove = (e) => {
      setleftwidth(Math.max(30, Math.min(80, (e.clientX / window.innerWidth) * 100)));
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      if (iframe.current) {
        iframe.current.style.pointerEvents = "auto"
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    if (iframe.current) {

      iframe.current.style.pointerEvents = "none"
    }
  };
  function handleMonacoOnMount(editor) {
    //these are event listeners
    editor.onDidFocusEditorText(() => {
      TLeditorRef.current.blur()
    });

    editor.onDidBlurEditorText(() => {
      TLeditorRef.current.focus()
    });
  }

  function createNewTab() {
    setTabs([...tab, {
      title: `tab${tab.length + 1}`,
      code: "//Your code will show up here, start generating"
    }])
  }

  function updateTab(index, newCode) {
    setTabs(prev => {
      const updatedTabs = prev.map((tab, i) =>
        i === index ? { ...tab, code: newCode } : tab
      );
      console.log("saved in tab", currentTab, updatedTabs);
      localStorage.setItem(workspaceId, JSON.stringify(updatedTabs));
      return updatedTabs;
    });
  }
  const timer = useRef(null)
  const savedTimer = useRef(null)
  const lastSavedValue = useRef(tab[0].code)
  useEffect(() => {
    if (lastSavedValue.current === EditorValue) {
      return
    }
    setIsSaving(true)
    setIsSaved(false)
    if (timer.current) {
      clearTimeout(timer.current);
    }
    if (savedTimer.current) {
      clearTimeout(savedTimer.current);
    }
    timer.current = setTimeout(() => {
      updateTab(currentTab, EditorValue)
      lastSavedValue.current = EditorValue
      setIsSaving(false)
      setIsSaved(true)
      savedTimer.current = setTimeout(() => setIsSaved(false), 2000)
    }, 3000);
    return () => {
      clearTimeout(timer.current)
      clearTimeout(savedTimer.current)
    }
  }, [EditorValue, workspaceId])


  return (
    <div className="flex items-center text-(--text)">
      <div className="bg-(--bg-dark) flex flex-col items-center min-w-0 h-screen" style={{ width: `${leftwidth}%` }}>
        <div className="flex flex-wrap items-center mt-5 justify-center gap-3 relative w-[94%]">
          <div className="flex bg-(--bg) dark:border dark:border-(--border) shadow-(--shadow-btn)    h-10 w-50 justify-evenly rounded-full py-1 px-1 relative">
            <button className={` z-1 hover:cursor-pointer ${leftwindowMode == 0 ? "text-(--text)" : "text-(--text-muted)"}`} onClick={() => { setleftwinndowMode(0) }}>Preview</button>
            <button className={`z-1 hover:cursor-pointer ${leftwindowMode == 1 ? "text-(--text)" : "text-(--text-muted)"}`} onClick={() => { setleftwinndowMode(1) }}>Wireframe</button>
            <motion.div animate={leftwindowMode == 0 ? { left: 4 } : { left: 85, width: "55%" }} className="absolute bg-(--bg-light) dark:border dark:border-(--border) dark:border-t dark:border-t-(--highlight) shadow-(--shadow-btn) top-1  h-[80%] w-[45%] rounded-full"></motion.div>
          </div>
          <UsageLimits usage={usage} loading={usageLoading} theme={theme} />
        </div>
        <div className=" w-full h-full">
          <Preview iframe={iframe} EditPrompt={EditPrompt} setEditorValue={setEditorValue} EditorValue={EditorValue} isHidden={leftwindowMode == 1 ? true : false} isGenerating={isGenerating} setisGenerating={setisGenerating} usage={usage} refreshUsage={refreshUsage} />
          <Wireframe WireframePrompt={WireframePrompt} setEditorValue={setEditorValue} isHidden={leftwindowMode == 1 ? false : true} TLeditorRef={TLeditorRef} isGenerating={isGenerating} setisGenerating={setisGenerating} setLeftWindowMode={setleftwinndowMode} usage={usage} refreshUsage={refreshUsage} />
        </div>
      </div>
      {/* dragger  */}
      <div onMouseDown={(e) => { e.preventDefault(); handleMouseDown() }} className="h-screen w-2 cursor-col-resize hover:bg-blue-400"></div>
      <div className="bg-(--bg-dark) h-screen  overflow-hidden flex-1 min-w-0 flex flex-col relative" >
        {isGenerating && <EditorLoadingScreen />}
        <div className="pt-2 px-6 flex gap-2 items-center ">
          <div className="bg-(--bg-light) p-1 dark:border-t dark:border-(--highlight) rounded-md">
            <Code2 size={20} color="black" className="dark:invert" />
          </div>
          <ul className="flex gap-2 mx-3 ">
            {tab.map((t, k) => (
              <li className={`p-2 w-20 rounded-t-lg text-center hover:cursor-pointer ${k == currentTab ? " bg-linear-to-b from-(--bg-light) to-10% to-[#1E1E1E] border-t border-t-(--highlight)" : "bg-(--bg-dark)"}`} onClick={() => {
                setEditorValue(tab[k].code)
                setCurrentTab(k)
              }} key={k}>{t.title}</li>
            ))}
          </ul>
          <button disabled={tab.length == 10} onClick={createNewTab}><PlusIcon /></button>
        </div>
        <div className="flex-1 min-h-0">
          <Editor onChange={(value) => setEditorValue(value)} onMount={(editor) => { handleMonacoOnMount(editor) }} value={EditorValue} defaultLanguage="javascript" width="100%" height="100%" theme={`${theme == "dark" ? "vs-dark" : "light"}`} options={{ editContext: false }} ></Editor>
        </div>
        <div className="h-7 px-6 flex items-center justify-between text-xs text-(--text-muted)">
          <div className="flex items-center gap-1">
            <Info size={14} />
            <span>Code is saved locally in your browser</span>
          </div>
          {isSaving && (
            <div className="flex items-center gap-2">
              <Loader2 size={14} className="animate-spin" />
              <span>Saving...</span>
            </div>
          )}
          {isSaved && (
            <div className="flex items-center gap-2 text-blue-500">
              <Check size={14} />
              <span>Saved</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default ConsoleBody