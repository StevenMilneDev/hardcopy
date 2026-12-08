mod session;

use session::PtySession;
use std::sync::Mutex;
use tauri::State;

type SessionState = Mutex<Option<PtySession>>;

#[tauri::command]
fn pty_start(state: State<'_, SessionState>, output: tauri::ipc::Channel<Vec<u8>>) -> Result<(), String> {
    let mut session = state
        .lock()
        .map_err(|_| "PTY state is unavailable".to_owned())?;
    if session.is_some() {
        return Err("A PTY session is already running".into());
    }

    *session = Some(PtySession::start(output)?);
    Ok(())
}

#[tauri::command]
fn pty_write(state: State<'_, SessionState>, data: Vec<u8>) -> Result<(), String> {
    let mut session = state
        .lock()
        .map_err(|_| "PTY state is unavailable".to_owned())?;
    if let Some(ref mut pty_session) = *session {
        pty_session.write(&data)?;
        Ok(())
    } else {
        Err("No PTY session is running".into())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(SessionState::default())
        .invoke_handler(tauri::generate_handler![pty_start, pty_write])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
