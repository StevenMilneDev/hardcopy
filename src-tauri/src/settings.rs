use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum PaperType {
  OffWhite,
  White,
  Lines,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum InkStrength {
  New,
  Faded,
  Dry,
}

#[derive(Clone, Serialize, Deserialize)]
pub struct Settings {
  width: i32,
  paper: PaperType,
  ink: InkStrength,
}

impl Default for Settings {
  fn default() -> Self {
    Self {
      width: 72,
      paper: PaperType::OffWhite,
      ink: InkStrength::New,
    }
  }
}
