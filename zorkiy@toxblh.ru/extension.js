import Gio from 'gi://Gio';

const SchedulerInterface = `<node>
<interface name="com.system76.Scheduler">
  <method name="SetForegroundProcess">
    <arg name="pid" type="u" direction="in"/>
  </method>
</interface>
</node>`;

const SchedulerProxy = Gio.DBusProxy.makeProxyWrapper(SchedulerInterface);

let proxy = null;
let focusSignal = 0;
let lastPid = 0;

export default class Extension {
    enable() {
        try {
            proxy = new SchedulerProxy(
                Gio.DBus.system,
                'com.system76.Scheduler',
                '/com/system76/Scheduler'
            );
        } catch (e) {
            console.error('[zorkiy@toxblh.ru] Failed to connect to system76-scheduler:', e);
            return;
        }

        focusSignal = global.display.connect('focus-window', () => {
            const win = global.display.focus_window;
            if (!win) return;
            const pid = win.get_pid();
            if (pid && pid !== lastPid) {
                lastPid = pid;
                try {
                    proxy.SetForegroundProcessRemote(pid);
                } catch (_) {}
            }
        });

        console.log('[zorkiy@toxblh.ru] enabled');
    }

    disable() {
        if (focusSignal) {
            global.display.disconnect(focusSignal);
            focusSignal = 0;
        }
        proxy = null;
        lastPid = 0;
        console.log('[zorkiy@toxblh.ru] disabled');
    }
}
