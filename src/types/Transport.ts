
export interface Transport {
  write: (data: string) => void
  resize: (cols: number, rows: number) => void

  start: () => void
  close: () => void

  onData: (callback: (data: string) => void) => void
}
