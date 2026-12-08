# PaperTTY

## Project overview

A macOS terminal emulator inspired by vintage electromechanical paper terminals, particularly the Teletype ASR-33.

The goal is to provide a genuinely functional terminal whilst recreating the visual, audible and mechanical experience of using a paper-based teletype.

This is a personal learning and portfolio project. Prioritise maintainability, accessibility and interesting engineering over rapid feature delivery.

## Technology stack

- Tauri 2
- React
- TypeScript
- SCSS
- Vite
- Rust
- portable-pty for pseudo-terminal integration
- CSS and SVG filters for graphical effects
- Web Audio API for mechanical sound effects
- Vitest for frontend unit testing

## Architecture

- Rust backend responsible for PTY communication, shell processes and lifecycle management.
- TypeScript printing engine independent of React and Tauri.
- Transport abstraction allowing mock and real PTY implementations.
- React responsible for presentation and user interaction.
- Use `useSyncExternalStore` where appropriate to subscribe to printing engine state.
- Avoid unnecessary dependencies, global state libraries and premature abstractions.

## Terminal behaviour

Initially emulate a paper terminal rather than a modern screen-based terminal.

- Use `TERM=dumb` initially.
- Support carriage return, line feed, backspace, tab and bell.
- Support fixed-width paper and line wrapping.
- Allow characters to be overprinted rather than overwritten.
- Represent individual ink impressions, including their position and appearance.
- Separate incoming terminal data from the mechanical printing queue.
- Support configurable printing speeds, including an authentic 10 characters per second and unrestricted printing.
- Implement bounded buffering and appropriate backpressure.
- Treat terminal output as untrusted data.

Full ANSI terminal compatibility is outside the initial scope.

## Visual design

Recreate the physical characteristics of a vintage printing terminal:

- Continuous scrolling paper.
- Monospaced mechanical typefaces.
- Adjustable ink strength, bleeding and character distortion.
- Deterministic variation in individual ink impressions.
- Paper grain and texture.
- Optional tractor-feed holes and green-bar paper.
- Animated carriage movement and paper feeding.
- Mechanical printing, keyboard, carriage return and bell sounds.
- Ability to tear off and export printed output.

Prefer CSS and SVG effects initially. Consider Canvas rendering only if performance measurements justify it.

## Accessibility

Accessibility is a core requirement, not an afterthought.

- Full keyboard operation.
- Semantic and screen-reader-accessible terminal output.
- Reduced-motion support.
- Adjustable contrast and text size.
- Ability to disable mechanical sounds and visual imperfections.
- Avoid excessive screen reader announcements during rapid output.

## Development roadmap

1. Scaffold the Tauri application with React, TypeScript and SCSS.
2. Implement a mock terminal transport.
3. Build and unit test the framework-independent printing engine.
4. Create the paper renderer and configurable ink effects.
5. Integrate a real PTY using Rust and portable-pty.
6. Implement keyboard input and shell interaction.
7. Add mechanical animations and audio.
8. Add preferences, accessibility features and paper export.
9. Package and distribute the macOS application.

## Working with AI

The developer is experienced in React, TypeScript, SCSS and software accessibility but is learning Rust and Tauri.

Explain unfamiliar Rust and native operating system concepts when introducing them. Prefer incremental implementation and discuss significant architectural decisions before making them.

Do not implement the entire application in one pass. The developer wants to actively participate in building the project.