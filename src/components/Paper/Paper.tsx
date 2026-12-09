import type { SettingsValues } from "../../types/SettingsValues"
import "./Paper.scss"

export interface InkImpression {
  id: number
  row: number
  column: number
  glyph: string
}

export interface PaperProps {
  buffer: string[];
  impressions: InkImpression[];
  settings?: SettingsValues;
}

export const Paper = ({ buffer, impressions, settings }: PaperProps) => {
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
        <span className="visuallyHidden">{output}</span>
        <div className="impressions" aria-hidden="true">
          {impressions.map((imp) => (
            <span key={imp.id} style={{ gridRow: imp.row + 1, gridColumn: imp.column + 1 }}>
              {imp.glyph}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
