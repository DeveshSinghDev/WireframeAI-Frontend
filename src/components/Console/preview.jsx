import { Sandpack, SandpackProvider, SandpackPreview, SandpackLayout } from "@codesandbox/sandpack-react";
import { Info, Send, Sparkle, Wand, WandSparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Edit } from "../../services/backend/generate";
import { AxiosError } from "axios";
import { useToast } from "../Toast";
import { Sparkles, Loader2 } from 'lucide-react';
import { appendResetTime } from "../../utils/usage";

const Preview = ({ setEditorValue, EditorValue, isHidden, iframe, isGenerating, setisGenerating, usage, refreshUsage }) => {

  return (
    <div className={`w-full h-full ${isHidden ? "hidden" : "flex"} flex-col items-center justify-between px-10 py-5`}>
      <div className="w-full bg-amber-500 h-fit rounded-2xl my-10 overflow-hidden">
        <SandpackProvider
          options={{
            recompileMode: "delayed",
            recompileDelay: 500,
            externalResources: [
              "https://cdn.tailwindcss.com",
            ],
          }}
          template="react"
          files={{
            "/App.js": EditorValue
          }}
          customSetup={{
            dependencies: {
              "motion": "latest",
              "lucide-react": "latest"
            }
          }}
          style={{
            "--sp-layout-height": "550px",
          }}
        >
          <SandpackLayout className="h-full"
          >
            <SandpackPreview className="h-full" onLoad={() => { iframe.current = document.querySelector('iframe') }} />
          </SandpackLayout>
        </SandpackProvider>
      </div>
      <GenerateInput Current_code={EditorValue} setEditorValue={setEditorValue} setisGenerating={setisGenerating} isGenerating={isGenerating} usage={usage} refreshUsage={refreshUsage} />
    </div>
  )
}


const GenerateInput = ({ Current_code, setEditorValue, isGenerating, setisGenerating, usage, refreshUsage }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const suggestions = [
    "!Change the style to dark mode",
    "!Make the background frosted glass",
    "!Add a loading spinner animation",
    "!Fix the padding on mobile view"
  ];

  const { showToast } = useToast()

  //?sends Edit request to the server
  async function handleReqSendEdit() {
    if (!currentText || !Current_code) {
      alert("Edit description or Code invalid")
      return
    }
    try {
      setIsLoading(true)
      setisGenerating(true)
      const data = await Edit(Current_code, inputValue)
      setEditorValue(data)
      await refreshUsage?.()
    } catch (error) {
      const latestUsage = await refreshUsage?.()
      if (error instanceof AxiosError) {
        const errorData = error.response?.data
        if (errorData) {
          const resetAt = latestUsage?.resetAt ?? errorData.resetAt ?? usage?.resetAt
          showToast(appendResetTime(errorData.message, resetAt), "error", "bottom-right")
        }
      }
      else {
        showToast("some error occured", "error", "bottom-right")
      }
    }
    finally {
      setisGenerating(false)
      setInputValue("")
      setIsLoading(false)
    }

  }

  useEffect(() => {
    let charIndex = 0;
    let typeSpeed = 100;

    const timer = setInterval(() => {
      const fullText = suggestions[suggestionIndex];

      if (charIndex < fullText.length) {
        setCurrentText(fullText.substring(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(timer);
        setTimeout(() => {
          setSuggestionIndex((prev) => (prev + 1) % suggestions.length);
        }, 2000);
      }
    }, typeSpeed);

    return () => clearInterval(timer);
  }, [suggestionIndex]);



  return (
    <div className="w-full max-w-3xl p-0 flex-col">
      <div className="flex items-center gap-3 ">
        <motion.div
          className="relative flex-grow overflow-hidden rounded-2xl"
          animate={{ scale: isFocused ? 1.01 : 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <input
            type="text"
            value={inputValue}
            disabled={isGenerating || isLoading}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={isFocused ? "" : (currentText + (showCursor ? "|" : ""))}
            className={`w-full bg-linear-to-b from-(--bg-light) to-(--bg) focus:from-0% focus:to-40% text-(--text) px-5 py-4 rounded-2xl dark:border dark:border-(--border) dark:border-t-(--highlight) outline-none placeholder:text-(--text-muted) transition-all duration-300  focus:shadow-[0_0_20px_rgba(255,255,255,0.05)] relative z-20 ${isGenerating || isLoading ? "cursor-not-allowed opacity-60" : ""}`}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />

          {/* Shockwave Layer */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ x: "-100%", opacity: 0 }}
                animate={{
                  x: ["-100%", "100%"],
                  opacity: [0, 0.8, 0],
                  background: [
                    "linear-gradient(90deg, transparent, rgba(42, 101, 238, 0.3), transparent)",
                    "linear-gradient(90deg, transparent, rgba(218, 41, 194, 0.6), transparent)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 z-30 pointer-events-none blur-sm"
              />
            )}
          </AnimatePresence>
        </motion.div>

        <motion.button
          onClick={handleReqSendEdit}
          disabled={!inputValue.trim() || isLoading}
          whileHover={!inputValue.trim() || isLoading ? {} : { scale: 1.05, boxShadow: "0 0 20px rgba(167, 139, 250, 0.5)" }}
          whileTap={!inputValue.trim() || isLoading ? {} : { scale: 0.95 }}
          className={`w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 border border-white/20 backdrop-blur-sm ${(!inputValue.trim() && !isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
              <Loader2 size={24} />
            </motion.div>
          ) : (
            <WandSparkles size={28} strokeWidth={2} />
          )}
        </motion.button>
      </div>
      <p className=" text-(--text-muted) p-2 gap-1 flex justify-end"> <Info size={20} />Make quick edits to your components</p>
    </div>
  );
};


export default Preview