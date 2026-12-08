import { useRef, useState } from "react";
import "./App.scss";
import { TerminalInput } from "./components/TerminalInput/TerminalInput";
import { Paper } from "./components/Paper/Paper";
import { Transport } from "./types/Transport"
import { EchoTransport } from "./services/EchoTransport"

function App() {
  const [buffer, setBuffer] = useState<string[]>([]);
  
  const transport = useRef<Transport>(
    new EchoTransport(data => setBuffer(previous => [...previous, data]))
  )

  return (
    <main className="viewport" aria-label="Terminal">
      <Paper buffer={buffer} />
      <TerminalInput transport={transport.current} />
    </main>
  );
}

export default App;
