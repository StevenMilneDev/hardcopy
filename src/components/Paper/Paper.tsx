import type { SettingsValues } from "../../types/SettingsValues"
import "./Paper.scss"

export interface PaperProps {
  buffer: string[];
  settings?: SettingsValues;
}

export const Paper = ({ buffer, settings }: PaperProps) => {
  const output = buffer.join("")

  return (
    <section
      role="log"
      className="paper"
      aria-label="Terminal output"
      aria-live="off"
      data-paper={settings?.paper}
      data-ink={settings?.ink}
      style={settings && { width: `${settings.width}ch` }}
    >
      <div>
        {output}
        {/* Give a trailing newline a visible empty line before more text arrives. */}
        {output.endsWith("\n") && <br aria-hidden="true" />}
      </div>
    </section>
  )
}
