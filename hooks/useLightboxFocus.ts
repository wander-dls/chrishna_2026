import { useEffect, useCallback, useRef } from "react"


export default function useLightboxFocus(isOpen: boolean) {
    const triggerRef = useRef<HTMLButtonElement | null>(null)
    const closeButtonRef = useRef<HTMLButtonElement | null>(null)

    const rememberTrigger = useCallback((button: HTMLButtonElement) => {
        triggerRef.current = button
    }, [])

    const restoreFocus = useCallback(() => {
        triggerRef.current?.focus()
        triggerRef.current = null
    }, [])

    useEffect(() => {
        if(!isOpen) return

        const closeButton = closeButtonRef.current
        const lightbox = closeButton?.closest<HTMLElement>('[role="dialog"]')

        if(!lightbox) return

        closeButton?.focus()

        const getFocusableButtons = () => Array.from(
            lightbox.querySelectorAll<HTMLElement>('button:not(:disabled)')
        ).filter(
            button => button.tabIndex >= 0 && button.getClientRects().length > 0
        )

        const handleTabKey = (event: KeyboardEvent) => {
            if(event.key !== "Tab") return
            
            const buttons = getFocusableButtons()

            if(buttons.length === 0) {
                event.preventDefault()
                return
            }

            const firstButton = buttons[0]
            const lastButton = buttons[buttons.length - 1]
            const activeElement = document.activeElement

            const focusIsInside = lightbox.contains(activeElement)

            if(!focusIsInside) {
                event.preventDefault()
                ;(event.shiftKey ? lastButton : firstButton).focus()
                return
            }

            if(event.shiftKey && activeElement  === firstButton) {
                event.preventDefault()
                lastButton.focus()
            } else if (!event.shiftKey && activeElement === lastButton) {
                event.preventDefault()
                firstButton.focus()
            }
        }

        document.addEventListener("keydown", handleTabKey)

        return () => {
            document.removeEventListener("keydown", handleTabKey)
        }
    }, [isOpen])

    return {
         rememberTrigger,
         restoreFocus,
         closeButtonRef,
    }
}

