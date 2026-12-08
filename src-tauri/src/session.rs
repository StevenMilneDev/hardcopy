use portable_pty::{Child, CommandBuilder, MasterPty};
use std::io::Write;

pub struct PtySession {
    master: Box<dyn MasterPty + Send>,
    writer: Box<dyn Write + Send>,
    child: Box<dyn Child + Send + Sync>,
}

impl PtySession {
    pub fn start(channel: tauri::ipc::Channel<Vec<u8>>) -> Result<Self, String> {
        let pty_system = portable_pty::native_pty_system();

        let pair = pty_system
            .openpty(Default::default())
            .map_err(|error| format!("Could not open PTY: {error}"))?;
        
        let mut reader = pair.master.try_clone_reader().map_err(|error| format!("Could not open PTY reader: {error}"))?;

        let writer = pair
            .master
            .take_writer()
            .map_err(|error| format!("Could not open PTY writer: {error}"))?;

        let mut command = CommandBuilder::new("bash");
        command.env("TERM", "dumb");

        let child = pair
            .slave
            .spawn_command(command)
            .map_err(|error| format!("Could not start shell: {error}"))?;

        std::thread::spawn(move || {
          let mut buffer = [0u8; 4096];

          loop {
            match reader.read(&mut buffer) {
              Ok(0) => break,
              Ok(count) => {
                if channel.send(buffer[..count].to_vec()).is_err() {
                  break;
                }
              }
              Err(error) if error.kind() == std::io::ErrorKind::Interrupted => continue,
              Err(error) => {
                eprintln!("PTY read ended: {error}");
                  break;
                }
            }
          }
        });

        Ok(PtySession {
            master: pair.master,
            writer,
            child,
        })
    }

    pub fn write(&mut self, data: &[u8]) -> Result<(), String> {
        self.writer
            .write_all(data)
            .map_err(|error| format!("Could not write to PTY: {error}"))
    }

    pub fn close(&mut self) {
        // Be a little nicer while killing the session
        let _ = self.child.kill();
    }
}
