#!/usr/bin/env bash
set -e

UUID="zorkiy@toxblh.ru"
DEST="$HOME/.local/share/gnome-shell/extensions/$UUID"

echo "Disabling $UUID..."
gnome-extensions disable "$UUID" 2>/dev/null || true

echo "Removing $DEST..."
rm -rf "$DEST"

echo "Done. On X11: Alt+F2 → r to restart shell. On Wayland: re-login."
