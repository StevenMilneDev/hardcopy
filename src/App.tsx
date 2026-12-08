import { useEffect, useState } from "react";
import "./App.scss";
import { TerminalInput } from "./components/TerminalInput/TerminalInput";
import { Paper } from "./components/Paper/Paper";
import { RustTransport } from "./services/RustTransport"

function App() {
  const [buffer, setBuffer] = useState<string[]>([]);
  const [startupError, setStartupError] = useState<string>()
  const [transport] = useState(() => new RustTransport())

  useEffect(() => {
    transport.onData(data => setBuffer(previous => [...previous, data]))

    void transport.start().catch(error => setStartupError(String(error)))
  }, [transport])

  return (
    <main className="viewport" aria-label="Terminal">
      <Paper buffer={buffer} />
      {startupError && <p role="alert">Could not start the terminal. {startupError}</p>}
      <TerminalInput transport={transport} />
    </main>
  );
}

export default App;
