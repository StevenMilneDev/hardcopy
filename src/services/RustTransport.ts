import { Channel, invoke } from '@tauri-apps/api/core'

import { Transport } from '../types/Transport'

export class RustTransport implements Transport {
  private channel: Channel<number[]> = new Channel()
  private encoder: TextEncoder = new TextEncoder()
  private decoder: TextDecoder = new TextDecoder()
  private startup?: Promise<void>

  public start(): Promise<void> {
    this.startup ??= invoke<void>('pty_start', { output: this.channel }).catch(error => {
      this.startup = undefined
      throw error
    })
    return this.startup
  }

  public write(data: string) {
    const bytes = Array.from(this.encoder.encode(data))
    void invoke<void>('pty_write', { data: bytes }).catch(error => {
      console.error('Could not write to the terminal', error)
    })
  }

  public resize(_cols: number, _rows: number) {}

  public close() {}
  
  public onData(callback: (data: string) => void) {
    this.channel.onmessage = bytes => {
      const text = this.decoder.decode(Uint8Array.from(bytes), { stream: true })
      
      if (text) {
        callback(text)
      }
    }
  }
}
