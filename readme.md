# Zorkiy

Zorkiy is a minimal GNOME Shell extension that peeks into Mutter to track the focused window and notifies system76-scheduler about its app-id — so the scheduler can prioritize the app the user is actively working with.
A lightweight replacement for the focus tracking that was previously handled by pop-shell.

## Requirements

- GNOME Shell
- [system76-scheduler](https://github.com/pop-os/system76-scheduler) installed and running

## Install

```bash
git clone https://github.com/Toxblh/gnome-shell-extension-zorkiy.git
cd gnome-shell-extension-zorkiy
./install.sh
```

Then re-login (Wayland) or press `Alt+F2` → `r` → `Enter` (X11) if needed.

## Uninstall

```bash
./uninstall.sh
```