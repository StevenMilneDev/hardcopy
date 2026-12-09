import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import type { SettingsValues } from "./types/SettingsValues";
import { useEffect, useState } from "react";
import "./App.scss";
import { TerminalInput } from "./components/TerminalInput/TerminalInput";
import { RustTransport } from "./services/RustTransport"
import { useInk } from "./hooks/useInk"
import { Paper } from "./components/Paper/Paper"

function App() {
  const [buffer, setBuffer] = useState<string[]>([]);
  const [settings, setSettings] = useState<SettingsValues>();
  const [startupError, setStartupError] = useState<string>()
  const [transport] = useState(() => new RustTransport())
  const [impressions, ink] = useInk()

  useEffect(() => {
    transport.onData(data => {
      setBuffer(previous => [...previous, data])
      ink(data)
    })

    void transport.start().catch(error => setStartupError(String(error)))
  }, [transport])

  useEffect(() => {
    let cancelled = false;
    let receivedUpdate = false;
    const subscription = listen<SettingsValues>("settings-changed", ({ payload }) => {
      receivedUpdate = true;
      if (!cancelled) setSettings(payload);
    });

    void subscription
      .then(async () => {
        if (cancelled) return;
        const current = await invoke<SettingsValues>("get_settings");
        if (!cancelled && !receivedUpdate) setSettings(current);
      })
      .catch(error => console.error("Could not load paper settings", error));

    return () => {
      cancelled = true;
      void subscription.then(unlisten => unlisten(), () => {});
    };
  }, []);

  return (
    <main className="viewport" aria-label="Terminal">
      <Paper buffer={buffer} impressions={impressions} settings={settings} />
      {startupError && <p role="alert">Could not start the terminal. {startupError}</p>}
      <TerminalInput transport={transport} />
    </main>
  );
}

export default App;
