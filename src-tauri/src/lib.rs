mod session;
mod settings;

use session::PtySession;
use settings::Settings;
use std::sync::Mutex;
use tauri::{AppHandle, Emitter, State};

#[cfg(target_os = "macos")]
use tauri::{
    Manager,
    WebviewWindowBuilder,
    WebviewUrl,
    menu::{Menu, MenuItemBuilder, MenuItemKind},
};

type SessionState = Mutex<Option<PtySession>>;
type SettingsState = Mutex<Settings>;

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

#[tauri::command]
fn get_settings(state: State<'_, SettingsState>) -> Result<Settings, String> {
    let settings = state
        .lock()
        .map_err(|_| "Settings state is unavailable".to_owned())?;
    Ok(settings.clone())
}

#[tauri::command]
fn apply_settings(app: AppHandle, state: State<'_, SettingsState>, settings: Settings) -> Result<(), String> {
    let mut settings_state = state
        .lock()
        .map_err(|_| "Settings state is unavailable".to_owned())?;
    app.emit_to("main", "settings-changed", &settings)
        .map_err(|error| error.to_string())?;
    *settings_state = settings;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();

    #[cfg(target_os = "macos")]
    let builder = builder
        .menu(|app| {
            let menu = Menu::default(app)?;
            let items = menu.items()?;

            if let Some(MenuItemKind::Submenu(app_menu)) = items.first() {
                let settings = MenuItemBuilder::with_id("open_settings", "Settings…")
                    .accelerator("CmdOrCtrl+Comma")
                    .build(app)?;

                // The default app submenu starts with About and a separator.
                app_menu.insert(&settings, 2)?;
            }

            Ok(menu)
        })
        .on_menu_event(|app, event| {
            if event.id().0 != "open_settings" {
                return;
            }

            let result = if let Some(window) = app.get_webview_window("settings") {
                window.unminimize().and_then(|()| window.set_focus())
            } else {
                WebviewWindowBuilder::new(app, "settings", WebviewUrl::App("index.html".into()))
                    .title("PaperTTY Settings")
                    .inner_size(460.0, 320.0)
                    .build()
                    .map(|_| ())
            };

            if let Err(error) = result {
                eprintln!("Could not open Settings: {error}");
            }
        });

    builder
        .plugin(tauri_plugin_opener::init())
        .manage(SessionState::default())
        .manage(SettingsState::default())
        .invoke_handler(tauri::generate_handler![pty_start, pty_write, get_settings, apply_settings])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
