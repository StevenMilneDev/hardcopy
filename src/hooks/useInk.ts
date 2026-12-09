import { useCallback, useState } from "react"
import { InkImpression } from "../components/Paper/Paper"

export const useInk = () => {
  const [state, setState] = useState({
    row: 0,
    column: 0,
    nextId: 0,
    impressions: [] as InkImpression[],
  })

  const ink = useCallback((chunk: string) => {
    setState(previous => {
      let { row, column, nextId } = previous
      const newImpressions: InkImpression[] = []

      for (const glyph of chunk) {
        switch (glyph) {
          case "\n":
            row++
            break
          case "\r":
            column = 0
            break
          case "\b":
            if (column > 0) column--
            break
          case "\t":
            column += 4 - (column % 4)
            break
          case "\a":
            // Ignore bell character.
            break
          default:
            newImpressions.push({ id: nextId, row, column, glyph })
            nextId++
            column++
            break
        }
      }

      return {
        row,
        column,
        nextId,
        impressions: newImpressions.length
          ? [...previous.impressions, ...newImpressions]
          : previous.impressions
      }
    })
  }, [])

  return [state.impressions, ink] as const
}
