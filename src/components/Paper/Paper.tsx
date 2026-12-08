import "./Paper.scss"

export interface PaperProps {
  buffer: string[];
}

export const Paper = ({ buffer }: PaperProps) => {
  const output = buffer.join("")

  return (
    <section role="log" className="paper" aria-label="Terminal output" aria-live="off">
      <div>
        {output}
        {/* Give a trailing newline a visible empty line before more text arrives. */}
        {output.endsWith("\n") && <br aria-hidden="true" />}
      </div>
    </section>
  )
}
