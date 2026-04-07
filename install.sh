#!/usr/bin/env bash
set -e

UUID="zorkiy@toxblh.ru"
DEST="$HOME/.local/share/gnome-shell/extensions/$UUID"

echo "Installing $UUID..."
mkdir -p "$DEST"
cp -r "$UUID/"* "$DEST/"
echo "Installed to $DEST"

echo ""
echo "Enabling extension..."
if gnome-extensions enable "$UUID" 2>/dev/null; then
    echo "Extension enabled."
else
    echo "Could not enable automatically. Do it manually:"
    echo "  gnome-extensions enable $UUID"
    echo "Or via GNOME Extensions app."
    echo ""
    echo "On Wayland: log out and back in first."
    echo "On X11: Alt+F2 → r → Enter to restart GNOME Shell."
fi

echo ""
echo "Verify with:"
echo "  sudo dbus-monitor --system 'interface=com.system76.Scheduler'"
echo "  (switch windows — you should see SetForegroundProcess calls)"
