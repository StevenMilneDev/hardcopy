import { Transport } from "../../types/Transport"

const encodeControlKey = (event: React.KeyboardEvent<HTMLTextAreaElement>): string | undefined => {
  if (event.ctrlKey && event.key === 'c') {
    return '\x03';
  } else if (event.key === 'Enter') {
    return '\r';
  } else if (event.key === 'Backspace') {
    return '\x7f';
  } else if (event.key === 'Tab') {
    return '\t';
  } else if (
    event.key.length === 1 &&
    !event.metaKey &&
    !event.ctrlKey
  ) {
    return event.key;
  } else {
    return;
  }
}

export interface TerminalInputProps {
  transport: Transport
}

export const TerminalInput = ({ transport }: TerminalInputProps) => {

  function handleInput(event: React.FormEvent<HTMLTextAreaElement>) {
    const input = event.currentTarget;

    if (input.value) {
      transport.write(input.value);
      input.value = '';
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing) {
      return;
    }

    const data = encodeControlKey(event);

    if (data !== undefined) {
      event.preventDefault();
      transport.write(data);
    }
  }
    
  return (
    <textarea
      className="input"
      aria-label="Terminal input"
      onKeyDown={handleKeyDown}
      onInput={handleInput}
    >
    </textarea>
  )
}
