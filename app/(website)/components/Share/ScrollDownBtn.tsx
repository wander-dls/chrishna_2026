"use client"
import { ChevronDown } from "lucide-react"

// types
import type { ScrollDownBtnProps } from "@/types/website"

export default function ScrollDownBtn({ targetId }: ScrollDownBtnProps) {

    const handleScroll = () => {
        document.getElementById(targetId)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }
    return (
        <div>
            <button
                type="button"
                onClick={handleScroll}
                className="group inline-flex flex-col items-center gap-2 text-xs tracking-[0.25em] font-semibold cursor-pointer"
                aria-label="Scroll to next section">
                    <span>Keep Scrolling</span>
                    <ChevronDown size={20} className="animate-bounce" />
            </button>
        </div>
    )
}