import { Transport } from "../types/Transport"

export class EchoTransport implements Transport {
  private dataCallback: (data: string) => void

  constructor(callback: (data: string) => void) {
    this.dataCallback = callback
  }

  public write(data: string) {
    // Echo a carriage return as a newline in the paper preview.
    this.dataCallback(data.replace(/\r\n?/g, '\n'))
  }

  public resize(_cols: number, _rows: number) {}

  public close() {}
  
  public onData(callback: (data: string) => void) {
    this.dataCallback = callback
  }
}
