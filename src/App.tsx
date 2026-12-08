import { useState } from "react";
import "./App.scss";

function App() {
  const [buffer, setBuffer] = useState<string[]>([]);

  const addDummyOutput = () => {
    setBuffer([...buffer, "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."]);
  }

  return (
    <main className="viewport" aria-label="Terminal">
      <section role="log" className="output" aria-label="Terminal output">{buffer.join("\n")}</section>
      <input type="text" className="input" aria-label="Terminal input" />
      <button onClick={addDummyOutput}>Demo</button>
    </main>
  );
}

export default App;
