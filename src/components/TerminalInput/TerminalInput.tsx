import { useEffect, useRef } from "react"
import { Transport } from "../../types/Transport"
import "./TerminalInput.scss"

const encodeControlKey = (event: KeyboardEvent): string | undefined => {
  if (event.metaKey || event.altKey) {
    return;
  } else if (event.ctrlKey && event.key === 'c') {
    return '\x03';
  } else if (event.ctrlKey) {
    return;
  } else if (event.key === 'Enter') {
    return '\r';
  } else if (event.key === 'Backspace') {
    return '\x7f';
  } else if (event.key.length === 1) {
    return event.key;
  } else {
    return;
  }
}

export interface TerminalInputProps {
  transport: Transport
}

export const TerminalInput = ({ transport }: TerminalInputProps) => {
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const input = inputRef.current
      if (!input || event.defaultPrevented || event.isComposing) return

      const target = event.target
      if (target !== input && target instanceof HTMLElement && (
        target.isContentEditable || target.closest('input, textarea, select, button, a[href], [role="button"], [role="textbox"]')
      )) return

      const data = encodeControlKey(event)
      if (data === undefined) return

      event.preventDefault()
      if (document.activeElement !== input) input.focus({ preventScroll: true })
      transport.write(data)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [transport])

  function handleInput(event: React.FormEvent<HTMLTextAreaElement>) {
    const input = event.currentTarget;

    if (input.value) {
      transport.write(input.value);
      input.value = '';
    }
  }

  return (
    <textarea
      ref={inputRef}
      className="terminal-input"
      aria-label="Terminal input"
      onInput={handleInput}
    >
    </textarea>
  )
}
