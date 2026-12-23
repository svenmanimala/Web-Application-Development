# Linux Terminal Command Coach

An interactive, browser-based learning environment for practicing common Linux/Unix commands safely inside a simulated terminal—built with a single self-contained **HTML, CSS, and vanilla JavaScript** file.

Try it here: https://svenmanimala.github.io/Web-Application-Development/

## Features

- **Dark-Mode CLI Workspace**: Two-column layout (collapsible on mobile) with a charcoal/obsidian canvas (`#0b0f0d`), emerald accents (`#10b981` / `#34d399`), monospace terminal output, and a clean sans-serif coaching panel.
- **Simulated In-Memory Filesystem**: Pre-populated `/home/student/workspace` with realistic sample logs (`access.log`), config files, nested directories, permissions metadata, mock processes, and git-like status files.
- **Two Learning Modes**:
  - **Task Mode**: 15 curated challenges across **Beginner**, **Intermediate**, and **DevOps** tiers. Validates intent (accepting valid command equivalents rather than a single rigid string), awards XP and streaks, and includes progressive hint toggles.
  - **Sandbox / Explain Mode**: Type any command to get structured syntax notes, flag-by-flag breakdown cards, simulated output, and safer alternatives.
- **Dry-Run Safety Inspector**: Intercepts high-risk patterns (`rm -rf /`, `chmod 777`, `curl | sh`, `dd`, `mkfs`, fork bombs) and displays a **BLOCKED — Simulated Hazard** card explaining the real-world risk and safe equivalents—without executing any real OS commands.
- **Command Anatomy Pill Bar**: Live, color-coded token breakdown of your last command (binary, flags, paths/arguments, strings, pipes, and redirects).
- **Quality-of-Life Controls**: Command history (`↑` / `↓`), Tab autocomplete hints, `Ctrl+L` to clear, copy-command buttons, reset filesystem/progress controls, and `localStorage` persistence for completed tasks, XP, and streaks.

## Supported Commands

| Category | Commands & Flags |
| --- | --- |
| **Navigation & Listing** | `pwd`, `cd`, `ls` (`-l`, `-a`, `-h`, `-R`) |
| **Viewing & Searching** | `cat`, `head`, `tail`, `grep` (`-i`, `-v`, `-c`, `-n`), `wc`, `find` (`-name`, `-type`) |
| **File Operations** | `mkdir` (`-p`), `touch`, `cp` (`-r`), `mv`, `rm` (`-r`, `-f`), `chmod`, `echo` |
| **System & Misc** | `ps`, `whoami`, `uname`, `git status`, `man`, `help`, `clear` |
| **Operators** | Pipes (`\|`), output redirection (`>`, `>>`) |

## Getting Started

1. Download or clone the repository containing `index.html`.
2. Open `index.html` directly in any modern web browser—no build step, server, or external dependencies required.
3. Start practicing in **Task Mode** or switch to **Sandbox / Explain Mode** to experiment freely.

## Keyboard Shortcuts

- `↑` / `↓` — Navigate command history
- `Tab` — Autocomplete command or file path hints
- `Ctrl + L` — Clear terminal output
- `Enter` — Execute simulated command

## License

Free to use, modify, and share for learning and teaching purposes.
