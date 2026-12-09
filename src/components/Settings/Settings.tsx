import { invoke } from "@tauri-apps/api/core"
import { useEffect, useRef, useState } from "react"
import type { SettingsValues } from "../../types/SettingsValues"
import { Select, SelectOptions } from "./Select/Select"

const widthOptions: SelectOptions = [
  { id: "72", label: "72 columns" },
  { id: "80", label: "80 columns" },
  { id: "132", label: "132 columns" }
]

const paperTypeOptions: SelectOptions = [
  { id: "off-white", label: "Off White" },
  { id: "white", label: "White" },
  { id: "lines", label: "Lines" }
]

const inkStrengthOptions: SelectOptions = [
  { id: "new", label: "New" },
  { id: "faded", label: "Faded" },
  { id: "dry", label: "Dry" }
]

export function Settings() {
  const [settings, setSettings] = useState<SettingsValues>()
  const [error, setError] = useState<string>()
  const pending = useRef(Promise.resolve())
  const applied = useRef<SettingsValues>(undefined)

  useEffect(() => {
    let cancelled = false
    void invoke<SettingsValues>("get_settings").then(
      values => {
        if (!cancelled) {
          applied.current = values
          setSettings(values)
        }
      },
      error => {
        if (!cancelled) setError(String(error))
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  function edit(values: SettingsValues) {
    setSettings(values)
    setError(undefined)
    // Apply complete snapshots in selection order, even when IPC calls overlap with edits.
    pending.current = pending.current.then(async () => {
      try {
        await invoke("apply_settings", { settings: values })
        applied.current = values
        setError(undefined)
      } catch (error) {
        const lastApplied = applied.current
        setSettings(current => current === values ? lastApplied : current)
        setError(String(error))
      }
    })
  }

  return (
    <main aria-label="Settings">
      {settings && (
        <div>
          <Select
            options={widthOptions}
            value={String(settings.width)}
            onChange={width => edit({ ...settings, width: Number(width) })}
            label="Paper width"
          />
          <Select
            options={paperTypeOptions}
            value={settings.paper}
            onChange={paper => edit({ ...settings, paper: paper as SettingsValues["paper"] })}
            label="Paper type"
          />
          <Select
            options={inkStrengthOptions}
            value={settings.ink}
            onChange={ink => edit({ ...settings, ink: ink as SettingsValues["ink"] })}
            label="Ink strength"
          />
        </div>
      )}
      {error && <p role="alert">{settings ? "Could not apply settings." : "Could not load settings."} {error}</p>}
      {!settings && !error && <p role="status">Loading settings…</p>}
    </main>
  )
}
