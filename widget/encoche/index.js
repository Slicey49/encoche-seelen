// node_modules/@tauri-apps/api/external/tslib/tslib.es6.js
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state == "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state == "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}

// node_modules/@tauri-apps/api/core.js
var _Channel_instances, _Channel_onmessage, _Channel_nextMessageIndex, _Channel_pendingMessages, _Channel_messageEndIndex, _Channel_deliver, _Resource_rid, SERIALIZE_TO_IPC_FN = "__TAURI_TO_IPC_KEY__";
function transformCallback(callback, once2 = !1) {
  return window.__TAURI_INTERNALS__.transformCallback(callback, once2);
}
var Channel = class {
  constructor(onmessage) {
    _Channel_instances.add(this), _Channel_onmessage.set(this, void 0), _Channel_nextMessageIndex.set(this, 0), _Channel_pendingMessages.set(this, []), _Channel_messageEndIndex.set(this, void 0), __classPrivateFieldSet(this, _Channel_onmessage, onmessage || (() => {
    }), "f"), this.id = transformCallback((rawMessage) => {
      let index = rawMessage.index;
      if ("end" in rawMessage) {
        index == __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") ? this.cleanupCallback() : __classPrivateFieldSet(this, _Channel_messageEndIndex, index, "f");
        return;
      }
      let message = rawMessage.message;
      if (index == __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")) {
        for (__classPrivateFieldGet(this, _Channel_instances, "m", _Channel_deliver).call(this, message), __classPrivateFieldSet(this, _Channel_nextMessageIndex, __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") + 1, "f"); __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") in __classPrivateFieldGet(this, _Channel_pendingMessages, "f"); ) {
          let message2 = __classPrivateFieldGet(this, _Channel_pendingMessages, "f")[__classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")];
          __classPrivateFieldGet(this, _Channel_instances, "m", _Channel_deliver).call(this, message2), delete __classPrivateFieldGet(this, _Channel_pendingMessages, "f")[__classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")], __classPrivateFieldSet(this, _Channel_nextMessageIndex, __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") + 1, "f");
        }
        __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") === __classPrivateFieldGet(this, _Channel_messageEndIndex, "f") && this.cleanupCallback();
      } else
        __classPrivateFieldGet(this, _Channel_pendingMessages, "f")[index] = message;
    });
  }
  cleanupCallback() {
    window.__TAURI_INTERNALS__.unregisterCallback(this.id);
  }
  /**
   * The handler called for every message sent by the Rust side of this channel.
   *
   * Assigning a new handler replaces the previous one; messages that arrived
   * before a handler was set are not replayed, so set it (or pass it to the
   * constructor) before sending the channel to the backend.
   */
  set onmessage(handler) {
    __classPrivateFieldSet(this, _Channel_onmessage, handler, "f");
  }
  get onmessage() {
    return __classPrivateFieldGet(this, _Channel_onmessage, "f");
  }
  [(_Channel_onmessage = /* @__PURE__ */ new WeakMap(), _Channel_nextMessageIndex = /* @__PURE__ */ new WeakMap(), _Channel_pendingMessages = /* @__PURE__ */ new WeakMap(), _Channel_messageEndIndex = /* @__PURE__ */ new WeakMap(), _Channel_instances = /* @__PURE__ */ new WeakSet(), _Channel_deliver = function(message) {
    try {
      __classPrivateFieldGet(this, _Channel_onmessage, "f").call(this, message);
    } catch (error) {
      queueMicrotask(() => {
        throw error;
      });
    }
  }, SERIALIZE_TO_IPC_FN)]() {
    return `__CHANNEL__:${this.id}`;
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
};
async function invoke(cmd, args = {}, options) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args, options);
}
function convertFileSrc(filePath, protocol = "asset") {
  return window.__TAURI_INTERNALS__.convertFileSrc(filePath, protocol);
}
var Resource = class {
  get rid() {
    return __classPrivateFieldGet(this, _Resource_rid, "f");
  }
  constructor(rid) {
    _Resource_rid.set(this, void 0), __classPrivateFieldSet(this, _Resource_rid, rid, "f");
  }
  /**
   * Destroys and cleans up this resource from memory.
   * **You should not call any method on this object anymore and should drop any reference to it.**
   *
   * @remarks Uses the `core:resources:allow-close` permission, which is part of
   * the `core:resources:default` permission set enabled by default.
   */
  async close() {
    return invoke("plugin:resources|close", {
      rid: this.rid
    });
  }
  async [(_Resource_rid = /* @__PURE__ */ new WeakMap(), Symbol.asyncDispose)]() {
    await this.close();
  }
};

// node_modules/@tauri-apps/api/event.js
var TauriEvent;
(function(TauriEvent2) {
  TauriEvent2.WINDOW_RESIZED = "tauri://resize", TauriEvent2.WINDOW_MOVED = "tauri://move", TauriEvent2.WINDOW_CLOSE_REQUESTED = "tauri://close-requested", TauriEvent2.WINDOW_DESTROYED = "tauri://destroyed", TauriEvent2.WINDOW_FOCUS = "tauri://focus", TauriEvent2.WINDOW_BLUR = "tauri://blur", TauriEvent2.WINDOW_SCALE_FACTOR_CHANGED = "tauri://scale-change", TauriEvent2.WINDOW_THEME_CHANGED = "tauri://theme-changed", TauriEvent2.WINDOW_CREATED = "tauri://window-created", TauriEvent2.WINDOW_SUSPENDED = "tauri://suspended", TauriEvent2.WINDOW_RESUMED = "tauri://resumed", TauriEvent2.WEBVIEW_CREATED = "tauri://webview-created", TauriEvent2.DRAG_ENTER = "tauri://drag-enter", TauriEvent2.DRAG_OVER = "tauri://drag-over", TauriEvent2.DRAG_DROP = "tauri://drag-drop", TauriEvent2.DRAG_LEAVE = "tauri://drag-leave";
})(TauriEvent || (TauriEvent = {}));
async function _unlisten(event, eventId) {
  window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(event, eventId), await invoke("plugin:event|unlisten", {
    event,
    eventId
  });
}
async function listen(event, handler, options) {
  var _a;
  let target = typeof options?.target == "string" ? { kind: "AnyLabel", label: options.target } : (_a = options?.target) !== null && _a !== void 0 ? _a : { kind: "Any" };
  return invoke("plugin:event|listen", {
    event,
    target,
    handler: transformCallback(handler)
  }).then((eventId) => async () => _unlisten(event, eventId));
}
async function once(event, handler, options) {
  return listen(event, (eventData) => {
    _unlisten(event, eventData.id), handler(eventData);
  }, options);
}
async function emit(event, payload) {
  await invoke("plugin:event|emit", {
    event,
    payload
  });
}
async function emitTo(target, event, payload) {
  await invoke("plugin:event|emit_to", {
    target: typeof target == "string" ? { kind: "AnyLabel", label: target } : target,
    event,
    payload
  });
}

// node_modules/@seelen-ui/lib/dist/esm/gen/handlers/commands.js
var SeelenCommand;
(function(SeelenCommand2) {
  SeelenCommand2.StateGetVirtualDesktops = "get_virtual_desktops", SeelenCommand2.SwitchWorkspace = "switch_workspace", SeelenCommand2.CreateWorkspace = "create_workspace", SeelenCommand2.CreateWorkspaceRow = "create_workspace_row", SeelenCommand2.DestroyWorkspace = "destroy_workspace", SeelenCommand2.RenameWorkspace = "rename_workspace", SeelenCommand2.MoveWindowToWorkspace = "move_window_to_workspace", SeelenCommand2.WallpaperNext = "wallpaper_next", SeelenCommand2.WallpaperPrev = "wallpaper_prev", SeelenCommand2.WallpaperSaveThumbnail = "wallpaper_save_thumbnail", SeelenCommand2.SetAsWallpaper = "set_as_wallpaper", SeelenCommand2.LogFromWebview = "log_from_webview", SeelenCommand2.OpenFile = "open_file", SeelenCommand2.SelectFileOnExplorer = "select_file_on_explorer", SeelenCommand2.Run = "run", SeelenCommand2.AppExit = "app_exit", SeelenCommand2.AppRestart = "app_restart", SeelenCommand2.GetInstallationInformation = "get_installation_information", SeelenCommand2.GetFocusedApp = "get_focused_app", SeelenCommand2.GetMousePosition = "get_mouse_position", SeelenCommand2.GetKeyState = "get_key_state", SeelenCommand2.GetUserEnvs = "get_user_envs", SeelenCommand2.ShowStartMenu = "show_start_menu", SeelenCommand2.GetIcon = "get_icon", SeelenCommand2.ShowDesktop = "show_desktop", SeelenCommand2.RequestToUserInputShortcut = "request_to_user_input_shortcut", SeelenCommand2.CheckForUpdates = "check_for_updates", SeelenCommand2.InstallLastAvailableUpdate = "install_last_available_update", SeelenCommand2.SystemGetMonitors = "get_connected_monitors", SeelenCommand2.SetMonitorHdr = "set_monitor_hdr", SeelenCommand2.SetMonitorBrightness = "set_monitor_brightness", SeelenCommand2.SystemGetColors = "get_system_colors", SeelenCommand2.SystemSetAccentColor = "set_system_accent_color", SeelenCommand2.SystemGetDarkMode = "get_system_dark_mode", SeelenCommand2.SystemSetDarkMode = "set_system_dark_mode", SeelenCommand2.SystemEnumSettings = "enum_system_settings", SeelenCommand2.SystemGetNightLightSettings = "get_system_night_light_settings", SeelenCommand2.SystemGetNightLightEnabled = "get_system_night_light_enabled", SeelenCommand2.SystemSetNightLightEnabled = "set_system_night_light_enabled", SeelenCommand2.SystemSetNightLightColorTemperature = "set_system_night_light_color_temperature", SeelenCommand2.SystemGetLanguages = "get_system_languages", SeelenCommand2.SystemSetKeyboardLayout = "set_system_keyboard_layout", SeelenCommand2.SystemGetImeState = "get_ime_state", SeelenCommand2.RegisterAppBar = "register_app_bar", SeelenCommand2.UnregisterAppBar = "unregister_app_bar", SeelenCommand2.StateGetDefaultSettings = "state_get_default_settings", SeelenCommand2.StateGetDefaultMonitorSettings = "state_get_default_monitor_settings", SeelenCommand2.StateGetDefaultWallpaperSettings = "state_get_default_wallpaper_settings", SeelenCommand2.SetAutoStart = "set_auto_start", SeelenCommand2.GetAutoStartStatus = "get_auto_start_status", SeelenCommand2.RemoveResource = "remove_resource", SeelenCommand2.StateGetWegItems = "state_get_weg_items", SeelenCommand2.StateWriteWegItems = "state_write_weg_items", SeelenCommand2.StateGetToolbarItems = "state_get_toolbar_items", SeelenCommand2.StateWriteToolbarItems = "state_write_toolbar_items", SeelenCommand2.StateGetSettings = "state_get_settings", SeelenCommand2.StateWriteSettings = "state_write_settings", SeelenCommand2.StateGetSettingsByApp = "state_get_settings_by_app", SeelenCommand2.StateGetThemes = "state_get_themes", SeelenCommand2.StateGetPlugins = "state_get_plugins", SeelenCommand2.StateGetWidgets = "state_get_widgets", SeelenCommand2.StateGetIconPacks = "state_get_icon_packs", SeelenCommand2.StateGetWallpapers = "state_get_wallpapers", SeelenCommand2.StateGetSystemShortcuts = "state_get_system_shortcuts", SeelenCommand2.StateSetCustomIconPack = "state_add_icon_to_custom_icon_pack", SeelenCommand2.StateDeleteCachedIcons = "state_delete_cached_icons", SeelenCommand2.RegisterUserCustomAppIcon = "register_user_custom_app_icon", SeelenCommand2.DeleteUserCustomAppIcon = "delete_user_custom_app_icon", SeelenCommand2.StateRequestWallpaperAddition = "state_request_wallpaper_addition", SeelenCommand2.StateGetPerformanceMode = "state_get_performance_mode", SeelenCommand2.StateGetRunningSeasonEvent = "get_running_season_event", SeelenCommand2.DebugGetWidgetsStatuses = "debug_get_widgets_statuses", SeelenCommand2.DebugOpenDevTools = "debug_open_dev_tools", SeelenCommand2.TriggerWidget = "trigger_widget", SeelenCommand2.DismissWidget = "dismiss_widget", SeelenCommand2.TriggerContextMenu = "trigger_context_menu", SeelenCommand2.TriggerDialog = "trigger_dialog", SeelenCommand2.SetCurrentWidgetStatus = "set_current_widget_status", SeelenCommand2.GetSelfWindowId = "get_self_window_handle", SeelenCommand2.NormalizeSelfDevicePixelRatio = "normalize_self_device_pixel_ratio", SeelenCommand2.SetSelfPosition = "set_self_position", SeelenCommand2.SetSelfZOrder = "set_self_z_order", SeelenCommand2.RequestFocus = "request_focus", SeelenCommand2.WriteFile = "write_data_file", SeelenCommand2.ReadFile = "read_data_file", SeelenCommand2.GetWidgetPermissions = "get_widget_permissions", SeelenCommand2.SetWidgetPermissions = "set_widget_permissions", SeelenCommand2.GetUser = "get_user", SeelenCommand2.GetUserFolderContent = "get_user_folder_content", SeelenCommand2.GetUserAppWindows = "get_user_app_windows", SeelenCommand2.GetUserAppWindowsPreviews = "get_user_app_windows_previews", SeelenCommand2.GetUserAppWindowsColors = "get_user_app_windows_colors", SeelenCommand2.UpdateWindowPreviews = "update_window_previews", SeelenCommand2.ClearWindowPreviews = "clear_window_previews", SeelenCommand2.GetMediaDevices = "get_media_devices", SeelenCommand2.GetMediaSessions = "get_media_sessions", SeelenCommand2.MediaPrev = "media_prev", SeelenCommand2.MediaTogglePlayPause = "media_toggle_play_pause", SeelenCommand2.MediaNext = "media_next", SeelenCommand2.MediaSeek = "media_seek", SeelenCommand2.SetVolumeLevel = "set_volume_level", SeelenCommand2.MediaToggleMute = "media_toggle_mute", SeelenCommand2.MediaSetDefaultDevice = "media_set_default_device", SeelenCommand2.GetMediaWaveform = "get_media_waveform", SeelenCommand2.GetSelfToken = "get_self_token", SeelenCommand2.GetPowerStatus = "get_power_status", SeelenCommand2.GetPowerMode = "get_power_mode", SeelenCommand2.GetBatteries = "get_batteries", SeelenCommand2.LogOut = "log_out", SeelenCommand2.Suspend = "suspend", SeelenCommand2.Hibernate = "hibernate", SeelenCommand2.HasPendingOsUpdates = "has_pending_os_updates", SeelenCommand2.Restart = "restart", SeelenCommand2.Shutdown = "shutdown", SeelenCommand2.Lock = "lock", SeelenCommand2.WegCloseApp = "weg_close_app", SeelenCommand2.WegKillApp = "weg_kill_app", SeelenCommand2.WegToggleWindowState = "weg_toggle_window_state", SeelenCommand2.WegPinItem = "weg_pin_item", SeelenCommand2.WegImportPinnedTaskbarItems = "weg_import_pinned_taskbar_items", SeelenCommand2.GetAppJumpList = "get_app_jump_list", SeelenCommand2.LaunchJumpListEntry = "launch_jump_list_entry", SeelenCommand2.RemoveJumpListEntry = "remove_jump_list_entry", SeelenCommand2.SetJumpListEntryPinned = "set_jump_list_entry_pinned", SeelenCommand2.WmGetRenderTree = "wm_get_render_tree", SeelenCommand2.SetAppWindowsPositions = "set_app_windows_positions", SeelenCommand2.WmSetStackActiveWindow = "wm_set_stack_active_window", SeelenCommand2.WlanScan = "wlan_scan", SeelenCommand2.WlanConnect = "wlan_connect", SeelenCommand2.WlanDisconnect = "wlan_disconnect", SeelenCommand2.WlanForget = "wlan_forget", SeelenCommand2.GetNetworkAdapters = "get_network_adapters", SeelenCommand2.GetNetworkInternetConnection = "get_network_internet_connection", SeelenCommand2.GetNetworkHotspot = "get_network_hotspot", SeelenCommand2.SetNetworkHotspotState = "set_network_hotspot_state", SeelenCommand2.GetSystemTrayIcons = "get_system_tray_icons", SeelenCommand2.SendSystemTrayIconAction = "send_system_tray_icon_action", SeelenCommand2.SetSystemTrayIconPromoted = "set_system_tray_icon_promoted", SeelenCommand2.SetSystemTrayIconsOrder = "set_system_tray_icons_order", SeelenCommand2.GetNotifications = "get_notifications", SeelenCommand2.NotificationsClose = "notifications_close", SeelenCommand2.NotificationsCloseAll = "notifications_close_all", SeelenCommand2.ActivateNotification = "activate_notification", SeelenCommand2.GetRadios = "get_radios", SeelenCommand2.SetRadioState = "set_radios_state", SeelenCommand2.GetSystemDisks = "get_system_disks", SeelenCommand2.GetSystemNetwork = "get_system_network", SeelenCommand2.GetSystemMemory = "get_system_memory", SeelenCommand2.GetSystemCores = "get_system_cores", SeelenCommand2.GetSystemGpus = "get_system_gpus", SeelenCommand2.GetBluetoothDevices = "get_bluetooth_devices", SeelenCommand2.StartBluetoothScanning = "start_bluetooth_scanning", SeelenCommand2.StopBluetoothScanning = "stop_bluetooth_scanning", SeelenCommand2.RequestPairBluetoothDevice = "request_pair_bluetooth_device", SeelenCommand2.ConfirmBluetoothDevicePairing = "confirm_bluetooth_device_pairing", SeelenCommand2.DisconnectBluetoothDevice = "disconnect_bluetooth_device", SeelenCommand2.ConnectBluetoothDevice = "connect_bluetooth_device", SeelenCommand2.ForgetBluetoothDevice = "forget_bluetooth_device", SeelenCommand2.GetStartMenuItems = "get_start_menu_items", SeelenCommand2.GetNativeStartMenu = "get_native_start_menu", SeelenCommand2.GetTrashBinInfo = "get_trash_bin_info", SeelenCommand2.TrashBinEmpty = "trash_bin_empty", SeelenCommand2.GetSeelenSession = "get_seelen_session", SeelenCommand2.SeelenLogin = "seelen_login", SeelenCommand2.SeelenLogout = "seelen_logout", SeelenCommand2.GetBackupStatus = "get_backup_status", SeelenCommand2.ClipboardGetData = "clipboard_get_data", SeelenCommand2.ClipboardDeleteEntry = "clipboard_delete_entry", SeelenCommand2.ClipboardClearHistory = "clipboard_clear_history", SeelenCommand2.ClipboardSetContent = "clipboard_set_content", SeelenCommand2.ClipboardPaste = "clipboard_paste", SeelenCommand2.ClipboardPinEntry = "clipboard_pin_entry", SeelenCommand2.ClipboardUnpinEntry = "clipboard_unpin_entry", SeelenCommand2.GetFonts = "get_fonts", SeelenCommand2.GetFocusAssist = "get_focus_assist", SeelenCommand2.SetFocusAssist = "set_focus_assist", SeelenCommand2.GetNotificationsMode = "get_notifications_mode", SeelenCommand2.SetNotificationsMode = "set_notifications_mode";
})(SeelenCommand || (SeelenCommand = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/handlers/events.js
var SeelenEvent;
(function(SeelenEvent2) {
  SeelenEvent2.VirtualDesktopsChanged = "virtual-desktops::changed", SeelenEvent2.GlobalFocusChanged = "global-focus-changed", SeelenEvent2.GlobalMouseMove = "global-mouse-move", SeelenEvent2.SystemMonitorsChanged = "system::monitors-changed", SeelenEvent2.SystemLanguagesChanged = "system::languages-changed", SeelenEvent2.SystemImeStateChanged = "system::ime-state-changed", SeelenEvent2.UserChanged = "user-changed", SeelenEvent2.UserFolderChanged = "user::known-folder-changed", SeelenEvent2.UserAppWindowsChanged = "user::windows-changed", SeelenEvent2.UserAppWindowsPreviewsChanged = "user::windows-previews-changed", SeelenEvent2.UserAppWindowsColorsChanged = "user::windows-colors-changed", SeelenEvent2.MediaSessions = "media-sessions", SeelenEvent2.MediaDevices = "media::devices", SeelenEvent2.MediaInputs = "media-inputs", SeelenEvent2.MediaOutputs = "media-outputs", SeelenEvent2.MediaWaveform = "media::waveform", SeelenEvent2.NetworkAdapters = "network-adapters", SeelenEvent2.NetworkInternetConnection = "network-internet-connection", SeelenEvent2.NetworkWlanScanned = "wlan-scanned", SeelenEvent2.NetworkHotspotChanged = "network-hotspot-changed", SeelenEvent2.PowerStatus = "power-status", SeelenEvent2.PowerMode = "power-mode", SeelenEvent2.BatteriesStatus = "batteries-status", SeelenEvent2.ColorsChanged = "colors-changed", SeelenEvent2.DarkModeChanged = "dark-mode-changed", SeelenEvent2.SystemFontsChanged = "system::fonts-changed", SeelenEvent2.WMSetReservation = "wm::set-reservation", SeelenEvent2.WMForceRetiling = "wm::force-retiling", SeelenEvent2.WMTreeChanged = "wm::tree-changed", SeelenEvent2.StateSettingsChanged = "settings-changed", SeelenEvent2.StateThemesChanged = "themes", SeelenEvent2.StateIconPacksChanged = "icon-packs", SeelenEvent2.StatePluginsChanged = "plugins-changed", SeelenEvent2.StateWidgetsChanged = "widgets-changed", SeelenEvent2.WidgetPermissionsChanged = "widget::permissions-changed", SeelenEvent2.StateWallpapersChanged = "UserResources::wallpapers-changed", SeelenEvent2.StateRunningSeasonEventChanged = "season-event::running-changed", SeelenEvent2.SystemTrayChanged = "system-tray::changed", SeelenEvent2.StatePerformanceModeChanged = "state::performance-mode-changed", SeelenEvent2.WidgetTriggered = "widget::triggered", SeelenEvent2.WidgetDismissed = "widget::dismissed", SeelenEvent2.RadiosChanged = "radio::changed", SeelenEvent2.SystemDisksChanged = "system::disks-changed", SeelenEvent2.SystemNetworkChanged = "system::network-changed", SeelenEvent2.SystemMemoryChanged = "system::memory-changed", SeelenEvent2.SystemCoresChanged = "system::cores-changed", SeelenEvent2.SystemGpusChanged = "system::gpus-changed", SeelenEvent2.BluetoothDevicesChanged = "bluetooth-devices-changed", SeelenEvent2.StartMenuItemsChanged = "start-menu::items-changed", SeelenEvent2.WegAddItem = "weg::add-item", SeelenEvent2.WegItemsChanged = "weg::items-changed", SeelenEvent2.JumpListsChanged = "jump-lists::changed", SeelenEvent2.TrashBinChanged = "trash-bin::changed", SeelenEvent2.SeelenSessionChanged = "session::changed", SeelenEvent2.SeelenBackupStatusChanged = "backup::status-changed", SeelenEvent2.ClipboardDataChanged = "clipboard::data-changed", SeelenEvent2.FocusAssistChanged = "focus-assist::changed", SeelenEvent2.NotificationsModeChanged = "notifications::mode-changed", SeelenEvent2.Notifications = "notifications", SeelenEvent2.PluginEnabled = "plugin::enabled", SeelenEvent2.ShortcutsPaused = "shortcuts::paused", SeelenEvent2.WidgetDebugInfoChanged = "widget::debug-info-changed";
})(SeelenEvent || (SeelenEvent = {}));

// node_modules/@seelen-ui/lib/dist/esm/src/handlers/events_channel.js
var RECONNECT_MIN_DELAY_MS = 250, RECONNECT_MAX_DELAY_MS = 5e3, GLOBAL_KEY = Symbol.for("@seelen-ui/lib/events-channel"), EventsChannel = class {
  #socket = null;
  #connecting = !1;
  #credentials = null;
  #reconnectDelay = RECONNECT_MIN_DELAY_MS;
  #reconnectTimer = null;
  #nextListenerId = 1;
  /** event -> listener id -> callback */
  #listeners = /* @__PURE__ */ new Map();
  /** event -> server side subscription */
  #subscriptions = /* @__PURE__ */ new Map();
  /**
   * event -> resolvers waiting for an ack, in sending order.
   * The server acks in the same order it receives the subscriptions.
   */
  #pendingAcks = /* @__PURE__ */ new Map();
  async subscribe(event, cb) {
    let listeners = this.#listeners.get(event);
    listeners || (listeners = /* @__PURE__ */ new Map(), this.#listeners.set(event, listeners));
    let id = this.#nextListenerId++;
    listeners.set(id, cb);
    let subscription = this.#subscriptions.get(event);
    return subscription || (subscription = createSubscription(), this.#subscriptions.set(event, subscription), this.#requestSubscription(event, subscription), this.#connect()), await subscription.ready, () => this.#unsubscribe(event, id);
  }
  #unsubscribe(event, id) {
    let listeners = this.#listeners.get(event);
    !listeners?.delete(id) || listeners.size > 0 || (this.#listeners.delete(event), this.#subscriptions.delete(event), this.#send({ type: "unsubscribe", event }));
  }
  /** Sends the subscription if connected, otherwise it is sent on (re)connection. */
  #requestSubscription(event, subscription) {
    if (this.#send({ type: "subscribe", event })) {
      let queue = this.#pendingAcks.get(event);
      queue || (queue = [], this.#pendingAcks.set(event, queue)), queue.push(subscription.resolve);
    }
  }
  #send(message) {
    return this.#socket?.readyState !== WebSocket.OPEN ? !1 : (this.#socket.send(JSON.stringify(message)), !0);
  }
  async #connect() {
    if (!(this.#socket || this.#connecting)) {
      this.#connecting = !0;
      try {
        this.#credentials ??= invoke(SeelenCommand.GetSelfToken);
        let { token, endpoint } = await this.#credentials, socket = new WebSocket(`${endpoint}?token=${encodeURIComponent(token)}`);
        socket.onopen = () => this.#onOpen(), socket.onmessage = (e) => this.#onMessage(e.data), socket.onclose = () => this.#onClose(socket), this.#socket = socket;
      } catch (error) {
        console.error("Failed to connect to the events channel:", error), this.#credentials = null, this.#onConnectionLost();
      } finally {
        this.#connecting = !1;
      }
    }
  }
  #onOpen() {
    this.#reconnectDelay = RECONNECT_MIN_DELAY_MS;
    for (let [event, subscription] of this.#subscriptions)
      this.#requestSubscription(event, subscription);
  }
  #onMessage(data) {
    let message;
    try {
      message = JSON.parse(data);
    } catch {
      return;
    }
    if (message.type === "ack") {
      this.#pendingAcks.get(message.event)?.shift()?.();
      return;
    }
    let listeners = this.#listeners.get(message.event);
    if (listeners)
      for (let [id, cb] of listeners)
        try {
          cb({ event: message.event, id, payload: message.payload });
        } catch (error) {
          console.error(`Error on listener of ${message.event}:`, error);
        }
  }
  #onClose(socket) {
    this.#socket === socket && (this.#socket = null, this.#onConnectionLost());
  }
  #onConnectionLost() {
    this.#pendingAcks.clear();
    for (let subscription of this.#subscriptions.values())
      subscription.resolve();
    this.#listeners.size === 0 || this.#reconnectTimer || (this.#reconnectTimer = setTimeout(() => {
      this.#reconnectTimer = null, this.#connect();
    }, this.#reconnectDelay), this.#reconnectDelay = Math.min(this.#reconnectDelay * 2, RECONNECT_MAX_DELAY_MS));
  }
};
function createSubscription() {
  let resolve;
  return { ready: new Promise((r) => resolve = r), resolve };
}
function getEventsChannel() {
  let global = globalThis;
  return global[GLOBAL_KEY] ??= new EventsChannel();
}

// node_modules/@seelen-ui/lib/dist/esm/src/handlers/mod.js
function invoke2(...args) {
  let [command, commandArgs] = args;
  return invoke(command, commandArgs);
}
function subscribe(event, cb) {
  return getEventsChannel().subscribe(event, cb);
}

// node_modules/@seelen-ui/lib/dist/esm/src/utils/State.js
async function newFromInvoke(Class, command, args) {
  return new Class(await invoke(command, args));
}
function newOnEvent(cb, Class, event, options) {
  return listen(event, (eventData) => {
    cb(new Class(eventData.payload));
  }, options);
}

// node_modules/@seelen-ui/lib/dist/esm/gen/types/AdapterStatus.js
var AdapterStatus;
(function(AdapterStatus2) {
  AdapterStatus2.up = "up", AdapterStatus2.down = "down";
})(AdapterStatus || (AdapterStatus = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/Alignment.js
var Alignment;
(function(Alignment2) {
  Alignment2.Start = "Start", Alignment2.Center = "Center", Alignment2.End = "End";
})(Alignment || (Alignment = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/AppBarEdge.js
var AppBarEdge;
(function(AppBarEdge2) {
  AppBarEdge2.Top = "Top", AppBarEdge2.Left = "Left", AppBarEdge2.Bottom = "Bottom", AppBarEdge2.Right = "Right";
})(AppBarEdge || (AppBarEdge = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/AppExtraFlag.js
var AppExtraFlag;
(function(AppExtraFlag2) {
  AppExtraFlag2.NoInteractive = "NoInteractive", AppExtraFlag2.WmFloat = "WmFloat", AppExtraFlag2.WmForce = "WmForce", AppExtraFlag2.WmUnmanage = "WmUnmanage", AppExtraFlag2.VdPinned = "VdPinned", AppExtraFlag2.Unknown = "Unknown";
})(AppExtraFlag || (AppExtraFlag = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/AppIdentifierType.js
var AppIdentifierType;
(function(AppIdentifierType2) {
  AppIdentifierType2.Exe = "Exe", AppIdentifierType2.Class = "Class", AppIdentifierType2.Title = "Title", AppIdentifierType2.Path = "Path";
})(AppIdentifierType || (AppIdentifierType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/BadgeGlyph.js
var BadgeGlyph;
(function(BadgeGlyph2) {
  BadgeGlyph2.None = "None", BadgeGlyph2.Activity = "Activity", BadgeGlyph2.Alarm = "Alarm", BadgeGlyph2.Alert = "Alert", BadgeGlyph2.Attention = "Attention", BadgeGlyph2.Available = "Available", BadgeGlyph2.Away = "Away", BadgeGlyph2.Busy = "Busy", BadgeGlyph2.Error = "Error", BadgeGlyph2.NewMessage = "NewMessage", BadgeGlyph2.Paused = "Paused", BadgeGlyph2.Playing = "Playing", BadgeGlyph2.Unavailable = "Unavailable", BadgeGlyph2.Unknown = "Unknown";
})(BadgeGlyph || (BadgeGlyph = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/CanvasSize.js
var CanvasSize;
(function(CanvasSize2) {
  CanvasSize2.Small = "Small", CanvasSize2.Medium = "Medium", CanvasSize2.Large = "Large";
})(CanvasSize || (CanvasSize = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/Comparator.js
var Comparator;
(function(Comparator2) {
  Comparator2.eq = "eq", Comparator2.ne = "ne", Comparator2.lt = "lt", Comparator2.le = "le", Comparator2.gt = "gt", Comparator2.ge = "ge";
})(Comparator || (Comparator = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/FancyToolbarSide.js
var FancyToolbarSide;
(function(FancyToolbarSide2) {
  FancyToolbarSide2.Top = "Top", FancyToolbarSide2.Bottom = "Bottom";
})(FancyToolbarSide || (FancyToolbarSide = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/FolderType.js
var FolderType;
(function(FolderType2) {
  FolderType2.Recent = "Recent", FolderType2.Desktop = "Desktop", FolderType2.Downloads = "Downloads", FolderType2.Documents = "Documents", FolderType2.Music = "Music", FolderType2.Pictures = "Pictures", FolderType2.Videos = "Videos";
})(FolderType || (FolderType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/HideMode.js
var HideMode;
(function(HideMode2) {
  HideMode2.Never = "Never", HideMode2.Always = "Always", HideMode2.OnOverlap = "OnOverlap";
})(HideMode || (HideMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/HotspotState.js
var HotspotState;
(function(HotspotState2) {
  HotspotState2.unknown = "unknown", HotspotState2.on = "on", HotspotState2.off = "off", HotspotState2.inTransition = "inTransition";
})(HotspotState || (HotspotState = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/JumpListCategoryKind.js
var JumpListCategoryKind;
(function(JumpListCategoryKind2) {
  JumpListCategoryKind2.Pinned = "Pinned", JumpListCategoryKind2.Recent = "Recent", JumpListCategoryKind2.Frequent = "Frequent", JumpListCategoryKind2.Tasks = "Tasks", JumpListCategoryKind2.Custom = "Custom";
})(JumpListCategoryKind || (JumpListCategoryKind = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/MatchingStrategy.js
var MatchingStrategy;
(function(MatchingStrategy2) {
  MatchingStrategy2.Equals = "Equals", MatchingStrategy2.StartsWith = "StartsWith", MatchingStrategy2.EndsWith = "EndsWith", MatchingStrategy2.Contains = "Contains", MatchingStrategy2.Regex = "Regex";
})(MatchingStrategy || (MatchingStrategy = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/MediaDeviceType.js
var MediaDeviceType;
(function(MediaDeviceType2) {
  MediaDeviceType2.input = "input", MediaDeviceType2.output = "output";
})(MediaDeviceType || (MediaDeviceType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/MixBlendMode.js
var MixBlendMode;
(function(MixBlendMode2) {
  MixBlendMode2.normal = "normal", MixBlendMode2.multiply = "multiply", MixBlendMode2.screen = "screen", MixBlendMode2.overlay = "overlay", MixBlendMode2.darken = "darken", MixBlendMode2.lighten = "lighten", MixBlendMode2["color-dodge"] = "color-dodge", MixBlendMode2["color-burn"] = "color-burn", MixBlendMode2["hard-light"] = "hard-light", MixBlendMode2["soft-light"] = "soft-light", MixBlendMode2.difference = "difference", MixBlendMode2.exclusion = "exclusion", MixBlendMode2.hue = "hue", MixBlendMode2.saturation = "saturation", MixBlendMode2.color = "color", MixBlendMode2.luminosity = "luminosity", MixBlendMode2["plus-darker"] = "plus-darker", MixBlendMode2["plus-lighter"] = "plus-lighter";
})(MixBlendMode || (MixBlendMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/MultimonitorBehaviour.js
var MultimonitorBehaviour;
(function(MultimonitorBehaviour2) {
  MultimonitorBehaviour2.PerMonitor = "PerMonitor", MultimonitorBehaviour2.Extend = "Extend";
})(MultimonitorBehaviour || (MultimonitorBehaviour = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/NotificationsMode.js
var NotificationsMode;
(function(NotificationsMode2) {
  NotificationsMode2.All = "All", NotificationsMode2.PriorityOnly = "PriorityOnly", NotificationsMode2.AlarmsOnly = "AlarmsOnly";
})(NotificationsMode || (NotificationsMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ObjectFit.js
var ObjectFit;
(function(ObjectFit2) {
  ObjectFit2.fill = "fill", ObjectFit2.contain = "contain", ObjectFit2.cover = "cover";
})(ObjectFit || (ObjectFit = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ObjectPosition.js
var ObjectPosition;
(function(ObjectPosition2) {
  ObjectPosition2.top = "top", ObjectPosition2.center = "center", ObjectPosition2.bottom = "bottom", ObjectPosition2.left = "left", ObjectPosition2.right = "right";
})(ObjectPosition || (ObjectPosition = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/OldWegItemSubtype.js
var OldWegItemSubtype;
(function(OldWegItemSubtype2) {
  OldWegItemSubtype2.File = "File", OldWegItemSubtype2.Folder = "Folder", OldWegItemSubtype2.App = "App", OldWegItemSubtype2.UnknownV2_1_6 = "UnknownV2_1_6";
})(OldWegItemSubtype || (OldWegItemSubtype = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/Operand.js
var Operand;
(function(Operand2) {
  Operand2["tiling-windows"] = "tiling-windows", Operand2["is-reindexing"] = "is-reindexing";
})(Operand || (Operand = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/PerformanceMode.js
var PerformanceMode;
(function(PerformanceMode2) {
  PerformanceMode2.Disabled = "Disabled", PerformanceMode2.Minimal = "Minimal", PerformanceMode2.Extreme = "Extreme";
})(PerformanceMode || (PerformanceMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/PlaybackSpeed.js
var PlaybackSpeed;
(function(PlaybackSpeed2) {
  PlaybackSpeed2.xDot25 = "xDot25", PlaybackSpeed2.xDot5 = "xDot5", PlaybackSpeed2.xDot75 = "xDot75", PlaybackSpeed2.x1 = "x1", PlaybackSpeed2.x1Dot25 = "x1Dot25", PlaybackSpeed2.x1Dot5 = "x1Dot5", PlaybackSpeed2.x1Dot75 = "x1Dot75", PlaybackSpeed2.x2 = "x2";
})(PlaybackSpeed || (PlaybackSpeed = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/PowerMode.js
var PowerMode;
(function(PowerMode2) {
  PowerMode2.BatterySaver = "BatterySaver", PowerMode2.BetterBattery = "BetterBattery", PowerMode2.Balanced = "Balanced", PowerMode2.HighPerformance = "HighPerformance", PowerMode2.MaxPerformance = "MaxPerformance", PowerMode2.GameMode = "GameMode", PowerMode2.MixedReality = "MixedReality", PowerMode2.Unknown = "Unknown";
})(PowerMode || (PowerMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/RadioDeviceKind.js
var RadioDeviceKind;
(function(RadioDeviceKind2) {
  RadioDeviceKind2.Other = "Other", RadioDeviceKind2.WiFi = "WiFi", RadioDeviceKind2.MobileBroadband = "MobileBroadband", RadioDeviceKind2.Bluetooth = "Bluetooth", RadioDeviceKind2.FM = "FM";
})(RadioDeviceKind || (RadioDeviceKind = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ResourceAttribute.js
var ResourceAttribute;
(function(ResourceAttribute2) {
  ResourceAttribute2.NotWorking = "NotWorking", ResourceAttribute2.StaffLiked = "StaffLiked", ResourceAttribute2.Promoted = "Promoted";
})(ResourceAttribute || (ResourceAttribute = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ResourceKind.js
var ResourceKind;
(function(ResourceKind2) {
  ResourceKind2.Theme = "Theme", ResourceKind2.IconPack = "IconPack", ResourceKind2.Widget = "Widget", ResourceKind2.Plugin = "Plugin", ResourceKind2.Wallpaper = "Wallpaper", ResourceKind2.SoundPack = "SoundPack";
})(ResourceKind || (ResourceKind = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ResourceStatus.js
var ResourceStatus;
(function(ResourceStatus2) {
  ResourceStatus2.Draft = "Draft", ResourceStatus2.Reviewing = "Reviewing", ResourceStatus2.Rejected = "Rejected", ResourceStatus2.Published = "Published", ResourceStatus2.Deleted = "Deleted";
})(ResourceStatus || (ResourceStatus = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/SeelenWegMode.js
var SeelenWegMode;
(function(SeelenWegMode2) {
  SeelenWegMode2.FullWidth = "FullWidth", SeelenWegMode2.MinContent = "MinContent";
})(SeelenWegMode || (SeelenWegMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/SeelenWegSide.js
var SeelenWegSide;
(function(SeelenWegSide2) {
  SeelenWegSide2.Left = "Left", SeelenWegSide2.Right = "Right", SeelenWegSide2.Top = "Top", SeelenWegSide2.Bottom = "Bottom";
})(SeelenWegSide || (SeelenWegSide = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/StartOfWeek.js
var StartOfWeek;
(function(StartOfWeek2) {
  StartOfWeek2.Monday = "Monday", StartOfWeek2.Sunday = "Sunday", StartOfWeek2.Saturday = "Saturday";
})(StartOfWeek || (StartOfWeek = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/SystemSettingKind.js
var SystemSettingKind;
(function(SystemSettingKind2) {
  SystemSettingKind2.Settings = "Settings", SystemSettingKind2.ControlPanel = "ControlPanel";
})(SystemSettingKind || (SystemSettingKind = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/SystrayIconAction.js
var SystrayIconAction;
(function(SystrayIconAction2) {
  SystrayIconAction2.HoverEnter = "HoverEnter", SystrayIconAction2.HoverLeave = "HoverLeave", SystrayIconAction2.HoverMove = "HoverMove", SystrayIconAction2.LeftClick = "LeftClick", SystrayIconAction2.RightClick = "RightClick", SystrayIconAction2.MiddleClick = "MiddleClick", SystrayIconAction2.LeftDoubleClick = "LeftDoubleClick";
})(SystrayIconAction || (SystrayIconAction = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastActionActivationType.js
var ToastActionActivationType;
(function(ToastActionActivationType2) {
  ToastActionActivationType2.Foreground = "Foreground", ToastActionActivationType2.Background = "Background", ToastActionActivationType2.Protocol = "Protocol", ToastActionActivationType2.System = "System", ToastActionActivationType2.Unknown = "Unknown";
})(ToastActionActivationType || (ToastActionActivationType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastActionAfterActivationBehavior.js
var ToastActionAfterActivationBehavior;
(function(ToastActionAfterActivationBehavior2) {
  ToastActionAfterActivationBehavior2.Default = "Default", ToastActionAfterActivationBehavior2.PendingUpdate = "PendingUpdate", ToastActionAfterActivationBehavior2.Unknown = "Unknown";
})(ToastActionAfterActivationBehavior || (ToastActionAfterActivationBehavior = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastActionButtonStyle.js
var ToastActionButtonStyle;
(function(ToastActionButtonStyle2) {
  ToastActionButtonStyle2.Sucess = "Sucess", ToastActionButtonStyle2.Critical = "Critical", ToastActionButtonStyle2.Unknown = "Unknown";
})(ToastActionButtonStyle || (ToastActionButtonStyle = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastActionPlacement.js
var ToastActionPlacement;
(function(ToastActionPlacement2) {
  ToastActionPlacement2.ContextMenu = "ContextMenu", ToastActionPlacement2.Unknown = "Unknown";
})(ToastActionPlacement || (ToastActionPlacement = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastDuration.js
var ToastDuration;
(function(ToastDuration2) {
  ToastDuration2.Short = "Short", ToastDuration2.Long = "Long", ToastDuration2.Unknown = "Unknown";
})(ToastDuration || (ToastDuration = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastImageCropType.js
var ToastImageCropType;
(function(ToastImageCropType2) {
  ToastImageCropType2.Circle = "Circle", ToastImageCropType2.Unknown = "Unknown";
})(ToastImageCropType || (ToastImageCropType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastInputType.js
var ToastInputType;
(function(ToastInputType2) {
  ToastInputType2.Text = "Text", ToastInputType2.Selection = "Selection", ToastInputType2.Unknown = "Unknown";
})(ToastInputType || (ToastInputType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ToastTemplateType.js
var ToastTemplateType;
(function(ToastTemplateType2) {
  ToastTemplateType2.ToastImageAndText01 = "ToastImageAndText01", ToastTemplateType2.ToastImageAndText02 = "ToastImageAndText02", ToastTemplateType2.ToastImageAndText03 = "ToastImageAndText03", ToastTemplateType2.ToastImageAndText04 = "ToastImageAndText04", ToastTemplateType2.ToastText01 = "ToastText01", ToastTemplateType2.ToastText02 = "ToastText02", ToastTemplateType2.ToastText03 = "ToastText03", ToastTemplateType2.ToastText04 = "ToastText04", ToastTemplateType2.ToastGeneric = "ToastGeneric", ToastTemplateType2.Unknown = "Unknown";
})(ToastTemplateType || (ToastTemplateType = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/TriggerSource.js
var TriggerSource;
(function(TriggerSource2) {
  TriggerSource2.Click = "Click", TriggerSource2.Hover = "Hover";
})(TriggerSource || (TriggerSource = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/TwmNodeKind.js
var TwmNodeKind;
(function(TwmNodeKind2) {
  TwmNodeKind2.Leaf = "Leaf", TwmNodeKind2.Stack = "Stack", TwmNodeKind2.Vertical = "Vertical", TwmNodeKind2.Horizontal = "Horizontal";
})(TwmNodeKind || (TwmNodeKind = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/TwmNodeLifetime.js
var TwmNodeLifetime;
(function(TwmNodeLifetime2) {
  TwmNodeLifetime2.Temporal = "Temporal", TwmNodeLifetime2.Permanent = "Permanent";
})(TwmNodeLifetime || (TwmNodeLifetime = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/TwmReservation.js
var TwmReservation;
(function(TwmReservation2) {
  TwmReservation2.Left = "Left", TwmReservation2.Right = "Right", TwmReservation2.Top = "Top", TwmReservation2.Bottom = "Bottom", TwmReservation2.Stack = "Stack", TwmReservation2.Float = "Float";
})(TwmReservation || (TwmReservation = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/TwmStackPolicy.js
var TwmStackPolicy;
(function(TwmStackPolicy2) {
  TwmStackPolicy2.Manual = "Manual", TwmStackPolicy2.AutoWhenOverflow = "AutoWhenOverflow", TwmStackPolicy2.Auto = "Auto";
})(TwmStackPolicy || (TwmStackPolicy = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/UpdateChannel.js
var UpdateChannel;
(function(UpdateChannel2) {
  UpdateChannel2.Release = "Release", UpdateChannel2.Beta = "Beta", UpdateChannel2.Nightly = "Nightly";
})(UpdateChannel || (UpdateChannel = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WallpaperKind.js
var WallpaperKind;
(function(WallpaperKind2) {
  WallpaperKind2.Image = "Image", WallpaperKind2.Video = "Video", WallpaperKind2.Layered = "Layered", WallpaperKind2.MediaPlayer = "MediaPlayer", WallpaperKind2.Unsupported = "Unsupported";
})(WallpaperKind || (WallpaperKind = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WegAttentionReveal.js
var WegAttentionReveal;
(function(WegAttentionReveal2) {
  WegAttentionReveal2.Never = "Never", WegAttentionReveal2.WhileFlashing = "WhileFlashing", WegAttentionReveal2.UntilActivated = "UntilActivated";
})(WegAttentionReveal || (WegAttentionReveal = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WegMiddleClickAction.js
var WegMiddleClickAction;
(function(WegMiddleClickAction2) {
  WegMiddleClickAction2.CloseApp = "CloseApp", WegMiddleClickAction2.OpenNewInstance = "OpenNewInstance";
})(WegMiddleClickAction || (WegMiddleClickAction = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WegPinnedItemsVisibility.js
var WegPinnedItemsVisibility;
(function(WegPinnedItemsVisibility2) {
  WegPinnedItemsVisibility2.Always = "Always", WegPinnedItemsVisibility2.WhenPrimary = "WhenPrimary";
})(WegPinnedItemsVisibility || (WegPinnedItemsVisibility = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WegTemporalItemsVisibility.js
var WegTemporalItemsVisibility;
(function(WegTemporalItemsVisibility2) {
  WegTemporalItemsVisibility2.All = "All", WegTemporalItemsVisibility2.OnMonitor = "OnMonitor", WegTemporalItemsVisibility2.OnWorkspace = "OnWorkspace";
})(WegTemporalItemsVisibility || (WegTemporalItemsVisibility = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WidgetInstanceMode.js
var WidgetInstanceMode;
(function(WidgetInstanceMode2) {
  WidgetInstanceMode2.Single = "Single", WidgetInstanceMode2.Multiple = "Multiple", WidgetInstanceMode2.ReplicaByMonitor = "ReplicaByMonitor";
})(WidgetInstanceMode || (WidgetInstanceMode = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WidgetLoader.js
var WidgetLoader;
(function(WidgetLoader2) {
  WidgetLoader2.Legacy = "Legacy", WidgetLoader2.InternalReact = "InternalReact", WidgetLoader2.Internal = "Internal", WidgetLoader2.ThirdParty = "ThirdParty";
})(WidgetLoader || (WidgetLoader = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WidgetPreset.js
var WidgetPreset;
(function(WidgetPreset2) {
  WidgetPreset2.None = "None", WidgetPreset2.Desktop = "Desktop", WidgetPreset2.Overlay = "Overlay", WidgetPreset2.Popup = "Popup";
})(WidgetPreset || (WidgetPreset = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WidgetSelectSource.js
var WidgetSelectSource;
(function(WidgetSelectSource2) {
  WidgetSelectSource2.Plugins = "Plugins", WidgetSelectSource2.Wallpapers = "Wallpapers";
})(WidgetSelectSource || (WidgetSelectSource = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WidgetSelectSubtype.js
var WidgetSelectSubtype;
(function(WidgetSelectSubtype2) {
  WidgetSelectSubtype2.List = "List", WidgetSelectSubtype2.Inline = "Inline";
})(WidgetSelectSubtype || (WidgetSelectSubtype = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WidgetStatus.js
var WidgetStatus;
(function(WidgetStatus2) {
  WidgetStatus2.Pending = "Pending", WidgetStatus2.Creating = "Creating", WidgetStatus2.Mounting = "Mounting", WidgetStatus2.Ready = "Ready", WidgetStatus2.CrashedOnCreation = "CrashedOnCreation", WidgetStatus2.Restarting = "Restarting";
})(WidgetStatus || (WidgetStatus = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WindowAttention.js
var WindowAttention;
(function(WindowAttention2) {
  WindowAttention2.None = "None", WindowAttention2.Flashing = "Flashing", WindowAttention2.Highlighted = "Highlighted";
})(WindowAttention || (WindowAttention = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WmDragBehavior.js
var WmDragBehavior;
(function(WmDragBehavior2) {
  WmDragBehavior2.Sort = "Sort", WmDragBehavior2.Swap = "Swap";
})(WmDragBehavior || (WmDragBehavior = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/WmStackBarVisibility.js
var WmStackBarVisibility;
(function(WmStackBarVisibility2) {
  WmStackBarVisibility2.Always = "Always", WmStackBarVisibility2.AsNeeded = "AsNeeded";
})(WmStackBarVisibility || (WmStackBarVisibility = {}));

// node_modules/@seelen-ui/lib/dist/esm/gen/types/ZOrder.js
var ZOrder;
(function(ZOrder2) {
  ZOrder2.TopMost = "TopMost", ZOrder2.NoTopMost = "NoTopMost", ZOrder2.Top = "Top", ZOrder2.Bottom = "Bottom";
})(ZOrder || (ZOrder = {}));

// node_modules/@seelen-ui/lib/dist/esm/src/utils/async.js
function debounce(fn, delay) {
  let timeout = null, lastArgs = null, debounced = (...args) => {
    lastArgs = args, timeout && clearTimeout(timeout), timeout = setTimeout(() => {
      lastArgs && (fn(...lastArgs), lastArgs = null), timeout = null;
    }, delay);
  };
  return debounced.cancel = () => {
    timeout && (clearTimeout(timeout), timeout = null), lastArgs = null;
  }, debounced.flush = () => {
    timeout && (clearTimeout(timeout), timeout = null), lastArgs && (fn(...lastArgs), lastArgs = null);
  }, debounced.pending = () => timeout !== null, debounced;
}
var Mutex = class {
  _rawValue;
  constructor(_rawValue) {
    this._rawValue = _rawValue;
  }
  lock = null;
  async acquire() {
    for (; this.lock; )
      await this.lock.__promise;
    let __resolve, __reject, __promise = new Promise((resolve, reject) => {
      __resolve = resolve, __reject = reject;
    });
    return this.lock = {
      __promise,
      __resolve,
      __reject
    }, new Guard(this._rawValue, () => {
      this.lock = null, __resolve();
    });
  }
  async runExclusive(fn) {
    let guard = await this.acquire();
    try {
      return await fn(guard.value);
    } finally {
      guard.release();
    }
  }
}, Guard = class {
  value;
  release;
  constructor(value, release) {
    this.value = value, this.release = release;
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/positioning.js
var monitors = {
  value: []
};
async function initMonitorsState() {
  monitors.value = await invoke2(SeelenCommand.SystemGetMonitors), subscribe(SeelenEvent.SystemMonitorsChanged, ({ payload }) => {
    monitors.value = payload;
  });
}
function monitorFromPoint(x, y) {
  return monitors.value.find((m) => m.rect.left <= x && x < m.rect.right && m.rect.top <= y && y < m.rect.bottom);
}
function primaryMonitor() {
  return monitors.value.find((m) => m.isPrimary);
}
function adjustPositionByPlacement({ frame: { x, y, width, height }, originX, originY }) {
  originX === Alignment.Center ? x -= width / 2 : originX === Alignment.End && (x -= width), originY === Alignment.Center ? y -= height / 2 : originY === Alignment.End && (y -= height);
  let newFrame = fitIntoMonitor({ x, y, width, height });
  return {
    x: Math.round(newFrame.x),
    y: Math.round(newFrame.y),
    width: Math.round(newFrame.width),
    height: Math.round(newFrame.height)
  };
}
function fitIntoMonitor({ x, y, width, height }) {
  let monitor2 = monitorFromPoint(Math.round(x), Math.round(y)) || primaryMonitor();
  if (monitor2) {
    width = Math.min(width, monitor2.rect.right - monitor2.rect.left), height = Math.min(height, monitor2.rect.bottom - monitor2.rect.top);
    let x2 = x + width, y2 = y + height;
    x < monitor2.rect.left && (x = monitor2.rect.left), y < monitor2.rect.top && (y = monitor2.rect.top), x2 > monitor2.rect.right && (x = monitor2.rect.right - width), y2 > monitor2.rect.bottom && (y = monitor2.rect.bottom - height);
  }
  return {
    x,
    y,
    width,
    height
  };
}

// node_modules/@seelen-ui/lib/dist/esm/src/utils/DOM.js
var RuntimeStyleSheet = class {
  #element;
  #variables = [];
  #styles = [];
  constructor(styleId) {
    let styleElement = document.getElementById(styleId);
    styleElement || (styleElement = document.createElement("style"), styleElement.id = styleId, document.head.appendChild(styleElement)), this.#element = styleElement;
  }
  addVariable(key, value) {
    this.#variables.push([key, value]);
  }
  addStyle(style) {
    this.#styles.push(style);
  }
  clear() {
    this.#variables = [], this.#styles = [];
  }
  applyToDocument() {
    let vars = this.#variables.map(([key, value]) => `${key}: ${value};`).join(`
`);
    this.#element.textContent = `:root {
${vars}
}

`, this.#element.textContent += this.#styles.join(`

/* -=-=-=-=-=-=-=-=- */

`);
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/system_state/ui_colors.js
var UIColors = class {
  inner;
  constructor(inner) {
    this.inner = inner;
  }
  static getAsync() {
    return newFromInvoke(this, SeelenCommand.SystemGetColors);
  }
  static onChange(cb) {
    return newOnEvent(cb, this, SeelenEvent.ColorsChanged);
  }
  setAsCssVariables() {
    let oldStyles = new RuntimeStyleSheet("@deprecated/system-colors"), newStyles = new RuntimeStyleSheet("@runtime/system-colors");
    for (let [key, _color] of Object.entries(this.inner)) {
      let color = new Color(_color), { r, g, b } = _color, name = key.replace("_", "-");
      oldStyles.addVariable(`--config-${name}-color`, color.toHexString()), oldStyles.addVariable(`--config-${name}-color-rgb`, `${r}, ${g}, ${b}`), name.startsWith("accent") && newStyles.addVariable(`--system-${name}-color`, color.toHexString());
    }
    oldStyles.applyToDocument(), newStyles.applyToDocument();
  }
}, Color = class _Color {
  constructor(obj) {
    this.r = obj.r, this.g = obj.g, this.b = obj.b, this.a = obj.a;
  }
  /** generates a random solid color */
  static random() {
    return new _Color({
      r: Math.floor(Math.random() * 255),
      g: Math.floor(Math.random() * 255),
      b: Math.floor(Math.random() * 255),
      a: 255
    });
  }
  static fromHex(hex) {
    hex.startsWith("#") && (hex = hex.slice(1)), hex.length === 3 && (hex = hex.split("").map((char) => `${char}${char}`).join("")), hex.length === 6 && (hex = hex.padStart(8, "f"));
    let color = parseInt(hex.replace("#", ""), 16);
    return new _Color({
      r: color >> 24 & 255,
      g: color >> 16 & 255,
      b: color >> 8 & 255,
      a: color & 255
    });
  }
  toHexString() {
    return "#" + this.r.toString(16).padStart(2, "0") + this.g.toString(16).padStart(2, "0") + this.b.toString(16).padStart(2, "0") + (this.a === 255 ? "" : this.a.toString(16).padStart(2, "0"));
  }
  getRuntimeStyleSheet() {
    let styleId = "slu-lib-runtime-color-variables", styleElement = document.getElementById(styleId);
    return styleElement || (styleElement = document.createElement("style"), styleElement.id = styleId, styleElement.textContent = `:root {
}`, document.head.appendChild(styleElement)), styleElement;
  }
  insertIntoStyleSheet(obj) {
    let sheet = this.getRuntimeStyleSheet(), lines = sheet.textContent.split(`
`);
    lines.pop();
    for (let [key, value] of Object.entries(obj)) {
      let old = lines.findIndex((line) => line.startsWith(key));
      old !== -1 ? lines[old] = `${key}: ${value};` : lines.push(`${key}: ${value};`);
    }
    lines.push("}"), sheet.textContent = lines.join(`
`);
  }
  /**
   * @param name the name of the color
   * the name will be parsed to lower kebab case and remove non-alphanumeric characters
   * this will create some css variables as:\
   * `--color-{name}` -> #RRGGBBAA\
   */
  setAsCssVariable(name) {
    let parsedName = name.replace("_", "-").replace(/[^a-zA-Z0-9\-]/g, "").toLowerCase();
    this.insertIntoStyleSheet({
      [`--color-${parsedName}`]: this.toHexString()
    });
  }
  /**
   * https://stackoverflow.com/questions/596216/formula-to-determine-perceived-brightness-of-rgb-color
   *
   * @param accuracy if true will use an expensive but more accurate algorithm
   * @returns a number between 0 and 255
   */
  calcLuminance(accuracy) {
    if (accuracy) {
      let gR = this.r ** 2.2, gG = this.g ** 2.2, gB = this.b ** 2.2;
      return (0.299 * gR + 0.587 * gG + 0.114 * gB) ** (1 / 2.2);
    }
    return 0.2126 * this.r + 0.7152 * this.g + 0.0722 * this.b;
  }
  complementary() {
    return new _Color({
      r: 255 - this.r,
      g: 255 - this.g,
      b: 255 - this.b,
      a: this.a
    });
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/utils/List.js
var List = class {
  inner;
  /**
   * Constructor for the List class.
   * @param inner The internal array that stores the elements.
   * @throws Error if the provided array is not
   */
  constructor(inner) {
    if (this.inner = inner, !inner)
      throw new Error("The inner array cannot be null or undefined.");
    if (!Array.isArray(inner))
      throw new Error("The inner array must be an array.");
  }
  [Symbol.iterator]() {
    return this.inner[Symbol.iterator]();
  }
  get length() {
    return this.inner.length;
  }
  /**
   * Provides direct access to the internal array of items.
   * @returns A reference to the internal array of items.
   */
  asArray() {
    return this.inner;
  }
  /**
   * Returns a copy of the internal array of items.
   * This ensures the internal array remains immutable when accessed via this method.
   * @returns A new array containing the elements of the internal array.
   */
  all() {
    return [...this.inner];
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/theme/mod.js
var ThemeList = class extends List {
  static getAsync() {
    return newFromInvoke(this, SeelenCommand.StateGetThemes);
  }
  static onChange(cb) {
    return newOnEvent(cb, this, SeelenEvent.StateThemesChanged);
  }
  applyToDocument(activeIds, variables) {
    let enabledThemes = [];
    for (let theme of this.asArray())
      activeIds.includes(theme.id) && enabledThemes.push(new Theme(theme));
    enabledThemes.sort((a, b) => activeIds.indexOf(a.id) - activeIds.indexOf(b.id)), removeAllThemeStyles();
    for (let theme of enabledThemes)
      theme.applyToDocument(variables[theme.id]);
  }
}, Theme = class {
  constructor(plain2) {
    Object.assign(this, plain2);
  }
  forEachVariableDefinition(cb) {
    iterateVariableDefinitions(this.settings, cb);
  }
  /** Will add the styles targeting the current widget id */
  applyToDocument(varValues = {}) {
    let widgetId = Widget.self.id, styles = "";
    this.forEachVariableDefinition((def) => {
      if (!isValidCssVariableName(def.name))
        return;
      let syntax = def.syntax === "<boolean>" ? "<number>" : def.syntax, initialValue = def.syntax === "<boolean>" ? def.initialValue ? "1" : "0" : `${def.initialValue}${"initialValueUnit" in def ? def.initialValueUnit : ""}`;
      styles += `
        @property ${def.name} {
          syntax: "${syntax}";
          inherits: true;
          initial-value: ${initialValue};
        }
      `;
    });
    let layerName = "theme-" + this.id.toLowerCase().replaceAll("@", "").replaceAll(/[^a-zA-Z0-9\-\_]/g, "_");
    styles += `@layer ${layerName}-shared {
${this.sharedStyles}
}
`;
    let variablesContent = Object.entries(varValues).filter(([name, _value]) => isValidCssVariableName(name)).map(([name, value]) => `${name}: ${value || ""};`).join(`
`), assetsContent = Object.entries(this.assets ?? {}).map(([key, location]) => `--theme-asset--${assetKeyToVar(key)}: url("${resolveAssetUrl(location)}");`).join(`
`);
    styles += `@layer ${layerName} {
:root {${variablesContent}
${assetsContent}}
${this.styles[widgetId] ?? ""}
}
`, this.removeFromDocument();
    let styleElement = document.createElement("style");
    styleElement.id = this.id, styleElement.textContent = styles, styleElement.setAttribute("data-source", "theme"), document.head.appendChild(styleElement);
  }
  removeFromDocument() {
    document.getElementById(this.id)?.remove();
  }
};
function isValidCssVariableName(name) {
  return /^--[\w\d-]*$/.test(name);
}
function assetKeyToVar(key) {
  return key.replace(/\./g, "-").replace(/[^a-zA-Z0-9-]/g, "");
}
function resolveAssetUrl(location) {
  return location.includes("://") ? location : convertFileSrc(location);
}
function iterateVariableDefinitions(defs, cb) {
  for (let def of defs)
    "group" in def ? iterateVariableDefinitions(def.group.items, cb) : cb(def);
}
function removeAllThemeStyles() {
  let elements = document.querySelectorAll('style[data-source="theme"]');
  for (let element of elements)
    element instanceof HTMLStyleElement && element.remove();
}

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/performance.js
async function disableAnimationsOnPerformanceMode() {
  let initial = await invoke2(SeelenCommand.StateGetPerformanceMode);
  setDisableAnimations(initial), subscribe(SeelenEvent.StatePerformanceModeChanged, (e) => {
    setDisableAnimations(e.payload);
  });
}
function setDisableAnimations(mode2) {
  document.documentElement.dataset.performanceMode = mode2;
}
var withDescendants = (root) => `${root}, ${root} *, ${root} *::before, ${root} *::after`, DISABLED_ANIMATIONS_CSS = `
  animation-duration: 0.001ms !important;
  animation-iteration-count: 1 !important;
  animation-delay: 0s !important;

  transition-duration: 0.001ms !important;
  transition-delay: 0s !important;

  scroll-behavior: auto !important;
`, PERF_CSS = `
${withDescendants("html:not([data-widget-ready])")} {
  ${DISABLED_ANIMATIONS_CSS}
}

${withDescendants('html[data-performance-mode="Extreme"]')} {
  ${DISABLED_ANIMATIONS_CSS}
}

@media (prefers-reduced-motion: reduce) {
  ${DISABLED_ANIMATIONS_CSS}
}
`;
function registerPerformanceStyles() {
  let styleSheet = new RuntimeStyleSheet("@static/performance");
  styleSheet.addStyle(PERF_CSS), styleSheet.applyToDocument();
}

// node_modules/@seelen-ui/lib/dist/esm/src/resource/theme/theming.js
async function startThemingTool() {
  let settings = await Settings.getAsync(), themes = await ThemeList.getAsync();
  await ThemeList.onChange((newThemes) => {
    themes = newThemes, themes.applyToDocument(settings.activeThemes, settings.byTheme);
  }), await Settings.onChange((newSettings) => {
    settings = newSettings, themes.applyToDocument(settings.activeThemes, settings.byTheme);
  }), registerPerformanceStyles(), startDateCssVariables(), (await UIColors.getAsync()).setAsCssVariables(), await UIColors.onChange((colors) => colors.setAsCssVariables()), themes.applyToDocument(settings.activeThemes, settings.byTheme);
}
function startDateCssVariables() {
  updateDateCssVariables(), setInterval(updateDateCssVariables, 6e4);
}
function updateDateCssVariables() {
  let now = /* @__PURE__ */ new Date(), locale2 = navigator.language, hour = now.getHours(), minute = now.getMinutes(), dayName = new Intl.DateTimeFormat(locale2, { weekday: "long" }).format(now), monthName = new Intl.DateTimeFormat(locale2, { month: "long" }).format(now), dayOfMonth = now.getDate(), monthNumber = now.getMonth() + 1, year = now.getFullYear(), styleSheet = new RuntimeStyleSheet("@runtime/date-variables");
  styleSheet.addVariable("--date-hour", String(hour)), styleSheet.addVariable("--date-minute", String(minute)), styleSheet.addVariable("--date-day-name", dayName), styleSheet.addVariable("--date-month-name", monthName), styleSheet.addVariable("--date-day", String(dayOfMonth)), styleSheet.addVariable("--date-month", String(monthNumber)), styleSheet.addVariable("--date-year", String(year)), styleSheet.applyToDocument();
}

// node_modules/@tauri-apps/api/dpi.js
function roundToPixel(value) {
  return value < 0 ? -Math.round(-value) : Math.round(value);
}
var LogicalSize = class _LogicalSize {
  constructor(...args) {
    this.type = "Logical", args.length === 1 ? "Logical" in args[0] ? (this.width = args[0].Logical.width, this.height = args[0].Logical.height) : (this.width = args[0].width, this.height = args[0].height) : (this.width = args[0], this.height = args[1]);
  }
  /**
   * Converts the logical size to a physical one.
   *
   * The result can have fractional pixels, see {@linkcode PhysicalSize.round}.
   * @example
   * ```typescript
   * import { LogicalSize } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const size = new LogicalSize(400, 500);
   * const physical = size.toPhysical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toPhysical(scaleFactor) {
    return new PhysicalSize(this.width * scaleFactor, this.height * scaleFactor);
  }
  /**
   * Rounds the width and height to whole pixels, rounding halves away from zero
   * like Rust's `LogicalSize::cast::<u32>()`.
   *
   * Returns a new {@linkcode LogicalSize} and leaves this one unchanged.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const size = await appWindow.innerSize(); // PhysicalSize
   * const logical = size.toLogical(factor).round();
   * ```
   *
   * @since 2.13.0
   */
  round() {
    return new _LogicalSize(roundToPixel(this.width), roundToPixel(this.height));
  }
  [SERIALIZE_TO_IPC_FN]() {
    return {
      width: this.width,
      height: this.height
    };
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
}, PhysicalSize = class _PhysicalSize {
  constructor(...args) {
    this.type = "Physical", args.length === 1 ? "Physical" in args[0] ? (this.width = args[0].Physical.width, this.height = args[0].Physical.height) : (this.width = args[0].width, this.height = args[0].height) : (this.width = args[0], this.height = args[1]);
  }
  /**
   * Converts the physical size to a logical one.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const size = await appWindow.innerSize(); // PhysicalSize
   * const logical = size.toLogical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toLogical(scaleFactor) {
    return new LogicalSize(this.width / scaleFactor, this.height / scaleFactor);
  }
  /**
   * Rounds the width and height to whole pixels, rounding halves away from zero
   * like Rust's `PhysicalSize::cast::<u32>()`.
   *
   * Returns a new {@linkcode PhysicalSize} and leaves this one unchanged.
   *
   * APIs that take a physical size, such as `Window.setSize`, only accept whole pixels.
   * @example
   * ```typescript
   * import { LogicalSize } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const physical = new LogicalSize(301, 201).toPhysical(factor).round();
   * await appWindow.setSize(physical);
   * ```
   *
   * @since 2.13.0
   */
  round() {
    return new _PhysicalSize(roundToPixel(this.width), roundToPixel(this.height));
  }
  [SERIALIZE_TO_IPC_FN]() {
    return {
      width: this.width,
      height: this.height
    };
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
}, Size = class {
  constructor(size) {
    this.size = size;
  }
  /**
   * Converts the wrapped size to a logical one.
   *
   * Returns the inner value untouched when it already is a {@linkcode LogicalSize}.
   *
   * @param scaleFactor The monitor scale factor, e.g. `await appWindow.scaleFactor()`.
   *
   * @since 2.1.0
   */
  toLogical(scaleFactor) {
    return this.size instanceof LogicalSize ? this.size : this.size.toLogical(scaleFactor);
  }
  /**
   * Converts the wrapped size to a physical one.
   *
   * Returns the inner value untouched when it already is a {@linkcode PhysicalSize}.
   *
   * @param scaleFactor The monitor scale factor, e.g. `await appWindow.scaleFactor()`.
   *
   * @since 2.1.0
   */
  toPhysical(scaleFactor) {
    return this.size instanceof PhysicalSize ? this.size : this.size.toPhysical(scaleFactor);
  }
  [SERIALIZE_TO_IPC_FN]() {
    return {
      [`${this.size.type}`]: {
        width: this.size.width,
        height: this.size.height
      }
    };
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
}, LogicalPosition = class _LogicalPosition {
  constructor(...args) {
    this.type = "Logical", args.length === 1 ? "Logical" in args[0] ? (this.x = args[0].Logical.x, this.y = args[0].Logical.y) : (this.x = args[0].x, this.y = args[0].y) : (this.x = args[0], this.y = args[1]);
  }
  /**
   * Converts the logical position to a physical one.
   *
   * The result can have fractional pixels, see {@linkcode PhysicalPosition.round}.
   * @example
   * ```typescript
   * import { LogicalPosition } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const position = new LogicalPosition(400, 500);
   * const physical = position.toPhysical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toPhysical(scaleFactor) {
    return new PhysicalPosition(this.x * scaleFactor, this.y * scaleFactor);
  }
  /**
   * Rounds the coordinates to whole pixels, rounding halves away from zero
   * like Rust's `LogicalPosition::cast::<i32>()`.
   *
   * Returns a new {@linkcode LogicalPosition} and leaves this one unchanged.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const position = await appWindow.innerPosition(); // PhysicalPosition
   * const logical = position.toLogical(factor).round();
   * ```
   *
   * @since 2.13.0
   */
  round() {
    return new _LogicalPosition(roundToPixel(this.x), roundToPixel(this.y));
  }
  [SERIALIZE_TO_IPC_FN]() {
    return {
      x: this.x,
      y: this.y
    };
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
}, PhysicalPosition = class _PhysicalPosition {
  constructor(...args) {
    this.type = "Physical", args.length === 1 ? "Physical" in args[0] ? (this.x = args[0].Physical.x, this.y = args[0].Physical.y) : (this.x = args[0].x, this.y = args[0].y) : (this.x = args[0], this.y = args[1]);
  }
  /**
   * Converts the physical position to a logical one.
   * @example
   * ```typescript
   * import { PhysicalPosition } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const position = new PhysicalPosition(400, 500);
   * const logical = position.toLogical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toLogical(scaleFactor) {
    return new LogicalPosition(this.x / scaleFactor, this.y / scaleFactor);
  }
  /**
   * Rounds the coordinates to whole pixels, rounding halves away from zero
   * like Rust's `PhysicalPosition::cast::<i32>()`.
   *
   * Returns a new {@linkcode PhysicalPosition} and leaves this one unchanged.
   *
   * APIs that take a physical position, such as `Window.setPosition`, only accept whole pixels.
   * @example
   * ```typescript
   * import { LogicalPosition } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const physical = new LogicalPosition(-101, 84.17).toPhysical(factor).round();
   * await appWindow.setPosition(physical);
   * ```
   *
   * @since 2.13.0
   */
  round() {
    return new _PhysicalPosition(roundToPixel(this.x), roundToPixel(this.y));
  }
  [SERIALIZE_TO_IPC_FN]() {
    return {
      x: this.x,
      y: this.y
    };
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
}, Position = class {
  constructor(position) {
    this.position = position;
  }
  /**
   * Converts the wrapped position to a logical one.
   *
   * Returns the inner value untouched when it already is a {@linkcode LogicalPosition}.
   *
   * @param scaleFactor The monitor scale factor, e.g. `await appWindow.scaleFactor()`.
   *
   * @since 2.1.0
   */
  toLogical(scaleFactor) {
    return this.position instanceof LogicalPosition ? this.position : this.position.toLogical(scaleFactor);
  }
  /**
   * Converts the wrapped position to a physical one.
   *
   * Returns the inner value untouched when it already is a {@linkcode PhysicalPosition}.
   *
   * @param scaleFactor The monitor scale factor, e.g. `await appWindow.scaleFactor()`.
   *
   * @since 2.1.0
   */
  toPhysical(scaleFactor) {
    return this.position instanceof PhysicalPosition ? this.position : this.position.toPhysical(scaleFactor);
  }
  [SERIALIZE_TO_IPC_FN]() {
    return {
      [`${this.position.type}`]: {
        x: this.position.x,
        y: this.position.y
      }
    };
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
};

// node_modules/@tauri-apps/api/image.js
var Image2 = class _Image extends Resource {
  /**
   * Creates an Image from a resource ID. For internal use only.
   *
   * @ignore
   */
  constructor(rid) {
    super(rid);
  }
  /**
   * Creates a new Image using RGBA data, in row-major order from top to bottom, and with specified width and height.
   *
   * The buffer must contain exactly `width * height * 4` bytes.
   * Unlike {@linkcode Image.fromBytes} and {@linkcode Image.fromPath} this does not
   * decode an image format, so it requires no extra Cargo feature.
   *
   * @example
   * ```typescript
   * import { Image } from '@tauri-apps/api/image';
   *
   * // a 1x1 opaque red image
   * const image = await Image.new(new Uint8Array([255, 0, 0, 255]), 1, 1);
   * ```
   *
   * @since 2.0.0
   */
  static async new(rgba, width, height) {
    return invoke("plugin:image|new", {
      rgba,
      width,
      height
    }).then((rid) => new _Image(rid));
  }
  /**
   * Creates a new image using the provided bytes by inferring the file format.
   *
   * Only `ico` and `png` are supported (based on activated feature flag).
   *
   * Note that you need the `image-ico` or `image-png` Cargo features to use this API.
   * To enable it, change your Cargo.toml file:
   * ```toml
   * [dependencies]
   * tauri = { version = "...", features = ["...", "image-png"] }
   * ```
   *
   * @example
   * ```typescript
   * import { Image } from '@tauri-apps/api/image';
   *
   * const bytes = await fetch('/icon.png').then((r) => r.arrayBuffer());
   * const image = await Image.fromBytes(bytes);
   * ```
   *
   * @since 2.0.0
   */
  static async fromBytes(bytes) {
    return invoke("plugin:image|from_bytes", {
      bytes
    }).then((rid) => new _Image(rid));
  }
  /**
   * Creates a new image using the provided path.
   *
   * Only `ico` and `png` are supported (based on activated feature flag).
   *
   * Note that you need the `image-ico` or `image-png` Cargo features to use this API.
   * To enable it, change your Cargo.toml file:
   * ```toml
   * [dependencies]
   * tauri = { version = "...", features = ["...", "image-png"] }
   * ```
   *
   * The path is resolved on the Rust side, so it must be a path on the user's
   * machine (for example one returned by the path APIs or a bundled resource
   * resolved with `resolveResource`), not a frontend asset URL.
   *
   * @example
   * ```typescript
   * import { Image } from '@tauri-apps/api/image';
   * import { resolveResource } from '@tauri-apps/api/path';
   *
   * const image = await Image.fromPath(await resolveResource('icons/icon.png'));
   * ```
   *
   * @since 2.0.0
   */
  static async fromPath(path) {
    return invoke("plugin:image|from_path", { path }).then((rid) => new _Image(rid));
  }
  /**
   * Returns the RGBA data for this image, in row-major order from top to bottom.
   *
   * The returned buffer has `width * height * 4` bytes, see {@linkcode Image.size}.
   *
   * @example
   * ```typescript
   * import { Image } from '@tauri-apps/api/image';
   *
   * const image = await Image.fromPath('icons/icon.png');
   * const rgba = await image.rgba();
   * ```
   *
   * @since 2.0.0
   */
  async rgba() {
    return invoke("plugin:image|rgba", {
      rid: this.rid
    }).then((buffer) => new Uint8Array(buffer));
  }
  /**
   * Returns the size of this image, in pixels.
   *
   * @example
   * ```typescript
   * import { Image } from '@tauri-apps/api/image';
   *
   * const image = await Image.fromPath('icons/icon.png');
   * const { width, height } = await image.size();
   * ```
   *
   * @since 2.0.0
   */
  async size() {
    return invoke("plugin:image|size", { rid: this.rid });
  }
};
function transformImage(image) {
  return image == null ? null : typeof image == "string" ? image : image instanceof Image2 ? image.rid : image;
}

// node_modules/@tauri-apps/api/window.js
var UserAttentionType;
(function(UserAttentionType2) {
  UserAttentionType2[UserAttentionType2.Critical = 1] = "Critical", UserAttentionType2[UserAttentionType2.Informational = 2] = "Informational";
})(UserAttentionType || (UserAttentionType = {}));
var CloseRequestedEvent = class {
  constructor(event) {
    this._preventDefault = !1, this.event = event.event, this.id = event.id;
  }
  /**
   * Prevents the window from being closed.
   *
   * Must be called before the handler returns (await anything you need first),
   * otherwise the window is destroyed as usual.
   */
  preventDefault() {
    this._preventDefault = !0;
  }
  /** Whether {@link CloseRequestedEvent.preventDefault} was called on this event. */
  isPreventDefault() {
    return this._preventDefault;
  }
}, ProgressBarStatus;
(function(ProgressBarStatus2) {
  ProgressBarStatus2.None = "none", ProgressBarStatus2.Normal = "normal", ProgressBarStatus2.Indeterminate = "indeterminate", ProgressBarStatus2.Paused = "paused", ProgressBarStatus2.Error = "error";
})(ProgressBarStatus || (ProgressBarStatus = {}));
function getCurrentWindow() {
  return new Window(window.__TAURI_INTERNALS__.metadata.currentWindow.label, {
    // @ts-expect-error `skip` is not defined in the public API but it is handled by the constructor
    skip: !0
  });
}
async function getAllWindows() {
  return invoke("plugin:window|get_all_windows").then((windows2) => windows2.map((w) => new Window(w, {
    // @ts-expect-error `skip` is not defined in the public API but it is handled by the constructor
    skip: !0
  })));
}
var localTauriEvents = ["tauri://created", "tauri://error"], Window = class {
  /**
   * Creates a new Window.
   * @example
   * ```typescript
   * import { Window } from '@tauri-apps/api/window';
   * const appWindow = new Window('my-label');
   * appWindow.once('tauri://created', function () {
   *  // window successfully created
   * });
   * appWindow.once('tauri://error', function (e) {
   *  // an error happened creating the window
   * });
   * ```
   *
   * @param label The unique window label. Must be alphanumeric: `a-zA-Z-/:_`.
   * @param options The window configuration, see {@link WindowOptions}.
   * @returns The {@link Window} instance to communicate with the window.
   *
   * @remarks Requires the `core:window:allow-create` permission (not included in
   * `core:window:default`).
   */
  constructor(label, options = {}) {
    var _a;
    this.label = label, this.listeners = /* @__PURE__ */ Object.create(null), options?.skip || invoke("plugin:window|create", {
      options: {
        ...options,
        parent: typeof options.parent == "string" ? options.parent : (_a = options.parent) === null || _a === void 0 ? void 0 : _a.label,
        label
      }
    }).then(async () => this.emit("tauri://created")).catch(async (e) => this.emit("tauri://error", e));
  }
  /**
   * Gets the Window associated with the given label.
   * @example
   * ```typescript
   * import { Window } from '@tauri-apps/api/window';
   * const mainWindow = Window.getByLabel('main');
   * ```
   *
   * @param label The window label.
   * @returns The Window instance to communicate with the window or null if the window doesn't exist.
   */
  static async getByLabel(label) {
    var _a;
    return (_a = (await getAllWindows()).find((w) => w.label === label)) !== null && _a !== void 0 ? _a : null;
  }
  /**
   * Get an instance of `Window` for the current window.
   */
  static getCurrent() {
    return getCurrentWindow();
  }
  /**
   * Gets a list of instances of `Window` for all available windows.
   */
  static async getAll() {
    return getAllWindows();
  }
  /**
   *  Gets the focused window.
   * @example
   * ```typescript
   * import { Window } from '@tauri-apps/api/window';
   * const focusedWindow = Window.getFocusedWindow();
   * ```
   *
   * @returns The Window instance or `undefined` if there is not any focused window.
   */
  static async getFocusedWindow() {
    for (let w of await getAllWindows())
      if (await w.isFocused())
        return w;
    return null;
  }
  /**
   * Listen to an emitted event on this window.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const unlisten = await getCurrentWindow().listen<string>('state-changed', (event) => {
   *   console.log(`Got error: ${payload}`);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param handler Event handler.
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async listen(event, handler) {
    return this._handleTauriEvent(event, handler) ? () => {
      let listeners = this.listeners[event];
      listeners.splice(listeners.indexOf(handler), 1);
    } : listen(event, handler, {
      target: { kind: "Window", label: this.label }
    });
  }
  /**
   * Listen to an emitted event on this window only once.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const unlisten = await getCurrentWindow().once<null>('initialized', (event) => {
   *   console.log(`Window initialized!`);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param handler Event handler.
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener removes itself after the first event and is also removed
   * automatically when this window is destroyed. Do call the returned function if
   * the listener's own scope ends before the event arrives.
   */
  async once(event, handler) {
    return this._handleTauriEvent(event, handler) ? () => {
      let listeners = this.listeners[event];
      listeners.splice(listeners.indexOf(handler), 1);
    } : once(event, handler, {
      target: { kind: "Window", label: this.label }
    });
  }
  /**
   * Emits an event to all {@link EventTarget|targets}.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().emit('window-loaded', { loggedIn: true, token: 'authToken' });
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param payload Event payload.
   */
  async emit(event, payload) {
    if (localTauriEvents.includes(event)) {
      for (let handler of this.listeners[event] || [])
        handler({
          event,
          id: -1,
          payload
        });
      return;
    }
    return emit(event, payload);
  }
  /**
   * Emits an event to all {@link EventTarget|targets} matching the given target.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().emitTo('main', 'window-loaded', { loggedIn: true, token: 'authToken' });
   * ```
   * @param target Label of the target Window/Webview/WebviewWindow or raw {@link EventTarget} object.
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param payload Event payload.
   */
  async emitTo(target, event, payload) {
    if (localTauriEvents.includes(event)) {
      for (let handler of this.listeners[event] || [])
        handler({
          event,
          id: -1,
          payload
        });
      return;
    }
    return emitTo(target, event, payload);
  }
  /** @ignore */
  _handleTauriEvent(event, handler) {
    return localTauriEvents.includes(event) ? (event in this.listeners ? this.listeners[event].push(handler) : this.listeners[event] = [handler], !0) : !1;
  }
  // Getters
  /**
   * The scale factor that can be used to map physical pixels to logical pixels.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const factor = await getCurrentWindow().scaleFactor();
   * ```
   *
   * @returns The window's monitor scale factor.
   */
  async scaleFactor() {
    return invoke("plugin:window|scale_factor", {
      label: this.label
    });
  }
  /**
   * The position of the top-left hand corner of the window's client area relative to the top-left hand corner of the desktop.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const position = await getCurrentWindow().innerPosition();
   * ```
   *
   * @returns The window's inner position.
   */
  async innerPosition() {
    return invoke("plugin:window|inner_position", {
      label: this.label
    }).then((p) => new PhysicalPosition(p));
  }
  /**
   * The position of the top-left hand corner of the window relative to the top-left hand corner of the desktop.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const position = await getCurrentWindow().outerPosition();
   * ```
   *
   * @returns The window's outer position.
   */
  async outerPosition() {
    return invoke("plugin:window|outer_position", {
      label: this.label
    }).then((p) => new PhysicalPosition(p));
  }
  /**
   * The physical size of the window's client area.
   * The client area is the content of the window, excluding the title bar and borders.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const size = await getCurrentWindow().innerSize();
   * ```
   *
   * @returns The window's inner size.
   */
  async innerSize() {
    return invoke("plugin:window|inner_size", {
      label: this.label
    }).then((s) => new PhysicalSize(s));
  }
  /**
   * The physical size of the entire window.
   * These dimensions include the title bar and borders. If you don't want that (and you usually don't), use inner_size instead.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const size = await getCurrentWindow().outerSize();
   * ```
   *
   * @returns The window's outer size.
   */
  async outerSize() {
    return invoke("plugin:window|outer_size", {
      label: this.label
    }).then((s) => new PhysicalSize(s));
  }
  /**
   * Gets the window's current fullscreen state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const fullscreen = await getCurrentWindow().isFullscreen();
   * ```
   *
   * @returns Whether the window is in fullscreen mode or not.
   */
  async isFullscreen() {
    return invoke("plugin:window|is_fullscreen", {
      label: this.label
    });
  }
  /**
   * Gets the window's current minimized state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const minimized = await getCurrentWindow().isMinimized();
   * ```
   */
  async isMinimized() {
    return invoke("plugin:window|is_minimized", {
      label: this.label
    });
  }
  /**
   * Gets the window's current maximized state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const maximized = await getCurrentWindow().isMaximized();
   * ```
   *
   * @returns Whether the window is maximized or not.
   */
  async isMaximized() {
    return invoke("plugin:window|is_maximized", {
      label: this.label
    });
  }
  /**
   * Gets the window's current focus state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const focused = await getCurrentWindow().isFocused();
   * ```
   *
   * @returns Whether the window is focused or not.
   */
  async isFocused() {
    return invoke("plugin:window|is_focused", {
      label: this.label
    });
  }
  /**
   * Gets the window's current decorated state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const decorated = await getCurrentWindow().isDecorated();
   * ```
   *
   * @returns Whether the window is decorated or not.
   */
  async isDecorated() {
    return invoke("plugin:window|is_decorated", {
      label: this.label
    });
  }
  /**
   * Gets the window's current resizable state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const resizable = await getCurrentWindow().isResizable();
   * ```
   *
   * @returns Whether the window is resizable or not.
   */
  async isResizable() {
    return invoke("plugin:window|is_resizable", {
      label: this.label
    });
  }
  /**
   * Gets the window's native maximize button state.
   *
   * #### Platform-specific
   *
   * - **Linux / iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const maximizable = await getCurrentWindow().isMaximizable();
   * ```
   *
   * @returns Whether the window's native maximize button is enabled or not.
   */
  async isMaximizable() {
    return invoke("plugin:window|is_maximizable", {
      label: this.label
    });
  }
  /**
   * Gets the window's native minimize button state.
   *
   * #### Platform-specific
   *
   * - **Linux / iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const minimizable = await getCurrentWindow().isMinimizable();
   * ```
   *
   * @returns Whether the window's native minimize button is enabled or not.
   */
  async isMinimizable() {
    return invoke("plugin:window|is_minimizable", {
      label: this.label
    });
  }
  /**
   * Gets the window's native close button state.
   *
   * #### Platform-specific
   *
   * - **iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const closable = await getCurrentWindow().isClosable();
   * ```
   *
   * @returns Whether the window's native close button is enabled or not.
   */
  async isClosable() {
    return invoke("plugin:window|is_closable", {
      label: this.label
    });
  }
  /**
   * Gets the window's current visible state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const visible = await getCurrentWindow().isVisible();
   * ```
   *
   * @returns Whether the window is visible or not.
   */
  async isVisible() {
    return invoke("plugin:window|is_visible", {
      label: this.label
    });
  }
  /**
   * Gets the window's current title.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const title = await getCurrentWindow().title();
   * ```
   */
  async title() {
    return invoke("plugin:window|title", {
      label: this.label
    });
  }
  /**
   * Gets the window's current theme.
   *
   * #### Platform-specific
   *
   * - **macOS:** Theme was introduced on macOS 10.14. Returns `light` on macOS 10.13 and below.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const theme = await getCurrentWindow().theme();
   * ```
   *
   * @returns The window theme.
   */
  async theme() {
    return invoke("plugin:window|theme", {
      label: this.label
    });
  }
  /**
   * Whether the window is configured to be always on top of other windows or not.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const alwaysOnTop = await getCurrentWindow().isAlwaysOnTop();
   * ```
   *
   * @returns Whether the window is visible or not.
   */
  async isAlwaysOnTop() {
    return invoke("plugin:window|is_always_on_top", {
      label: this.label
    });
  }
  /**
   * The name of the Android activity hosting this window.
   *
   * On Android each window is backed by its own activity. Use this to tell windows
   * apart from native code, or to match a window with the activity declared in your
   * `AndroidManifest.xml`.
   *
   * #### Platform-specific
   *
   * - **Android:** Supported.
   * - **Windows / Linux / macOS / iOS:** Unsupported, the call rejects because the
   *   command is not registered.
   *
   * See the [mobile multiwindow guide](https://tauri.app/learn/mobile-multiwindow/).
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const activity = await getCurrentWindow().activityName();
   * ```
   *
   * @returns The activity name.
   *
   * @remarks Uses the `core:window:allow-activity-name` permission, which is part
   * of `core:window:default`.
   *
   * @since 2.11.0
   */
  async activityName() {
    return invoke("plugin:window|activity_name", {
      label: this.label
    });
  }
  /**
   * The identifier of the iOS scene hosting this window.
   *
   * On iOS each window is backed by a `UIScene`. Use this to tell windows apart
   * from native code, or to match a window with a scene configuration declared in
   * your `Info.plist`.
   *
   * #### Platform-specific
   *
   * - **iOS:** Supported.
   * - **Windows / Linux / macOS / Android:** Unsupported, the call rejects because
   *   the command is not registered.
   *
   * See the [mobile multiwindow guide](https://tauri.app/learn/mobile-multiwindow/).
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const scene = await getCurrentWindow().sceneIdentifier();
   * ```
   *
   * @returns The scene identifier.
   *
   * @remarks Uses the `core:window:allow-scene-identifier` permission, which is part
   * of `core:window:default`.
   *
   * @since 2.11.0
   */
  async sceneIdentifier() {
    return invoke("plugin:window|scene_identifier", {
      label: this.label
    });
  }
  // Setters
  /**
   * Centers the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().center();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-center` permission (not included
   * in `core:window:default`).
   */
  async center() {
    return invoke("plugin:window|center", {
      label: this.label
    });
  }
  /**
   *  Requests user attention to the window, this has no effect if the application
   * is already focused. How requesting for user attention manifests is platform dependent,
   * see `UserAttentionType` for details.
   *
   * Providing `null` will unset the request for user attention. Unsetting the request for
   * user attention might not be done automatically by the WM when the window receives input.
   *
   * #### Platform-specific
   *
   * - **macOS:** `null` has no effect.
   * - **Linux:** Urgency levels have the same effect.
   * @example
   * ```typescript
   * import { getCurrentWindow, UserAttentionType } from '@tauri-apps/api/window';
   * await getCurrentWindow().requestUserAttention(UserAttentionType.Critical);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-request-user-attention` permission (not included
   * in `core:window:default`).
   */
  async requestUserAttention(requestType) {
    let requestType_ = null;
    return requestType && (requestType === UserAttentionType.Critical ? requestType_ = { type: "Critical" } : requestType_ = { type: "Informational" }), invoke("plugin:window|request_user_attention", {
      label: this.label,
      value: requestType_
    });
  }
  /**
   * Updates the window resizable flag.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setResizable(false);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-resizable` permission (not included
   * in `core:window:default`).
   */
  async setResizable(resizable) {
    return invoke("plugin:window|set_resizable", {
      label: this.label,
      value: resizable
    });
  }
  /**
   * Enable or disable the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setEnabled(false);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-enabled` permission (not included
   * in `core:window:default`).
   *
   * @since 2.0.0
   */
  async setEnabled(enabled) {
    return invoke("plugin:window|set_enabled", {
      label: this.label,
      value: enabled
    });
  }
  /**
   * Whether the window is enabled or disabled.
   *
   * A disabled window ignores all user input; see {@link Window.setEnabled}.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const enabled = await getCurrentWindow().isEnabled();
   * ```
   *
   * @returns `true` when the window accepts user input, `false` when it is disabled.
   *
   * @since 2.0.0
   */
  async isEnabled() {
    return invoke("plugin:window|is_enabled", {
      label: this.label
    });
  }
  /**
   * Sets whether the window's native maximize button is enabled or not.
   * If resizable is set to false, this setting is ignored.
   *
   * #### Platform-specific
   *
   * - **macOS:** Disables the "zoom" button in the window titlebar, which is also used to enter fullscreen mode.
   * - **Linux / iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setMaximizable(false);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-maximizable` permission (not included
   * in `core:window:default`).
   */
  async setMaximizable(maximizable) {
    return invoke("plugin:window|set_maximizable", {
      label: this.label,
      value: maximizable
    });
  }
  /**
   * Sets whether the window's native minimize button is enabled or not.
   *
   * #### Platform-specific
   *
   * - **Linux / iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setMinimizable(false);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-minimizable` permission (not included
   * in `core:window:default`).
   */
  async setMinimizable(minimizable) {
    return invoke("plugin:window|set_minimizable", {
      label: this.label,
      value: minimizable
    });
  }
  /**
   * Sets whether the window's native close button is enabled or not.
   *
   * #### Platform-specific
   *
   * - **Linux:** GTK+ will do its best to convince the window manager not to show a close button. Depending on the system, this function may not have any effect when called on a window that is already visible
   * - **iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setClosable(false);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-closable` permission (not included
   * in `core:window:default`).
   */
  async setClosable(closable) {
    return invoke("plugin:window|set_closable", {
      label: this.label,
      value: closable
    });
  }
  /**
   * Sets the window title.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setTitle('Tauri');
   * ```
   *
   * @param title The new title
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-title` permission (not included
   * in `core:window:default`).
   */
  async setTitle(title) {
    return invoke("plugin:window|set_title", {
      label: this.label,
      value: title
    });
  }
  /**
   * Maximizes the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().maximize();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-maximize` permission (not included
   * in `core:window:default`).
   */
  async maximize() {
    return invoke("plugin:window|maximize", {
      label: this.label
    });
  }
  /**
   * Unmaximizes the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().unmaximize();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-unmaximize` permission (not included
   * in `core:window:default`).
   */
  async unmaximize() {
    return invoke("plugin:window|unmaximize", {
      label: this.label
    });
  }
  /**
   * Toggles the window maximized state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().toggleMaximize();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-toggle-maximize` permission (not included
   * in `core:window:default`).
   */
  async toggleMaximize() {
    return invoke("plugin:window|toggle_maximize", {
      label: this.label
    });
  }
  /**
   * Minimizes the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().minimize();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-minimize` permission (not included
   * in `core:window:default`).
   */
  async minimize() {
    return invoke("plugin:window|minimize", {
      label: this.label
    });
  }
  /**
   * Unminimizes the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().unminimize();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-unminimize` permission (not included
   * in `core:window:default`).
   */
  async unminimize() {
    return invoke("plugin:window|unminimize", {
      label: this.label
    });
  }
  /**
   * Sets the window visibility to true.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().show();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-show` permission (not included
   * in `core:window:default`).
   */
  async show() {
    return invoke("plugin:window|show", {
      label: this.label
    });
  }
  /**
   * Sets the window visibility to false.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().hide();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-hide` permission (not included
   * in `core:window:default`).
   */
  async hide() {
    return invoke("plugin:window|hide", {
      label: this.label
    });
  }
  /**
   * Closes the window.
   *
   * Note this emits a closeRequested event so you can intercept it. To force window close, use {@link Window.destroy}.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().close();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-close` permission (not included
   * in `core:window:default`).
   */
  async close() {
    return invoke("plugin:window|close", {
      label: this.label
    });
  }
  /**
   * Destroys the window. Behaves like {@link Window.close} but forces the window close instead of emitting a closeRequested event.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().destroy();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-destroy` permission (not included
   * in `core:window:default`).
   */
  async destroy() {
    return invoke("plugin:window|destroy", {
      label: this.label
    });
  }
  /**
   * Whether the window should have borders and bars.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setDecorations(false);
   * ```
   *
   * @param decorations Whether the window should have borders and bars.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-decorations` permission (not included
   * in `core:window:default`).
   */
  async setDecorations(decorations) {
    return invoke("plugin:window|set_decorations", {
      label: this.label,
      value: decorations
    });
  }
  /**
   * Whether or not the window should have shadow.
   *
   * #### Platform-specific
   *
   * - **Windows:**
   *   - `false` has no effect on decorated window, shadows are always ON.
   *   - `true` will make undecorated window have a 1px white border,
   * and on Windows 11, it will have a rounded corners.
   * - **Linux:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setShadow(false);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-shadow` permission (not included
   * in `core:window:default`).
   */
  async setShadow(enable) {
    return invoke("plugin:window|set_shadow", {
      label: this.label,
      value: enable
    });
  }
  /**
   * Applies platform-specific window effects such as Mica, Acrylic, Blur or the
   * macOS vibrancy materials.
   *
   * Requires the window to be transparent, so create it with `transparent: true`
   * (or set `transparent` in `tauri.conf.json`). Give the page a transparent or
   * translucent background as well, otherwise the effect is hidden behind your own
   * background color.
   *
   * Conflicting effects are resolved by applying the first supported one and
   * ignoring the rest, so you can list a Windows and a macOS effect together.
   *
   * #### Platform-specific
   *
   * - **Windows:** If the window uses decorations or shadows, you may need
   *   [this workaround](https://github.com/tauri-apps/tao/issues/72#issuecomment-975607891).
   * - **Linux:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow, Effect, EffectState } from '@tauri-apps/api/window';
   *
   * await getCurrentWindow().setEffects({
   *   effects: [Effect.Mica, Effect.Acrylic, Effect.UnderWindowBackground],
   *   state: EffectState.Active,
   *   radius: 8
   * });
   * ```
   *
   * @param effects The effects to apply, see {@link Effects}.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-effects` permission (not included
   * in `core:window:default`).
   *
   * @since 2.0.0
   */
  async setEffects(effects) {
    return invoke("plugin:window|set_effects", {
      label: this.label,
      value: effects
    });
  }
  /**
   * Clear any applied effects if possible.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().clearEffects();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-effects` permission (not included
   * in `core:window:default`), the same one used by {@link Window.setEffects}.
   *
   * @since 2.0.0
   */
  async clearEffects() {
    return invoke("plugin:window|set_effects", {
      label: this.label,
      value: null
    });
  }
  /**
   * Whether the window should always be on top of other windows.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setAlwaysOnTop(true);
   * ```
   *
   * @param alwaysOnTop Whether the window should always be on top of other windows or not.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-always-on-top` permission (not included
   * in `core:window:default`).
   */
  async setAlwaysOnTop(alwaysOnTop) {
    return invoke("plugin:window|set_always_on_top", {
      label: this.label,
      value: alwaysOnTop
    });
  }
  /**
   * Whether the window should always be below other windows.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setAlwaysOnBottom(true);
   * ```
   *
   * @param alwaysOnBottom Whether the window should always be below other windows or not.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-always-on-bottom` permission (not included
   * in `core:window:default`).
   */
  async setAlwaysOnBottom(alwaysOnBottom) {
    return invoke("plugin:window|set_always_on_bottom", {
      label: this.label,
      value: alwaysOnBottom
    });
  }
  /**
   * Prevents the window contents from being captured by other apps.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setContentProtected(true);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-content-protected` permission (not included
   * in `core:window:default`).
   */
  async setContentProtected(protected_) {
    return invoke("plugin:window|set_content_protected", {
      label: this.label,
      value: protected_
    });
  }
  /**
   * Resizes the window with a new inner size.
   * @example
   * ```typescript
   * import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
   * await getCurrentWindow().setSize(new LogicalSize(600, 500));
   * ```
   *
   * @param size The logical or physical inner size.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-size` permission (not included
   * in `core:window:default`).
   */
  async setSize(size) {
    return invoke("plugin:window|set_size", {
      label: this.label,
      value: size instanceof Size ? size : new Size(size)
    });
  }
  /**
   * Sets the window minimum inner size. If the `size` argument is not provided, the constraint is unset.
   * @example
   * ```typescript
   * import { getCurrentWindow, PhysicalSize } from '@tauri-apps/api/window';
   * await getCurrentWindow().setMinSize(new PhysicalSize(600, 500));
   * ```
   *
   * @param size The logical or physical inner size, or `null` to unset the constraint.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-min-size` permission (not included
   * in `core:window:default`).
   */
  async setMinSize(size) {
    return invoke("plugin:window|set_min_size", {
      label: this.label,
      value: size instanceof Size ? size : size ? new Size(size) : null
    });
  }
  /**
   * Sets the window maximum inner size. If the `size` argument is undefined, the constraint is unset.
   * @example
   * ```typescript
   * import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
   * await getCurrentWindow().setMaxSize(new LogicalSize(600, 500));
   * ```
   *
   * @param size The logical or physical inner size, or `null` to unset the constraint.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-max-size` permission (not included
   * in `core:window:default`).
   */
  async setMaxSize(size) {
    return invoke("plugin:window|set_max_size", {
      label: this.label,
      value: size instanceof Size ? size : size ? new Size(size) : null
    });
  }
  /**
   * Sets the window inner size constraints.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setSizeConstraints({ minWidth: 300 });
   * ```
   *
   * @param constraints The inner size constraints in **logical pixels**, or `null`
   * to unset every constraint. Each field is optional and independent, so
   * `{ minWidth: 300 }` constrains only the width.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-size-constraints` permission (not included
   * in `core:window:default`).
   */
  async setSizeConstraints(constraints) {
    function logical(pixel) {
      return pixel ? { Logical: pixel } : null;
    }
    return invoke("plugin:window|set_size_constraints", {
      label: this.label,
      value: {
        minWidth: logical(constraints?.minWidth),
        minHeight: logical(constraints?.minHeight),
        maxWidth: logical(constraints?.maxWidth),
        maxHeight: logical(constraints?.maxHeight)
      }
    });
  }
  /**
   * Sets the window outer position.
   * @example
   * ```typescript
   * import { getCurrentWindow, LogicalPosition } from '@tauri-apps/api/window';
   * await getCurrentWindow().setPosition(new LogicalPosition(600, 500));
   * ```
   *
   * @param position The new position, in logical or physical pixels.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-position` permission (not included
   * in `core:window:default`).
   */
  async setPosition(position) {
    return invoke("plugin:window|set_position", {
      label: this.label,
      value: position instanceof Position ? position : new Position(position)
    });
  }
  /**
   * Sets the window fullscreen state.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setFullscreen(true);
   * ```
   *
   * @param fullscreen Whether the window should go to fullscreen or not.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-fullscreen` permission (not included
   * in `core:window:default`).
   */
  async setFullscreen(fullscreen) {
    return invoke("plugin:window|set_fullscreen", {
      label: this.label,
      value: fullscreen
    });
  }
  /**
   * Sets the window as fullscreen on the monitor that contains the given physical position.
   *
   * Does nothing if no monitor contains the position.
   * @example
   * ```typescript
   * import { getCurrentWindow, availableMonitors } from '@tauri-apps/api/window';
   * const monitors = await availableMonitors();
   * if (monitors.length > 1) {
   *   await getCurrentWindow().setFullscreenOnMonitor(monitors[1].position);
   * }
   * ```
   *
   * @param position A physical position inside the target monitor, such as {@linkcode Monitor.position}.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-fullscreen-on-monitor` permission (not included
   * in `core:window:default`).
   *
   * @since 2.12.0
   */
  async setFullscreenOnMonitor(position) {
    return invoke("plugin:window|set_fullscreen_on_monitor", {
      label: this.label,
      value: position
    });
  }
  /**
   * On macOS, Toggles a fullscreen mode that doesn’t require a new macOS space. Returns a boolean indicating whether the transition was successful (this won't work if the window was already in the native fullscreen).
   * This is how fullscreen used to work on macOS in versions before Lion. And allows the user to have a fullscreen window without using another space or taking control over the entire monitor.
   *
   * On other platforms, this is the same as {@link Window.setFullscreen}.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setSimpleFullscreen(true);
   * ```
   *
   * @param fullscreen Whether the window should go to simple fullscreen or not.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-simple-fullscreen` permission (not included
   * in `core:window:default`).
   *
   * @since 2.8.0
   */
  async setSimpleFullscreen(fullscreen) {
    return invoke("plugin:window|set_simple_fullscreen", {
      label: this.label,
      value: fullscreen
    });
  }
  /**
   * Bring the window to front and focus.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setFocus();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-focus` permission (not included
   * in `core:window:default`).
   */
  async setFocus() {
    return invoke("plugin:window|set_focus", {
      label: this.label
    });
  }
  /**
   * Sets whether the window can be focused.
   *
   * #### Platform-specific
   *
   * - **macOS**: If the window is already focused, it is not possible to unfocus it after calling `set_focusable(false)`.
   *   In this case, you might consider calling {@link Window.setFocus} but it will move the window to the back i.e. at the bottom in terms of z-order.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setFocusable(true);
   * ```
   *
   * @param focusable Whether the window can be focused.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-focusable` permission (not included
   * in `core:window:default`).
   */
  async setFocusable(focusable) {
    return invoke("plugin:window|set_focusable", {
      label: this.label,
      value: focusable
    });
  }
  /**
   * Sets the window icon.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setIcon('/tauri/awesome.png');
   * ```
   *
   * Note that you may need the `image-ico` or `image-png` Cargo features to use this API.
   * To enable it, change your Cargo.toml file:
   * ```toml
   * [dependencies]
   * tauri = { version = "...", features = ["...", "image-png"] }
   * ```
   *
   * @param icon Icon bytes or path to the icon file.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-icon` permission (not included
   * in `core:window:default`).
   */
  async setIcon(icon) {
    return invoke("plugin:window|set_icon", {
      label: this.label,
      value: transformImage(icon)
    });
  }
  /**
   * Whether the window icon should be hidden from the taskbar or not.
   *
   * #### Platform-specific
   *
   * - **macOS:** Unsupported.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setSkipTaskbar(true);
   * ```
   *
   * @param skip true to hide window icon, false to show it.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-skip-taskbar` permission (not included
   * in `core:window:default`).
   */
  async setSkipTaskbar(skip) {
    return invoke("plugin:window|set_skip_taskbar", {
      label: this.label,
      value: skip
    });
  }
  /**
   * Grabs the cursor, preventing it from leaving the window.
   *
   * There's no guarantee that the cursor will be hidden. You should
   * hide it by yourself if you want so.
   *
   * #### Platform-specific
   *
   * - **Linux:** Unsupported.
   * - **macOS:** This locks the cursor in a fixed location, which looks visually awkward.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setCursorGrab(true);
   * ```
   *
   * @param grab `true` to grab the cursor icon, `false` to release it.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-cursor-grab` permission (not included
   * in `core:window:default`).
   */
  async setCursorGrab(grab) {
    return invoke("plugin:window|set_cursor_grab", {
      label: this.label,
      value: grab
    });
  }
  /**
   * Modifies the cursor's visibility.
   *
   * #### Platform-specific
   *
   * - **Windows:** The cursor is only hidden within the confines of the window.
   * - **macOS:** The cursor is hidden as long as the window has input focus, even if the cursor is
   *   outside of the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setCursorVisible(false);
   * ```
   *
   * @param visible If `false`, this will hide the cursor. If `true`, this will show the cursor.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-cursor-visible` permission (not included
   * in `core:window:default`).
   */
  async setCursorVisible(visible2) {
    return invoke("plugin:window|set_cursor_visible", {
      label: this.label,
      value: visible2
    });
  }
  /**
   * Modifies the cursor icon of the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setCursorIcon('help');
   * ```
   *
   * @param icon The new cursor icon.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-cursor-icon` permission (not included
   * in `core:window:default`).
   */
  async setCursorIcon(icon) {
    return invoke("plugin:window|set_cursor_icon", {
      label: this.label,
      value: icon
    });
  }
  /**
   * Sets the window background color.
   *
   * #### Platform-specific:
   *
   * - **Windows:** alpha channel is ignored.
   * - **iOS / Android:** Unsupported.
   *
   * This sets the color of the window itself, which is what you see while the
   * webview is still loading or behind a transparent page. To also change the
   * webview background use {@link WebviewWindow.setBackgroundColor}.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setBackgroundColor('#2f2f2f');
   * // also accepts an RGB/RGBA tuple or an object
   * await getCurrentWindow().setBackgroundColor([47, 47, 47, 255]);
   * ```
   *
   * @param color The new background color, see {@link Color}.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-background-color` permission (not included
   * in `core:window:default`).
   *
   * @since 2.1.0
   */
  async setBackgroundColor(color) {
    return invoke("plugin:window|set_background_color", {
      label: this.label,
      value: color
    });
  }
  /**
   * Changes the position of the cursor in window coordinates.
   * @example
   * ```typescript
   * import { getCurrentWindow, LogicalPosition } from '@tauri-apps/api/window';
   * await getCurrentWindow().setCursorPosition(new LogicalPosition(600, 300));
   * ```
   *
   * @param position The new cursor position.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-cursor-position` permission (not included
   * in `core:window:default`).
   */
  async setCursorPosition(position) {
    return invoke("plugin:window|set_cursor_position", {
      label: this.label,
      value: position instanceof Position ? position : new Position(position)
    });
  }
  /**
   * Changes the cursor events behavior.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setIgnoreCursorEvents(true);
   * ```
   *
   * @param ignore `true` to ignore the cursor events; `false` to process them as usual.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-ignore-cursor-events` permission (not included
   * in `core:window:default`).
   */
  async setIgnoreCursorEvents(ignore) {
    return invoke("plugin:window|set_ignore_cursor_events", {
      label: this.label,
      value: ignore
    });
  }
  /**
   * Starts dragging the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().startDragging();
   * ```
   *
   * @return A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-start-dragging` permission (not included
   * in `core:window:default`).
   */
  async startDragging() {
    return invoke("plugin:window|start_dragging", {
      label: this.label
    });
  }
  /**
   * Starts resize-dragging the window.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().startResizeDragging('SouthEast');
   * ```
   *
   * @return A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-start-resize-dragging` permission (not included
   * in `core:window:default`).
   */
  async startResizeDragging(direction) {
    return invoke("plugin:window|start_resize_dragging", {
      label: this.label,
      value: direction
    });
  }
  /**
   * Sets the badge count. It is app wide and not specific to this window.
   *
   * #### Platform-specific
   *
   * - **Windows**: Unsupported. Use {@linkcode Window.setOverlayIcon} instead.
   * - **iOS**: Sets the app icon badge; `0` or `undefined` clears it.
   * - **Android**: Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setBadgeCount(5);
   * ```
   *
   * @param count The badge count. Use `undefined` to remove the badge.
   * @return A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-badge-count` permission (not included
   * in `core:window:default`).
   */
  async setBadgeCount(count) {
    return invoke("plugin:window|set_badge_count", {
      label: this.label,
      value: count
    });
  }
  /**
   * Sets the badge label shown on the app's dock icon. **macOS only**
   *
   * Unlike {@linkcode Window.setBadgeCount}, which takes a number, this shows
   * arbitrary short text. It is app-wide and not specific to this window.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setBadgeLabel("Hello");
   * ```
   *
   * @param label The badge label. Use `undefined` to remove the badge.
   * @return A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-badge-label` permission (not included
   * in `core:window:default`).
   */
  async setBadgeLabel(label) {
    return invoke("plugin:window|set_badge_label", {
      label: this.label,
      value: label
    });
  }
  /**
   * Sets the overlay icon. **Windows only**
   * The overlay icon can be set for every window.
   *
   *
   * Note that you may need the `image-ico` or `image-png` Cargo features to use this API.
   * To enable it, change your Cargo.toml file:
   *
   * ```toml
   * [dependencies]
   * tauri = { version = "...", features = ["...", "image-png"] }
   * ```
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setOverlayIcon("/tauri/awesome.png");
   * ```
   *
   * @param icon Icon bytes or path to the icon file. Use `undefined` to remove the overlay icon.
   * @return A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-overlay-icon` permission (not included
   * in `core:window:default`).
   */
  async setOverlayIcon(icon) {
    return invoke("plugin:window|set_overlay_icon", {
      label: this.label,
      value: icon ? transformImage(icon) : void 0
    });
  }
  /**
   * Sets the taskbar progress state.
   *
   * #### Platform-specific
   *
   * - **Linux / macOS**: Progress bar is app-wide and not specific to this window.
   * - **Linux**: Only supported desktop environments with `libunity` (e.g. GNOME).
   *
   * @example
   * ```typescript
   * import { getCurrentWindow, ProgressBarStatus } from '@tauri-apps/api/window';
   * await getCurrentWindow().setProgressBar({
   *   status: ProgressBarStatus.Normal,
   *   progress: 50,
   * });
   * ```
   *
   * @return A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-progress-bar` permission (not included
   * in `core:window:default`).
   */
  async setProgressBar(state) {
    return invoke("plugin:window|set_progress_bar", {
      label: this.label,
      value: state
    });
  }
  /**
   * Sets whether the window should be visible on all workspaces or virtual desktops.
   *
   * #### Platform-specific
   *
   * - **Windows / iOS / Android:** Unsupported.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setVisibleOnAllWorkspaces(true);
   * ```
   *
   * @param visible Whether the window should follow the user across workspaces.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-visible-on-all-workspaces` permission (not included
   * in `core:window:default`).
   *
   * @since 2.0.0
   */
  async setVisibleOnAllWorkspaces(visible2) {
    return invoke("plugin:window|set_visible_on_all_workspaces", {
      label: this.label,
      value: visible2
    });
  }
  /**
   * Sets the title bar style. **macOS only**.
   *
   * Use `transparent` or `overlay` to build a custom title bar: with `overlay` the
   * page extends under the title bar and only the traffic lights remain, so leave
   * room for them in your layout and pair it with {@link Window.startDragging} on a
   * draggable region.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setTitleBarStyle('overlay');
   * ```
   *
   * @param style The new title bar style, see {@link TitleBarStyle}.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-title-bar-style` permission (not included
   * in `core:window:default`).
   *
   * @since 2.0.0
   */
  async setTitleBarStyle(style) {
    return invoke("plugin:window|set_title_bar_style", {
      label: this.label,
      value: style
    });
  }
  /**
   * Set window theme, pass in `null` or `undefined` to follow system theme
   *
   * #### Platform-specific
   *
   * - **Linux / macOS**: Theme is app-wide and not specific to this window.
   * - **iOS / Android:** Unsupported.
   *
   * Use {@link Window.theme} to read the effective theme and
   * {@link Window.onThemeChanged} to react to changes.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * await getCurrentWindow().setTheme('dark');
   * // follow the system theme again
   * await getCurrentWindow().setTheme(null);
   * ```
   *
   * @param theme The theme to apply, or `null`/`undefined` to follow the system theme.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:window:allow-set-theme` permission (not included
   * in `core:window:default`).
   *
   * @since 2.0.0
   */
  async setTheme(theme) {
    return invoke("plugin:window|set_theme", {
      label: this.label,
      value: theme
    });
  }
  // Listeners
  /**
   * Listen to window resize.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * const unlisten = await getCurrentWindow().onResized(({ payload: size }) => {
   *  console.log('Window resized', size);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onResized(handler) {
    return this.listen(TauriEvent.WINDOW_RESIZED, (e) => {
      e.payload = new PhysicalSize(e.payload), handler(e);
    });
  }
  /**
   * Listen to window move.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * const unlisten = await getCurrentWindow().onMoved(({ payload: position }) => {
   *  console.log('Window moved', position);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onMoved(handler) {
    return this.listen(TauriEvent.WINDOW_MOVED, (e) => {
      e.payload = new PhysicalPosition(e.payload), handler(e);
    });
  }
  /**
   * Listen to window close requested. Emitted when the user requests to closes the window.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * // `confirm` comes from the dialog plugin, which you have to add separately:
   * // `pnpm tauri add dialog`
   * import { confirm } from '@tauri-apps/plugin-dialog';
   * const unlisten = await getCurrentWindow().onCloseRequested(async (event) => {
   *   const confirmed = await confirm('Are you sure?');
   *   if (!confirmed) {
   *     // user did not confirm closing the window; let's prevent it
   *     event.preventDefault();
   *   }
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onCloseRequested(handler) {
    return this.listen(TauriEvent.WINDOW_CLOSE_REQUESTED, async (event) => {
      let evt = new CloseRequestedEvent(event);
      await handler(evt), evt.isPreventDefault() || await this.destroy();
    });
  }
  /**
   * Listen to a file drop event.
   * The listener is triggered when the user hovers the selected files on the webview,
   * drops the files or cancels the operation.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * const unlisten = await getCurrentWindow().onDragDropEvent((event) => {
   *  if (event.payload.type === 'over') {
   *    console.log('User hovering', event.payload.position);
   *  } else if (event.payload.type === 'drop') {
   *    console.log('User dropped', event.payload.paths);
   *  } else {
   *    console.log('File drop cancelled');
   *  }
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onDragDropEvent(handler) {
    let unlistenDrag = await this.listen(TauriEvent.DRAG_ENTER, (event) => {
      handler({
        ...event,
        payload: {
          type: "enter",
          paths: event.payload.paths,
          position: new PhysicalPosition(event.payload.position)
        }
      });
    }), unlistenDragOver = await this.listen(TauriEvent.DRAG_OVER, (event) => {
      handler({
        ...event,
        payload: {
          type: "over",
          position: new PhysicalPosition(event.payload.position)
        }
      });
    }), unlistenDrop = await this.listen(TauriEvent.DRAG_DROP, (event) => {
      handler({
        ...event,
        payload: {
          type: "drop",
          paths: event.payload.paths,
          position: new PhysicalPosition(event.payload.position)
        }
      });
    }), unlistenCancel = await this.listen(TauriEvent.DRAG_LEAVE, (event) => {
      handler({ ...event, payload: { type: "leave" } });
    });
    return async () => {
      await Promise.all([
        unlistenDrag(),
        unlistenDrop(),
        unlistenDragOver(),
        unlistenCancel()
      ]);
    };
  }
  /**
   * Listen to window focus change.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * const unlisten = await getCurrentWindow().onFocusChanged(({ payload: focused }) => {
   *  console.log('Focus changed, window is focused? ' + focused);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onFocusChanged(handler) {
    let unlistenFocus = await this.listen(TauriEvent.WINDOW_FOCUS, (event) => {
      handler({ ...event, payload: !0 });
    }), unlistenBlur = await this.listen(TauriEvent.WINDOW_BLUR, (event) => {
      handler({ ...event, payload: !1 });
    });
    return async () => {
      await Promise.all([unlistenFocus(), unlistenBlur()]);
    };
  }
  /**
   * Listen to window scale change. Emitted when the window's scale factor has changed.
   * The following user actions can cause DPI changes:
   * - Changing the display's resolution.
   * - Changing the display's scale factor (e.g. in Control Panel on Windows).
   * - Moving the window to a display with a different scale factor.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * const unlisten = await getCurrentWindow().onScaleChanged(({ payload }) => {
   *  console.log('Scale changed', payload.scaleFactor, payload.size);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onScaleChanged(handler) {
    return this.listen(TauriEvent.WINDOW_SCALE_FACTOR_CHANGED, (e) => {
      e.payload.size = new PhysicalSize(e.payload.size), handler(e);
    });
  }
  /**
   * Listen to the system theme change.
   *
   * @example
   * ```typescript
   * import { getCurrentWindow } from "@tauri-apps/api/window";
   * const unlisten = await getCurrentWindow().onThemeChanged(({ payload: theme }) => {
   *  console.log('New theme: ' + theme);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this window is destroyed,
   * so you do not need to unlisten just because the window is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async onThemeChanged(handler) {
    return this.listen(TauriEvent.WINDOW_THEME_CHANGED, handler);
  }
}, BackgroundThrottlingPolicy;
(function(BackgroundThrottlingPolicy2) {
  BackgroundThrottlingPolicy2.Disabled = "disabled", BackgroundThrottlingPolicy2.Throttle = "throttle", BackgroundThrottlingPolicy2.Suspend = "suspend";
})(BackgroundThrottlingPolicy || (BackgroundThrottlingPolicy = {}));
var ScrollBarStyle;
(function(ScrollBarStyle2) {
  ScrollBarStyle2.Default = "default", ScrollBarStyle2.FluentOverlay = "fluentOverlay";
})(ScrollBarStyle || (ScrollBarStyle = {}));
var Effect;
(function(Effect2) {
  Effect2.AppearanceBased = "appearanceBased", Effect2.Light = "light", Effect2.Dark = "dark", Effect2.MediumLight = "mediumLight", Effect2.UltraDark = "ultraDark", Effect2.Titlebar = "titlebar", Effect2.Selection = "selection", Effect2.Menu = "menu", Effect2.Popover = "popover", Effect2.Sidebar = "sidebar", Effect2.HeaderView = "headerView", Effect2.Sheet = "sheet", Effect2.WindowBackground = "windowBackground", Effect2.HudWindow = "hudWindow", Effect2.FullScreenUI = "fullScreenUI", Effect2.Tooltip = "tooltip", Effect2.ContentBackground = "contentBackground", Effect2.UnderWindowBackground = "underWindowBackground", Effect2.UnderPageBackground = "underPageBackground", Effect2.LiquidGlassRegular = "liquidGlassRegular", Effect2.LiquidGlassClear = "liquidGlassClear", Effect2.Mica = "mica", Effect2.Blur = "blur", Effect2.Acrylic = "acrylic", Effect2.Tabbed = "tabbed", Effect2.TabbedDark = "tabbedDark", Effect2.TabbedLight = "tabbedLight";
})(Effect || (Effect = {}));
var EffectState;
(function(EffectState2) {
  EffectState2.FollowsWindowActiveState = "followsWindowActiveState", EffectState2.Active = "active", EffectState2.Inactive = "inactive";
})(EffectState || (EffectState = {}));
async function cursorPosition() {
  return invoke("plugin:window|cursor_position").then((v) => new PhysicalPosition(v));
}

// node_modules/@tauri-apps/api/webview.js
function getCurrentWebview() {
  return new Webview(getCurrentWindow(), window.__TAURI_INTERNALS__.metadata.currentWebview.label, {
    // @ts-expect-error `skip` is not defined in the public API but it is handled by the constructor
    skip: !0
  });
}
async function getAllWebviews() {
  return invoke("plugin:webview|get_all_webviews").then((webviews) => webviews.map((w) => new Webview(new Window(w.windowLabel, {
    // @ts-expect-error `skip` is not defined in the public API but it is handled by the constructor
    skip: !0
  }), w.label, {
    // @ts-expect-error `skip` is not defined in the public API but it is handled by the constructor
    skip: !0
  })));
}
var localTauriEvents2 = ["tauri://created", "tauri://error"], Webview = class {
  /**
   * Creates a new Webview.
   * @example
   * ```typescript
   * import { Window } from '@tauri-apps/api/window'
   * import { Webview } from '@tauri-apps/api/webview'
   * const appWindow = new Window('my-label')
   *
   * appWindow.once('tauri://created', async function() {
   *   const webview = new Webview(appWindow, 'my-label', {
   *     url: 'https://github.com/tauri-apps/tauri',
   *
   *     // create a webview with specific logical position and size
   *     x: 0,
   *     y: 0,
   *     width: 800,
   *     height: 600,
   *   });
   *
   *   webview.once('tauri://created', function () {
   *     // webview successfully created
   *   });
   *   webview.once('tauri://error', function (e) {
   *     // an error happened creating the webview
   *   });
   * });
   * ```
   *
   * @param window the window to add this webview to.
   * @param label The unique webview label. Must be alphanumeric: `a-zA-Z-/:_`.
   * @param options The webview configuration, see {@link WebviewOptions}.
   * @returns The {@link Webview} instance to communicate with the webview.
   *
   * @remarks Requires the `unstable` Cargo feature on the `tauri` crate
   * (`tauri = { version = "2", features = ["unstable"] }`), otherwise the call
   * rejects with an "unstable feature not supported" error. It also requires the
   * `core:webview:allow-create-webview` permission, which is not included in
   * `core:webview:default`.
   */
  constructor(window2, label, options) {
    this.window = window2, this.label = label, this.listeners = /* @__PURE__ */ Object.create(null), options?.skip || invoke("plugin:webview|create_webview", {
      windowLabel: window2.label,
      options: {
        ...options,
        label,
        onNewWindow: typeof options?.onNewWindow == "string" ? { action: options.onNewWindow } : options?.onNewWindow
      }
    }).then(async () => this.emit("tauri://created")).catch(async (e) => this.emit("tauri://error", e));
  }
  /**
   * Gets the Webview for the webview associated with the given label.
   * @example
   * ```typescript
   * import { Webview } from '@tauri-apps/api/webview';
   * const mainWebview = Webview.getByLabel('main');
   * ```
   *
   * @param label The webview label.
   * @returns The Webview instance to communicate with the webview or null if the webview doesn't exist.
   */
  static async getByLabel(label) {
    var _a;
    return (_a = (await getAllWebviews()).find((w) => w.label === label)) !== null && _a !== void 0 ? _a : null;
  }
  /**
   * Get an instance of `Webview` for the current webview.
   */
  static getCurrent() {
    return getCurrentWebview();
  }
  /**
   * Gets a list of instances of `Webview` for all available webviews.
   */
  static async getAll() {
    return getAllWebviews();
  }
  /**
   * Listen to an emitted event on this webview.
   *
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * const unlisten = await getCurrentWebview().listen<string>('state-changed', (event) => {
   *   console.log(`Got error: ${payload}`);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param handler Event handler.
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener is removed automatically when this webview is destroyed,
   * so you do not need to unlisten just because the webview is closing. Do call the
   * returned function when the listener's own scope ends, e.g. on page navigation
   * or when a component unmounts.
   */
  async listen(event, handler) {
    return this._handleTauriEvent(event, handler) ? () => {
      let listeners = this.listeners[event];
      listeners.splice(listeners.indexOf(handler), 1);
    } : listen(event, handler, {
      target: { kind: "Webview", label: this.label }
    });
  }
  /**
   * Listen to an emitted event on this webview only once.
   *
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * const unlisten = await getCurrentWebview().once<null>('initialized', (event) => {
   *   console.log(`Webview initialized!`);
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param handler Event handler.
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listener removes itself after the first event and is also removed
   * automatically when this webview is destroyed. Do call the returned function if
   * the listener's own scope ends before the event arrives.
   */
  async once(event, handler) {
    return this._handleTauriEvent(event, handler) ? () => {
      let listeners = this.listeners[event];
      listeners.splice(listeners.indexOf(handler), 1);
    } : once(event, handler, {
      target: { kind: "Webview", label: this.label }
    });
  }
  /**
   * Emits an event to all {@link EventTarget|targets}.
   *
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().emit('webview-loaded', { loggedIn: true, token: 'authToken' });
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param payload Event payload.
   */
  async emit(event, payload) {
    if (localTauriEvents2.includes(event)) {
      for (let handler of this.listeners[event] || [])
        handler({
          event,
          id: -1,
          payload
        });
      return;
    }
    return emit(event, payload);
  }
  /**
   * Emits an event to all {@link EventTarget|targets} matching the given target.
   *
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().emitTo('main', 'webview-loaded', { loggedIn: true, token: 'authToken' });
   * ```
   *
   * @param target Label of the target Window/Webview/WebviewWindow or raw {@link EventTarget} object.
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param payload Event payload.
   */
  async emitTo(target, event, payload) {
    if (localTauriEvents2.includes(event)) {
      for (let handler of this.listeners[event] || [])
        handler({
          event,
          id: -1,
          payload
        });
      return;
    }
    return emitTo(target, event, payload);
  }
  /** @ignore */
  _handleTauriEvent(event, handler) {
    return localTauriEvents2.includes(event) ? (event in this.listeners ? this.listeners[event].push(handler) : this.listeners[event] = [handler], !0) : !1;
  }
  // Getters
  /**
   * The position of the top-left hand corner of the webview's client area relative to the top-left hand corner of the desktop.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * const position = await getCurrentWebview().position();
   * ```
   *
   * @returns The webview's position, in physical pixels.
   *
   * @remarks Uses the `core:webview:allow-webview-position` permission, which is
   * part of `core:webview:default`.
   */
  async position() {
    return invoke("plugin:webview|webview_position", {
      label: this.label
    }).then((p) => new PhysicalPosition(p));
  }
  /**
   * The physical size of the webview's client area.
   * The client area is the content of the webview, excluding the title bar and borders.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * const size = await getCurrentWebview().size();
   * ```
   *
   * @returns The webview's size, in physical pixels.
   *
   * @remarks Uses the `core:webview:allow-webview-size` permission, which is part
   * of `core:webview:default`.
   */
  async size() {
    return invoke("plugin:webview|webview_size", {
      label: this.label
    }).then((s) => new PhysicalSize(s));
  }
  // Setters
  /**
   * Closes the webview.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().close();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-webview-close` permission (not
   * included in `core:webview:default`).
   */
  async close() {
    return invoke("plugin:webview|webview_close", {
      label: this.label
    });
  }
  /**
   * Resizes the webview.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * import { LogicalSize } from '@tauri-apps/api/dpi';
   * await getCurrentWebview().setSize(new LogicalSize(600, 500));
   * ```
   *
   * @param size The logical or physical size.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-set-webview-size` permission (not
   * included in `core:webview:default`).
   */
  async setSize(size) {
    return invoke("plugin:webview|set_webview_size", {
      label: this.label,
      value: size instanceof Size ? size : new Size(size)
    });
  }
  /**
   * Sets the webview position.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * import { LogicalPosition } from '@tauri-apps/api/dpi';
   * await getCurrentWebview().setPosition(new LogicalPosition(600, 500));
   * ```
   *
   * @param position The new position, in logical or physical pixels, relative to
   * the top-left corner of the hosting window.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-set-webview-position` permission (not
   * included in `core:webview:default`).
   */
  async setPosition(position) {
    return invoke("plugin:webview|set_webview_position", {
      label: this.label,
      value: position instanceof Position ? position : new Position(position)
    });
  }
  /**
   * Bring the webview to front and focus.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().setFocus();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-set-webview-focus` permission (not
   * included in `core:webview:default`).
   */
  async setFocus() {
    return invoke("plugin:webview|set_webview_focus", {
      label: this.label
    });
  }
  /**
   * Sets whether the webview should automatically grow and shrink its size and position when the parent window resizes.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().setAutoResize(true);
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-set-webview-auto-resize` permission
   * (not included in `core:webview:default`).
   */
  async setAutoResize(autoResize) {
    return invoke("plugin:webview|set_webview_auto_resize", {
      label: this.label,
      value: autoResize
    });
  }
  /**
   * Hide the webview.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().hide();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-webview-hide` permission (not
   * included in `core:webview:default`).
   */
  async hide() {
    return invoke("plugin:webview|webview_hide", {
      label: this.label
    });
  }
  /**
   * Show the webview.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().show();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-webview-show` permission (not
   * included in `core:webview:default`).
   */
  async show() {
    return invoke("plugin:webview|webview_show", {
      label: this.label
    });
  }
  /**
   * Set webview zoom level.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().setZoom(1.5);
   * ```
   *
   * @param scaleFactor The zoom level, where `1` is 100%.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-set-webview-zoom` permission (not
   * included in `core:webview:default`).
   */
  async setZoom(scaleFactor) {
    return invoke("plugin:webview|set_webview_zoom", {
      label: this.label,
      value: scaleFactor
    });
  }
  /**
   * Moves this webview to the window with the given label.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().reparent('other-window');
   * ```
   *
   * @param window The target window, or its label.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-reparent` permission (not included in
   * `core:webview:default`).
   */
  async reparent(window2) {
    return invoke("plugin:webview|reparent", {
      label: this.label,
      window: typeof window2 == "string" ? window2 : window2.label
    });
  }
  /**
   * Clears all browsing data for this webview: cookies, localStorage, IndexedDB,
   * caches and any other data the webview stores for the loaded origins.
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().clearAllBrowsingData();
   * ```
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-clear-all-browsing-data` permission
   * (not included in `core:webview:default`).
   */
  async clearAllBrowsingData() {
    return invoke("plugin:webview|clear_all_browsing_data");
  }
  /**
   * Specify the webview background color.
   *
   * #### Platform-specific:
   *
   * - **macOS / iOS**: Not implemented.
   * - **Windows**:
   *   - On Windows 7, transparency is not supported and the alpha value will be ignored.
   *   - On Windows higher than 7: translucent colors are not supported so any alpha value other than `0` will be replaced by `255`
   *
   * @example
   * ```typescript
   * import { getCurrentWebview } from '@tauri-apps/api/webview';
   * await getCurrentWebview().setBackgroundColor('#2f2f2f');
   * // or with an RGBA tuple, or `null` to restore the default background
   * await getCurrentWebview().setBackgroundColor([47, 47, 47, 255]);
   * ```
   *
   * @param color The new background color, or `null` to reset it.
   * @returns A promise indicating the success or failure of the operation.
   *
   * @remarks Requires the `core:webview:allow-set-webview-background-color`
   * permission (not included in `core:webview:default`).
   *
   * @since 2.1.0
   */
  async setBackgroundColor(color) {
    return invoke("plugin:webview|set_webview_background_color", {
      label: this.label,
      value: color
    });
  }
  // Listeners
  /**
   * Listen to a file drop event.
   * The listener is triggered when the user hovers the selected files on the webview,
   * drops the files or cancels the operation.
   *
   * @example
   * ```typescript
   * import { getCurrentWebview } from "@tauri-apps/api/webview";
   * const unlisten = await getCurrentWebview().onDragDropEvent((event) => {
   *  if (event.payload.type === 'over') {
   *    console.log('User hovering', event.payload.position);
   *  } else if (event.payload.type === 'drop') {
   *    console.log('User dropped', event.payload.paths);
   *  } else {
   *    console.log('File drop cancelled');
   *  }
   * });
   *
   * // call unlisten when your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * When the debugger panel is open, the drop position of this event may be inaccurate due to a known limitation.
   * To retrieve the correct drop position, please detach the debugger.
   *
   * @returns A promise resolving to a function to unlisten to the event.
   *
   * @remarks The listeners are removed automatically when this webview is
   * destroyed. Do call the returned function when the listener's own scope ends,
   * e.g. on page navigation or when a component unmounts.
   */
  async onDragDropEvent(handler) {
    let unlistenDragEnter = await this.listen(TauriEvent.DRAG_ENTER, (event) => {
      handler({
        ...event,
        payload: {
          type: "enter",
          paths: event.payload.paths,
          position: new PhysicalPosition(event.payload.position)
        }
      });
    }), unlistenDragOver = await this.listen(TauriEvent.DRAG_OVER, (event) => {
      handler({
        ...event,
        payload: {
          type: "over",
          position: new PhysicalPosition(event.payload.position)
        }
      });
    }), unlistenDragDrop = await this.listen(TauriEvent.DRAG_DROP, (event) => {
      handler({
        ...event,
        payload: {
          type: "drop",
          paths: event.payload.paths,
          position: new PhysicalPosition(event.payload.position)
        }
      });
    }), unlistenDragLeave = await this.listen(TauriEvent.DRAG_LEAVE, (event) => {
      handler({ ...event, payload: { type: "leave" } });
    });
    return async () => {
      await Promise.all([
        unlistenDragEnter(),
        unlistenDragDrop(),
        unlistenDragOver(),
        unlistenDragLeave()
      ]);
    };
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/abstractions/0_core.js
var Widget_0 = class {
  _windowId = "";
  /** current webview where the widget is running */
  webview = getCurrentWebview();
  /** current window where the widget is running */
  window = getCurrentWindow();
  /** Returns the current window id of the widget */
  get windowId() {
    return this._windowId;
  }
  async prepare() {
    this._windowId = await invoke2(SeelenCommand.GetSelfWindowId);
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/abstractions/1_rect.js
var _sizeSubs;
function registerSizeChange(cb) {
  return _sizeSubs || (_sizeSubs = /* @__PURE__ */ new Set(), getCurrentWindow().onResized(({ payload }) => {
    _sizeSubs.forEach((cb2) => cb2(payload));
  })), _sizeSubs.add(cb), () => {
    _sizeSubs.delete(cb);
  };
}
var _posSubs;
function registerPosChange(cb) {
  return _posSubs || (_posSubs = /* @__PURE__ */ new Set(), getCurrentWindow().onMoved(({ payload }) => {
    _posSubs.forEach((cb2) => cb2(payload));
  })), _posSubs.add(cb), () => {
    _posSubs.delete(cb);
  };
}
var Widget_1 = class extends Widget_0 {
  _size = { width: 0, height: 0 };
  _position = { x: 0, y: 0 };
  async prepare() {
    await super.prepare();
    let win = getCurrentWindow();
    registerSizeChange((v) => this._size = v), registerPosChange((v) => this._position = v), this._size = await win.outerSize(), this._position = await win.outerPosition();
  }
  get size() {
    return { ...this._size };
  }
  get position() {
    return { ...this._position };
  }
  get frame() {
    return { ...this._position, ...this._size };
  }
  get rect() {
    return {
      left: this._position.x,
      top: this._position.y,
      right: this._position.x + this._size.width,
      bottom: this._position.y + this._size.height
    };
  }
  onResized(cb) {
    return registerSizeChange(cb);
  }
  onMoved(cb) {
    return registerPosChange(cb);
  }
  onFrameChange(cb) {
    let unsub1 = registerSizeChange((size) => cb({ ...size, ...this._position })), unsub2 = registerPosChange((point) => cb({ ...point, ...this._size }));
    return () => {
      unsub1(), unsub2();
    };
  }
  onRectChange(cb) {
    return this.onFrameChange((frame) => cb({
      left: frame.x,
      top: frame.y,
      right: frame.x + frame.width,
      bottom: frame.y + frame.height
    }));
  }
  async __unsafe_setSelfPosition(rect, ref) {
    await invoke2(SeelenCommand.SetSelfPosition, {
      rect: {
        left: Math.round(rect.left),
        top: Math.round(rect.top),
        right: Math.round(rect.right),
        bottom: Math.round(rect.bottom)
      }
    }), ref.x = rect.left, ref.y = rect.top, ref.width = rect.right - rect.left, ref.height = rect.bottom - rect.top;
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/abstractions/2_triggering.js
var _triggerSubs = /* @__PURE__ */ new Set(), _listenerRegistration;
function registerTrigger(cb) {
  return _listenerRegistration || (_listenerRegistration = getCurrentWebview().listen(SeelenEvent.WidgetTriggered, ({ payload }) => {
    _triggerSubs.forEach((cb2) => cb2(payload));
  }).then(() => {
  }, (error) => {
    _listenerRegistration = void 0, console.error("Could not register the widget trigger listener", error);
  })), _triggerSubs.add(cb), () => {
    _triggerSubs.delete(cb);
  };
}
var Widget_2 = class extends Widget_1 {
  onTrigger(cb) {
    return registerTrigger(cb);
  }
  /**
   * Resolves once the trigger listener (if any) is registered. Pending triggers are delivered
   * as soon as the widget reports `Ready`, so it must not be reported before this.
   */
  async waitTriggerListener() {
    await _listenerRegistration;
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/abstractions/3_autosize.js
var OptimisiticFrame = class {
  x = 0;
  y = 0;
  width = 0;
  height = 0;
  init(widget2) {
    let { x, y, width, height } = widget2.frame;
    this.width = width, this.height = height, this.x = x, this.y = y, widget2.onResized((e) => {
      OPTIMISTIC_FRAME.runExclusive((ref) => {
        ref.width = e.width, ref.height = e.height;
      });
    }), widget2.onMoved((e) => {
      OPTIMISTIC_FRAME.runExclusive((ref) => {
        ref.x = e.x, ref.y = e.y;
      });
    });
  }
}, OPTIMISTIC_FRAME = new Mutex(new OptimisiticFrame()), Widget_3 = class extends Widget_2 {
  autoSize = {
    enabled: !1,
    element: document.body,
    fitOnScreen: !0
  };
  constructor() {
    super(), this.executeAutoSize = this.executeAutoSize.bind(this);
  }
  setupAutoSizer(element, fitOnScreen) {
    this.autoSize = { ...this.autoSize, element, fitOnScreen, enabled: !0 }, this.window.setResizable(!1), this.onTrigger(({ alignX, alignY }) => {
      OPTIMISTIC_FRAME.runExclusive(() => {
        this.autoSize.originX = alignX, this.autoSize.originY = alignY;
      });
    }), new ResizeObserver(this.executeAutoSize).observe(element, {
      box: "border-box"
    });
  }
  async executeAutoSize() {
    let guard = await OPTIMISTIC_FRAME.acquire(), { x, y, width, height } = guard.value, frame = {
      x,
      y,
      width: Math.ceil(this.autoSize.element.scrollWidth * globalThis.window.devicePixelRatio),
      height: Math.ceil(this.autoSize.element.scrollHeight * globalThis.window.devicePixelRatio)
    }, widthDiff = frame.width - width, heightDiff = frame.height - height;
    if (widthDiff === 0 && heightDiff === 0) {
      guard.release();
      return;
    }
    this.autoSize.originX === Alignment.Center ? frame.x -= widthDiff / 2 : this.autoSize.originX === Alignment.End && (frame.x -= widthDiff), this.autoSize.originY === Alignment.Center ? frame.y -= heightDiff / 2 : this.autoSize.originY === Alignment.End && (frame.y -= heightDiff), this.autoSize.fitOnScreen && (frame = fitIntoMonitor(frame));
    try {
      await this.__unsafe_setSelfPosition({
        left: frame.x,
        top: frame.y,
        right: frame.x + frame.width,
        bottom: frame.y + frame.height
      }, guard.value);
    } finally {
      guard.release();
    }
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/abstractions/4_visibility.js
var HIDE_ANIMATION_MAX_MS = 200, debouncedClose = debounce(async () => {
  let window2 = getCurrentWindow();
  await window2.isVisible() || await window2.close();
}, 3e4), Widget_4 = class extends Widget_3 {
  _destroyOnHide = !1;
  /**
   * Incremented on every show/hide call, so any in-flight call can detect it was superseded
   * by a newer one after each `await` and bail out.
   */
  _visibilityToken = 0;
  _visible = !1;
  get visibilityToken() {
    return this._visibilityToken;
  }
  /**
   * Cached visibility, updated synchronously on `show()`/`hide()` calls (a hide in progress counts as hidden).
   * Windows shown/hidden directly via `window.show()`/`window.hide()` are not tracked.
   */
  get visible() {
    return this._visible;
  }
  _visibilitySubs = /* @__PURE__ */ new Set();
  /**
   * Called synchronously when `show()`/`hide()` change the cached visibility, before the hide
   * animation plays (so the widget can follow it).
   */
  onVisibilityChange(cb) {
    return this._visibilitySubs.add(cb), () => {
      this._visibilitySubs.delete(cb);
    };
  }
  setVisible(visible2) {
    this._visible !== visible2 && (this._visible = visible2, this._visibilitySubs.forEach((cb) => cb(visible2)));
  }
  async show() {
    let token = ++this._visibilityToken;
    this.setVisible(!0), debouncedClose.cancel(), await this.window.show(), token === this._visibilityToken && delete globalThis.document.documentElement.dataset.widgetHidden;
  }
  async hide() {
    let token = ++this._visibilityToken;
    globalThis.document.documentElement.dataset.widgetHidden = "", this.setVisible(!1), await this.waitHideAnimations(), token === this._visibilityToken && (await this.window.hide(), this._destroyOnHide && token === this._visibilityToken && debouncedClose());
  }
  /**
   * Resolves once the finite animations/transitions triggered by the visibility change end.
   * Canceled animations (e.g. a transition reversed by a new show) also resolve it.
   */
  async waitHideAnimations() {
    let animations = globalThis.document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().iterations !== 1 / 0);
    if (animations.length === 0)
      return;
    let timeout;
    await Promise.race([
      Promise.allSettled(animations.map((animation) => animation.finished)),
      new Promise((resolve) => timeout = setTimeout(resolve, HIDE_ANIMATION_MAX_MS))
    ]), clearTimeout(timeout);
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/abstractions/mod.js
var WidgetBasics = class extends Widget_4 {
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/hover.js
var HOVER_OUT_GRACE_MS = 150, HoverDismissal = class {
  popupRect;
  hide;
  pointer;
  stopListening = null;
  hideDelayed;
  constructor(popupRect, hide, pointer) {
    this.popupRect = popupRect, this.hide = hide, this.pointer = pointer, this.hideDelayed = debounce(() => {
      this.stop(), this.hide().catch(console.error);
    }, HOVER_OUT_GRACE_MS);
  }
  /** Arms (or re-anchors) the dismissal. */
  start(anchor) {
    this.stop();
    let active = !0, movedSinceSample = !1, unlisten = this.pointer.subscribe((x, y) => {
      active && (movedSinceSample = !0, this.checkPosition(x, y, anchor));
    });
    this.stopListening = () => {
      active = !1, unlisten.then((unsubscribe) => unsubscribe()).catch(console.error);
    }, unlisten.then(async () => {
      if (!active)
        return;
      movedSinceSample = !1;
      let { x, y } = await this.pointer.position();
      active && !movedSinceSample && this.checkPosition(x, y, anchor);
    }).catch(console.error);
  }
  checkPosition(x, y, anchor) {
    isInsideHoverBridge(x, y, this.popupRect(), anchor) ? this.hideDelayed.cancel() : this.hideDelayed.pending() || this.hideDelayed();
  }
  /** Releases the listener. */
  stop() {
    this.hideDelayed.cancel(), this.stopListening?.(), this.stopListening = null;
  }
};
function isInsideHoverBridge(x, y, popup, anchor) {
  let left = anchor ? Math.min(popup.left, anchor.left) : popup.left, top = anchor ? Math.min(popup.top, anchor.top) : popup.top, right = anchor ? Math.max(popup.right, anchor.right) : popup.right, bottom = anchor ? Math.max(popup.bottom, anchor.bottom) : popup.bottom;
  return x >= left && x <= right && y >= top && y <= bottom;
}

// node_modules/@seelen-ui/lib/dist/esm/src/resource/widget/mod.js
var Widget = class _Widget extends WidgetBasics {
  /**
   * Alternative accesor for the current running widget.\
   * Will throw if the library is being used on a non Seelen UI environment
   */
  static getCurrent() {
    let scope = globalThis;
    if (!scope.__SLU_WIDGET)
      throw new Error("The library is being used on a non Seelen UI environment");
    return scope.__SLU_WIDGET_INSTANCE || (scope.__SLU_WIDGET_INSTANCE = new _Widget(scope.__SLU_WIDGET));
  }
  /** The current running widget */
  static get self() {
    return _Widget.getCurrent();
  }
  /** widget id */
  id;
  /** widget definition */
  def;
  /** decoded widget instance information */
  decoded;
  runtimeState = {
    initialized: !1,
    ready: !1
  };
  constructor(widget2) {
    super(), this.def = widget2;
    let [id, query] = getDecodedWebviewLabel(), params = new URLSearchParams(query), paramsObj = Object.freeze(Object.fromEntries(params));
    this.id = id, this.decoded = Object.freeze({
      label: `${id}${query ? `?${query}` : ""}`,
      monitorId: paramsObj.monitorId || null,
      instanceId: paramsObj.instanceId || null,
      params: Object.freeze(Object.fromEntries(params))
    });
  }
  /** Returns if the widget is ready */
  get isReady() {
    return this.runtimeState.ready;
  }
  /** Returns the default config of the widget, declared on the widget definition */
  getDefaultConfig() {
    let config = { enabled: !0 };
    for (let definition of this.def.settings)
      Object.assign(config, getDefinitionDefaultValues(definition));
    return config;
  }
  /** Will apply the recommended settings for a desktop widget */
  applyDesktopPreset() {
  }
  /** Will apply the recommended settings for an overlay widget */
  applyOverlayPreset() {
  }
  /** Will apply the recommended settings for a popup widget */
  applyPopupPreset(toggleOnTrigger) {
    let hoverDismissal = new HoverDismissal(() => this.rect, () => this.hide(), {
      subscribe: (onMove) => subscribe(SeelenEvent.GlobalMouseMove, ({ payload: [x, y] }) => onMove(x, y)),
      position: cursorPosition
    }), focusable = !0, triggerToken = 0;
    this.onVisibilityChange((visible2) => {
      visible2 || hoverDismissal.stop();
    }), this.preReadyTasks.push(getCurrentWebview().listen(SeelenEvent.WidgetDismissed, () => {
      triggerToken++, hoverDismissal.stop(), this.visible && this.hide().catch(console.error);
    }).then(() => {
    })), this.onTrigger(async ({ desiredPosition, alignX, alignY, source, anchorRect }) => {
      let token = ++triggerToken, visToken = this.visibilityToken, isCancelled = () => token !== triggerToken || visToken !== this.visibilityToken, hover = source === TriggerSource.Hover;
      if (toggleOnTrigger && !hover && this.visible) {
        await this.hide();
        return;
      }
      if (desiredPosition && (await this.adjustAndSetPosition(desiredPosition.x, desiredPosition.y, alignX, alignY), isCancelled()) || focusable === hover && (focusable = !hover, await this.window.setFocusable(focusable), isCancelled()))
        return;
      let showPromise = this.show();
      if (visToken = this.visibilityToken, await showPromise, !isCancelled()) {
        if (hover)
          hoverDismissal.start(anchorRect ?? null);
        else if (hoverDismissal.stop(), await this.focus(), isCancelled())
          return;
        this.autoSize.enabled && await this.executeAutoSize();
      }
    });
  }
  hideOnFocusLoss() {
    let wasFocused = !1, hideDelayed = debounce(() => {
      this.hide();
    }, 100);
    subscribe(SeelenEvent.GlobalFocusChanged, ({ payload: focused }) => {
      if (focused.id !== this.windowId && focused.ownerId !== this.windowId) {
        wasFocused && hideDelayed(), wasFocused = !1;
        return;
      }
      wasFocused = !0, hideDelayed.cancel();
    });
  }
  /**
   * Will restore the saved position and size of the widget on start,
   * after that will store the position and size of the widget on change.
   */
  async persistPositionAndSize() {
    let storage = globalThis.window.localStorage, [x, y, width, height] = ["x", "y", "width", "height"].map((k) => storage.getItem(`${k}`));
    if (x && y) {
      let frame = await OPTIMISTIC_FRAME.runExclusive((ref) => ({
        x: Number(x),
        y: Number(y),
        width: this.autoSize.enabled ? ref.width : Number(width),
        height: this.autoSize.enabled ? ref.height : Number(height)
      })), safeFrame = fitIntoMonitor(frame);
      await this.setPosition({
        left: safeFrame.x,
        top: safeFrame.y,
        right: safeFrame.x + safeFrame.width,
        bottom: safeFrame.y + safeFrame.height
      });
    }
    this.onMoved(debounce((e) => {
      let { x: x2, y: y2 } = e.payload;
      storage.setItem("x", x2.toString()), storage.setItem("y", y2.toString()), console.info(`Widget position saved: ${x2} ${y2}`);
    }, 500)), this.autoSize.enabled || this.onResized(debounce((e) => {
      let { width: width2, height: height2 } = e.payload;
      storage.setItem("width", width2.toString()), storage.setItem("height", height2.toString()), console.info(`Widget size saved: ${width2} ${height2}`);
    }, 500));
  }
  /**
   * Makes the webview render 1 CSS px = 1 physical px on every monitor.
   *
   * Done natively by pinning the WebView2 rasterization scale to 1.0 and disabling its
   * own monitor DPI tracking. A zoom-based compensation from here (`zoom = 1 / dpr`) is
   * unreliable on multi-monitor/mixed-DPI setups: WebView2 updates its rasterization scale
   * asynchronously after a monitor change and `devicePixelRatio` lags behind `setZoom`,
   * so the correction gets computed from stale readings and overshoots.
   */
  async normalizeDevicePixelRatio() {
    await invoke2(SeelenCommand.NormalizeSelfDevicePixelRatio);
  }
  /**
   * Will initialize the widget based on the preset and mark it as `pending`, this function won't show the widget.
   * This should be called before any other action on the widget. After this you should call
   * `ready` to mark the widget as ready and show it.
   */
  async init(options = {}) {
    if (this.runtimeState.initialized) {
      console.warn("Widget already initialized");
      return;
    }
    switch (this.runtimeState.initialized = !0, await this.prepare(), this._destroyOnHide = options.closeOnHide ?? this.def.lazy, options.normalizeDevicePixelRatio && await this.normalizeDevicePixelRatio(), await initMonitorsState(), await OPTIMISTIC_FRAME.runExclusive((state) => {
      state.init(this);
    }), options.autoSizeByContent && this.setupAutoSizer(options.autoSizeByContent, options.autoSizeFitOnScreen ?? !0), (options.saveAndRestoreLastRect ?? this.def.preset === WidgetPreset.Desktop) && await this.persistPositionAndSize(), (options.hideOnFocusLoss ?? this.def.preset === WidgetPreset.Popup) && this.hideOnFocusLoss(), this.def.preset) {
      case WidgetPreset.None:
        break;
      case WidgetPreset.Desktop:
        this.applyDesktopPreset();
        break;
      case WidgetPreset.Overlay:
        this.applyOverlayPreset();
        break;
      case WidgetPreset.Popup:
        this.applyPopupPreset(options.toggleOnTrigger ?? !0);
        break;
    }
    (options.useThemes ?? !0) && await startThemingTool(), options.disableCssAnimations ?? !0 ? await disableAnimationsOnPerformanceMode() : console.trace("Animations won't be disabled because widget configuration");
  }
  /** Tasks to be executed before the widget be marked as ready */
  preReadyTasks = [];
  /**
   * Will mark the widget as `ready` and pool pending triggers.
   *
   * If the widget is not lazy this will inmediately show the widget.
   * Lazy widget should be shown on trigger action.
   */
  async ready(options = {}) {
    if (!this.runtimeState.initialized)
      throw new Error("Widget was not initialized before ready");
    if (this.runtimeState.ready) {
      console.warn("Widget is already ready");
      return;
    }
    this.runtimeState.ready = !0;
    let { show = !this.def.lazy } = options, alreadyVisible = await this.window.isVisible();
    this._visible = alreadyVisible, globalThis.document.documentElement.toggleAttribute("data-widget-hidden", !alreadyVisible), globalThis.getComputedStyle(globalThis.document.documentElement).opacity, this.autoSize.enabled && await this.executeAutoSize();
    for (let task of this.preReadyTasks)
      await task;
    globalThis.document.documentElement.dataset.widgetReady = "", await this.waitTriggerListener(), await invoke2(SeelenCommand.SetCurrentWidgetStatus, { status: WidgetStatus.Ready }), show && !alreadyVisible && await this.show();
  }
  _attach = { enabled: !1 };
  /**
   * If for some reason the widget position is changed (like caused by system on system bars addition)
   * this will reposition the widget to the last declared rectangle.
   *
   * Caution: call this only if you are sure not other parts move/resize the widget or will cause flickering.
   */
  attachPosition() {
    this._attach.enabled || this.autoSize.enabled || (this._attach.enabled = !0, this._attach.unsub = this.onRectChange((actual) => {
      if (!this._attach.rect)
        return;
      let old = this._attach.rect;
      (old.left !== actual.left || old.top !== actual.top || old.right !== actual.right || old.bottom !== actual.bottom) && this.setPosition(old);
    }));
  }
  unattachPosition() {
    this._attach.enabled = !1, this._attach.unsub?.(), this._attach.unsub = void 0;
  }
  /**
   * This will adjust the position of the widget based on the current placement and alignX/alignY arguments.
   * This makes the widget fit into the monitor where it was placed, avoiding monitor overflow.
   */
  async adjustAndSetPosition(x, y, alignX, alignY) {
    await OPTIMISTIC_FRAME.runExclusive(async (ref) => {
      let adjusted = adjustPositionByPlacement({
        frame: {
          x,
          y,
          width: ref.width,
          height: ref.height
        },
        originX: alignX,
        originY: alignY
      }), newRect = {
        left: adjusted.x,
        top: adjusted.y,
        right: adjusted.x + adjusted.width,
        bottom: adjusted.y + adjusted.height
      };
      this._attach.enabled && (this._attach.rect = { ...newRect }), await _Widget.self.__unsafe_setSelfPosition(newRect, ref);
    });
  }
  async setPosition(rect) {
    this._attach.enabled && (this._attach.rect = { ...rect }), await OPTIMISTIC_FRAME.runExclusive(async (frame) => {
      await this.__unsafe_setSelfPosition(rect, frame);
    });
  }
  /**
   * Will force foreground the widget.\
   * No need to focus the webview itself, wry moves the focus into it on the window `WM_SETFOCUS`.
   */
  async focus() {
    await invoke2(SeelenCommand.RequestFocus).catch(() => {
    });
  }
};
function getDecodedWebviewLabel() {
  let encondedLabel = getCurrentWebview().label, decodedLabel = new TextDecoder().decode(decodeBase64Url(encondedLabel)), [id, query] = decodedLabel.split("?");
  if (!id)
    throw new Error("Missing widget id on webview label");
  return [id, query];
}
function getDefinitionDefaultValues(definition) {
  let config = {};
  if ("group" in definition)
    for (let item of definition.group.items)
      Object.assign(config, getDefinitionDefaultValues(item));
  else {
    let item = definition;
    "key" in item && "defaultValue" in item && (config[item.key] = item.defaultValue);
  }
  return config;
}
function decodeBase64Url(input) {
  let binary = atob(input.replaceAll("-", "+").replaceAll("_", "/"));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

// node_modules/@seelen-ui/lib/dist/esm/src/state/settings/mod.js
var Settings = class {
  inner;
  constructor(inner) {
    this.inner = inner, Object.assign(this, this.inner);
  }
  static default() {
    return newFromInvoke(this, SeelenCommand.StateGetDefaultSettings);
  }
  static getAsync() {
    return newFromInvoke(this, SeelenCommand.StateGetSettings);
  }
  static onChange(cb) {
    return newOnEvent(cb, this, SeelenEvent.StateSettingsChanged);
  }
  static loadCustom(path) {
    return newFromInvoke(this, SeelenCommand.StateGetSettings, { path });
  }
  /**
   * Returns the settings for the current widget, taking in care of the replicas
   * the returned object will be a merge of:
   * - the default settings set on the widget definition
   * - the stored user settings
   * - the instance patch settings (if apply)
   * - the monitor patch settings (if apply)
   */
  getCurrentWidgetConfig() {
    let currentWidget = Widget.getCurrent(), widgetId = currentWidget.id, { monitorId, instanceId } = currentWidget.decoded, root = this.inner.byWidget[widgetId], instance = instanceId ? root?.$instances?.[instanceId] : void 0, monitor2 = monitorId ? this.inner.monitorsV3[monitorId]?.byWidget[widgetId] : void 0;
    return {
      ...currentWidget.getDefaultConfig(),
      ...root || {},
      ...instance || {},
      ...monitor2 || {}
    };
  }
  /** Will store the settings on disk */
  save() {
    return invoke2(SeelenCommand.StateWriteSettings, { settings: this.inner });
  }
};

// node_modules/@seelen-ui/lib/dist/esm/src/resource/icon_pack/mod.js
var IconPackList = class extends List {
  static getAsync() {
    return newFromInvoke(this, SeelenCommand.StateGetIconPacks);
  }
  static onChange(cb) {
    return newOnEvent(cb, this, SeelenEvent.StateIconPacksChanged);
  }
}, IconPackManager = class _IconPackManager {
  _availableIconPacks;
  _activeIconPackIds;
  callbacks = /* @__PURE__ */ new Set();
  unlisteners = [];
  isListeningForChanges = !1;
  /// list of active icon packs and fully resolved paths
  activeIconPacks = [];
  constructor(_availableIconPacks, _activeIconPackIds) {
    this._availableIconPacks = _availableIconPacks, this._activeIconPackIds = _activeIconPackIds;
  }
  get iconPacks() {
    return this._availableIconPacks;
  }
  get activeIconPackIds() {
    return this._activeIconPackIds;
  }
  resolveAvailableIcons() {
    for (let pack of this._availableIconPacks) {
      let path = `${pack.metadata.path}`;
      pack.missing && (pack.missing = resolveIcon(path, pack.missing));
      for (let entry of pack.entries)
        entry.type === "unique" && (entry.path = entry.path?.toLowerCase() || null), entry.type === "shared" && (entry.extension = entry.extension.toLowerCase()), entry.icon && (entry.icon = resolveIcon(path, entry.icon));
    }
  }
  cacheActiveIconPacks() {
    this.activeIconPacks = [];
    for (let key of this._activeIconPackIds.toReversed()) {
      let pack = this._availableIconPacks.find((p) => p.id === key);
      pack && this.activeIconPacks.push(pack);
    }
  }
  /**
   * Creates an instance of IconPackManager. This intance will be updated when
   * the list of icon packs or the settings changes, so just having one global instance is enough.
   *
   * @returns A new instance of IconPackManager
   */
  static async create() {
    let instance = new _IconPackManager((await IconPackList.getAsync()).asArray(), (await Settings.getAsync()).inner.activeIconPacks);
    return instance.resolveAvailableIcons(), instance.cacheActiveIconPacks(), instance;
  }
  /**
   * Registers a callback to be invoked when the list of active icon packs changes.
   * This method also sets up listeners to detect changes in the icon pack list and
   * the active icon packs settings. If no callbacks are registered beforehand, the
   * listeners are initialized. When no callbacks remain registered, the listeners are stopped.
   *
   * @param {() => void} cb - The callback to be invoked when the list of active icon packs changes.
   *                          This callback takes no arguments and returns no value.
   * @returns {Promise<UnlistenFn>} A promise that resolves to an `UnlistenFn` function. When invoked,
   *                                this function unregisters the callback and stops listening for changes
   *                                if no other callbacks are registered.
   *
   * @example
   * const manager = await IconPackManager.create();
   * const unlisten = await manager.onChange(() => {
   *   console.log("Icon packs changed: ", manager.actives);
   * });
   *
   * // Later, to stop listening for changes:
   * unlisten();
   *
   * @remarks
   * - The `this` context inside the callback refers to the `IconPackManager` instance, provided the callback
   *   is not rebound to another context (e.g., using `bind`, `call`, or `apply`).
   * - If the callback is defined as an arrow function, `this` will be lexically bound to the surrounding context.
   * - If the callback is a regular function, ensure it is bound correctly to avoid `this` being `undefined` (in strict mode)
   *   or the global object (in non-strict mode).
   *
   * @see {@link IconPackManager} for the class this method belongs to.
   * @see {@link UnlistenFn} for the type of the function returned by this method.
   */
  async onChange(cb) {
    if (this.callbacks.add(cb), !this.isListeningForChanges) {
      this.isListeningForChanges = !0;
      let unlistenerIcons = await IconPackList.onChange((list) => {
        this._availableIconPacks = JSON.parse(JSON.stringify(list.all())), this.resolveAvailableIcons(), this.cacheActiveIconPacks(), this.callbacks.forEach((cb2) => cb2());
      }), unlistenerSettings = await Settings.onChange((settings) => {
        this._activeIconPackIds = settings.inner.activeIconPacks, this.cacheActiveIconPacks(), this.callbacks.forEach((cb2) => cb2());
      });
      this.unlisteners = [unlistenerIcons, unlistenerSettings];
    }
    return () => {
      this.callbacks.delete(cb), this.callbacks.size === 0 && (this.unlisteners.forEach((unlisten) => unlisten()), this.unlisteners = [], this.isListeningForChanges = !1);
    };
  }
  getIconEntry(args) {
    let { path, umid, __seen = /* @__PURE__ */ new Set() } = args;
    if (!path && !umid)
      return null;
    let lowerPath = path?.toLowerCase(), lastDot = lowerPath?.lastIndexOf("."), lastSlash = lowerPath?.lastIndexOf("\\") ?? -1, extension = lastDot !== void 0 && lastDot > lastSlash ? lowerPath.slice(lastDot + 1) : void 0;
    lowerPath && __seen.add(lowerPath);
    for (let pack of this.activeIconPacks) {
      let entry;
      if (umid && (entry = pack.entries.find((e) => e.type === "unique" && !!e.umid && e.umid === umid)), !entry && lowerPath && (entry = pack.entries.find((e) => {
        if (e.type !== "unique" || !e.path)
          return !1;
        if (e.path === lowerPath)
          return !0;
        if (extension === "exe") {
          let filename = lowerPath.split("\\").pop();
          if (filename && (e.path === filename || e.path.endsWith("\\" + filename)))
            return !0;
        }
        return !1;
      })), entry) {
        if (entry.redirect)
          return __seen.has(entry.redirect) ? null : (__seen.add(entry.redirect), this.getIconEntry({ path: entry.redirect, __seen }));
        if (entry.icon)
          return entry;
      }
    }
    if (!extension)
      return null;
    for (let pack of this.activeIconPacks) {
      let entry = pack.entries.find((e) => e.type === "shared" && e.extension === extension);
      if (entry)
        return entry;
    }
    return null;
  }
  getIconPath(args) {
    return this.getIconEntry(args)?.icon || null;
  }
  getIcon({ path, umid }) {
    let iconPath = this.getIconPath({ path, umid });
    return iconPath ? resolveAsSrc(iconPath) : null;
  }
  /**
   * Will return the special missing icon path from the highest priority icon pack.
   * If no icon pack haves a missing icon, will return null.
   */
  getMissingIconPath() {
    for (let pack of this.activeIconPacks)
      if (pack.missing)
        return pack.missing;
    return null;
  }
  /**
   * Will return the special missing icon SRC from the highest priority icon pack.
   * If no icon pack haves a missing icon, will return null.
   */
  getMissingIcon() {
    let iconPath = this.getMissingIconPath();
    return iconPath ? resolveAsSrc(iconPath) : null;
  }
  /**
   * Will return the specific icon entry from the highest priority icon pack.
   * If no icon pack haves the searched icon, will return null.
   */
  getCustomIconEntry(name) {
    for (let pack of this.activeIconPacks) {
      let entry = pack.entries.find((e) => e.type === "custom" && e.key === name);
      if (entry)
        return entry;
    }
    return null;
  }
  /**
   * Will return the specific icon path from the highest priority icon pack.
   * If no icon pack haves the searched icon, will return null.
   */
  getCustomIconPath(name) {
    return this.getCustomIconEntry(name)?.icon || null;
  }
  /**
   * Will return the specific icon SRC from the highest priority icon pack.
   * If no icon pack haves the searched icon, will return null.
   */
  getCustomIcon(name) {
    let iconPath = this.getCustomIconPath(name);
    return iconPath ? resolveAsSrc(iconPath) : null;
  }
  /**
   * This method doesn't take in care icon packs, just extracts the inherited icon into system's icon pack
   * if it's not already there.
   *
   * @param filePath The path to the app could be umid o full path
   * @example
   * const iconPath = instance.extractIcon({
   *   path: "C:\\Program Files\\Steam\\steam.exe"
   * });
   * const iconPath = instance.extractIcon({
   *   umid: "Seelen.SeelenUI_p6yyn03m1894e!App"
   * });
   */
  static requestIconExtraction(obj) {
    return invoke2(SeelenCommand.GetIcon, obj);
  }
  /**
   * This will delete all stored icons on the system icon pack.\
   * All icons should be regenerated after calling this method.
   */
  static clearCachedIcons() {
    return invoke2(SeelenCommand.StateDeleteCachedIcons);
  }
};
function resolveIcon(parent, icon) {
  return {
    base: icon.base ? `${parent}\\${icon.base}` : null,
    light: icon.light ? `${parent}\\${icon.light}` : null,
    dark: icon.dark ? `${parent}\\${icon.dark}` : null,
    mask: icon.mask ? `${parent}\\${icon.mask}` : null,
    isAproximatelySquare: icon.isAproximatelySquare
  };
}
function resolveAsSrc(icon) {
  return {
    base: icon.base ? convertFileSrc(icon.base) : null,
    light: icon.light ? convertFileSrc(icon.light) : null,
    dark: icon.dark ? convertFileSrc(icon.dark) : null,
    mask: icon.mask ? convertFileSrc(icon.mask) : null,
    isAproximatelySquare: icon.isAproximatelySquare
  };
}

// src/ha.js
function localUrl(u) {
  try {
    let x = new URL(u), h = x.hostname;
    return (/^(?:10\.|127\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|169\.254\.|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)[\d.]+$/.test(h) || h === "localhost" || /\.(?:local|lan|home|home\.arpa|localdomain)$/i.test(h) || !/[.:]/.test(h)) && /^https?:$/.test(x.protocol) ? x : null;
  } catch {
    return null;
  }
}
var HA = class {
  constructor(on2) {
    this.on = on2, this.states = {}, this.registry = [], this.status = "off", this.retry = 0, this.gen = 0;
  }
  set(s) {
    this.status = s, this.on();
  }
  stop() {
    this.gen++, clearTimeout(this.timer), clearInterval(this.ping), this.ws?.close(), this.ws = null, this.states = {};
  }
  start(url, token) {
    this.stop();
    let u = localUrl(url), gen = this.gen;
    if (!u) return this.set("adresse");
    if (!token)
      return this.set("jeton"), this.probe(u, gen);
    this.set("connexion"), this.origin = u.origin;
    let ws = this.ws = new WebSocket(`${u.protocol === "https:" ? "wss" : "ws"}://${u.host}/api/websocket`);
    this.id = 0, this.wait = /* @__PURE__ */ new Map();
    let bad = !1, alive = Date.now(), again = () => {
      if (gen === this.gen) {
        if (clearInterval(this.ping), this.wait.forEach((w) => w.no(new Error("déconnecté"))), this.wait.clear(), bad) return this.set("refus");
        this.set("hors ligne"), this.timer = setTimeout(() => gen === this.gen && this.start(url, token), Math.min(6e4, 3e3 * 2 ** this.retry++));
      }
    };
    ws.onclose = again, ws.onmessage = async ({ data }) => {
      if (gen !== this.gen) return;
      alive = Date.now();
      let m = JSON.parse(data);
      if (m.type === "auth_required") ws.send(JSON.stringify({ type: "auth", access_token: token }));
      else if (m.type === "auth_invalid")
        bad = !0, ws.close();
      else if (m.type === "auth_ok") {
        this.retry = 0, this.ping = setInterval(() => {
          Date.now() - alive > 75e3 ? ws.close() : this.call({ type: "ping" }).catch(() => {
          });
        }, 3e4);
        try {
          this.registry = await this.call({ type: "config/entity_registry/list" });
        } catch {
          this.registry = [];
        }
        try {
          let l = await this.call({ type: "get_states" });
          this.states = Object.fromEntries(l.map((s) => [s.entity_id, { s: s.state, a: s.attributes }]));
        } catch {
        }
        gen === this.gen && (this.set("ok"), this.follow());
      } else if (m.type === "result" || m.type === "pong") {
        let w = this.wait.get(m.id);
        this.wait.delete(m.id), w && (m.type === "pong" || m.success ? w.yes(m.result) : w.no(new Error(m.error?.message || "refusé")));
      } else if (m.type === "event" && m.id === this.sub) {
        let e = m.event;
        for (let [k, v] of Object.entries(e.a || {})) this.states[k] = { s: v.s, a: v.a || {} };
        for (let [k, v] of Object.entries(e.c || {})) {
          let o = this.states[k] || { s: "", a: {} }, p = v["+"] || {}, a = { ...o.a, ...p.a || {} };
          for (let x of v["-"]?.a || []) delete a[x];
          this.states[k] = { s: p.s ?? o.s, a };
        }
        for (let k of e.r || []) delete this.states[k];
        this.on();
      }
    };
  }
  /** Sans jeton : vérifie seulement que Home Assistant répond, sans tentative de connexion. */
  probe(u, gen) {
    this.up = null;
    try {
      let ws = new WebSocket(`${u.protocol === "https:" ? "wss" : "ws"}://${u.host}/api/websocket`), end = (v) => {
        gen === this.gen && this.up === null && (this.up = v, this.on()), ws.onclose = null, ws.close();
      };
      ws.onmessage = () => end(!0), ws.onclose = () => end(!1);
    } catch {
      this.up = !1;
    }
  }
  call(msg) {
    return new Promise((yes, no) => {
      if (this.ws?.readyState !== 1) return no(new Error("déconnecté"));
      let id = ++this.id;
      this.wait.set(id, { yes, no }), this.ws.send(JSON.stringify({ id, ...msg })), msg.type === "subscribe_entities" && (this.sub = id);
    });
  }
  /** Ne suit que les entités utiles, pas toute la maison. */
  async follow(ids = this.want?.() || []) {
    if (this.status !== "ok") return;
    let old = this.sub;
    old && this.call({ type: "unsubscribe_events", subscription: old }).catch(() => {
    }), this.sub = 0, ids.length && await this.call({ type: "subscribe_entities", entity_ids: ids }).catch((e) => console.warn("abonnement", e));
  }
  /** Retrouve l'imprimante Bambu Lab quel que soit le nom choisi dans Home Assistant. Les commandes ne sont
   *  proposées que si le numéro de série prouve qu'elles appartiennent bien à l'imprimante affichée. */
  printer() {
    if (this.cached?.of === this.registry) return this.cached.out;
    let KEYS2 = { progress: ["print_progress"], status: ["print_status"], left: ["remaining_time"], task: ["subtask_name", "task_name"] }, out = {}, uid = (e) => String(e.unique_id || ""), reg = this.registry.filter((e) => e.platform === "bambu_lab" && !e.disabled_by), serial = null;
    for (let [k, names] of Object.entries(KEYS2)) for (let n of names)
      out[k] ||= reg.find((e) => (!serial || uid(e).startsWith(`${serial}_`)) && (e.translation_key === n || uid(e).endsWith(`_${n}`)))?.entity_id, out[k] ||= Object.keys(this.states).find((id) => id.startsWith("sensor.") && id.endsWith(`_${n}`) && /p1s|bambu|x1|a1|p1p|print/i.test(id)), k === "progress" && (serial = (reg.map(uid).find((u, i) => reg[i].entity_id === out.progress) || "").match(/^(.+)_print_progress$/)?.[1] || null);
    if (!out.progress || !out.status) return null;
    let own = (n, dom) => serial && reg.find((e) => uid(e) === `${serial}_${n}` && e.entity_id.startsWith(`${dom}.`))?.entity_id;
    return Object.assign(out, {
      nozzle: own("nozzle_temp", "sensor"),
      nozzleTo: own("target_nozzle_temp", "sensor"),
      bed: own("bed_temp", "sensor"),
      bedTo: own("target_bed_temp", "sensor"),
      layer: own("current_layer", "sensor"),
      layers: own("total_layers", "sensor"),
      pause: own("pause", "button"),
      resume: own("resume", "button"),
      stop: own("stop", "button"),
      cover: own("cover_image", "image"),
      cam: own("camera", "camera") || own("p1p_camera", "image") || own("p1p_camera", "camera")
    }), out.trays = serial ? reg.filter((e) => uid(e).includes(`_${serial}_AMS_`) && /_tray_\d+$/.test(uid(e))).sort((a, b) => uid(a).localeCompare(uid(b), "en", { numeric: !0 })).slice(0, 8).map((e) => e.entity_id) : [], this.cached = { of: this.registry, out }, out;
  }
  /** Adresse locale de l'image d'une caméra ou d'un aperçu, avec le laissez-passer temporaire fourni par Home Assistant. */
  image(id) {
    let v = this.states[id], p = v?.a.entity_picture;
    return v && v.s !== "unavailable" && this.origin && /^\/api\/(camera|image)_proxy\//.test(p || "") ? this.origin + p : null;
  }
  push(id) {
    return this.call({ type: "call_service", domain: "button", service: "press", target: { entity_id: id } });
  }
  controls() {
    let hid = new Set(this.registry.filter((e) => e.hidden_by || e.disabled_by || e.entity_category).map((e) => e.entity_id)), rank = ["scene", "light", "script", "switch", "input_boolean", "fan"];
    return Object.entries(this.states).filter(([id]) => rank.includes(id.split(".")[0]) && !hid.has(id)).map(([id, v]) => ({ id, name: v.a.friendly_name || id, dom: id.split(".")[0] })).sort((a, b) => rank.indexOf(a.dom) - rank.indexOf(b.dom) || a.name.localeCompare(b.name, "fr"));
  }
  press(id) {
    let dom = id.split(".")[0], once2 = dom === "scene" || dom === "script";
    return this.call({ type: "call_service", domain: once2 ? dom : "homeassistant", service: once2 ? "turn_on" : "toggle", target: { entity_id: id } });
  }
}, db = () => new Promise((yes, no) => {
  let r = indexedDB.open("ile-coffre", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("k"), r.onsuccess = () => yes(r.result), r.onerror = () => no(r.error);
}), req = (r) => new Promise((yes, no) => {
  r.onsuccess = () => yes(r.result), r.onerror = () => no(r.error);
});
async function vault() {
  let d = await db(), k = await req(d.transaction("k").objectStore("k").get("k"));
  return k || (k = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, !1, ["encrypt", "decrypt"]), await req(d.transaction("k", "readwrite").objectStore("k").put(k, "k"))), k;
}
var b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u))), un64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function seal(t) {
  let iv = crypto.getRandomValues(new Uint8Array(12));
  return { iv: b64(iv), d: b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await vault(), new TextEncoder().encode(t))) };
}
async function unseal(o) {
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un64(o.iv) }, await vault(), un64(o.d)));
}

// src/apps.js
var keyOf = (a) => (a.umid || a.path || "").toLowerCase(), without = (list, key) => list.flatMap((x) => {
  if (!x.items) return keyOf(x) === key ? [] : [x];
  let items = x.items.filter((a) => keyOf(a) !== key);
  return items.length === x.items.length ? [x] : items.length > 1 ? [{ ...x, items }] : items;
});
function drop(list, from, to, where, name) {
  if (from === to || !list[from] || !list[to]) return list;
  let a = list[from], b = list[to];
  if (where === "in" && !a.items) {
    let box = b.items ? { ...b, items: [...b.items, a] } : { name, items: [b, a] };
    return list.map((x) => x === b ? box : x).filter((x) => x !== a);
  }
  let rest = list.filter((x) => x !== a);
  return rest.splice(rest.indexOf(b) + (where === "before" ? 0 : 1), 0, a), rest;
}
var catalog = (items) => {
  let seen = /* @__PURE__ */ new Set();
  return items.map((i) => ({ name: i.display_name || i.displayName || "", path: i.path, umid: i.umid || null })).filter((a) => a.name && !/uninstall|désinstall|readme|lisez-moi/i.test(a.name) && !seen.has(keyOf(a)) && seen.add(keyOf(a))).sort((a, b) => a.name.localeCompare(b.name, "fr", { sensitivity: "base" }));
}, plain = (s) => s.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function appsTab({ root, store: store2, S: S2, mk: mk2, ibtn: ibtn2, setIcon: setIcon2, redraw: redraw2, T: T2, icon, launch, save: save2, render: render2, load }) {
  let $2 = (s) => root.querySelector(s), grid = $2(".a-grid"), list = $2(".a-list"), name = $2(".a-name"), query = $2(".a-q"), back = $2(".a-back"), all = null, folder = null, moved = !1, top = () => store2().apps, here = () => folder === null ? top() : top()[folder]?.items || [], set = (l) => {
    store2().apps = l, save2(), render2();
  }, setHere = (l) => set(folder === null ? l : top().map((x, i) => i === folder ? { ...x, items: l } : x)), close = () => {
    folder = null;
  };
  setIcon2(back, "back"), back.addEventListener("click", () => {
    close(), render2();
  }), name.addEventListener("input", () => {
    let f = top()[folder];
    f && (f.name = name.value.trim() || T2("Dossier"), save2());
  }), query.addEventListener("input", () => render2());
  function remove(a) {
    if (a.items) return set(top().flatMap((x) => x === a ? x.items : [x]));
    let n = folder === null ? 0 : here().length;
    folder !== null && n <= 2 && close(), set(without(top(), keyOf(a)));
  }
  let pic = (a) => {
    let src = icon(a), letter = () => mk2("b", "ini", (a.name[0] || "?").toUpperCase());
    if (!src) return letter();
    let im = mk2("img");
    return im.draggable = !1, im.onerror = () => im.replaceWith(letter()), im.src = src, im;
  };
  function tile(a, i) {
    let w = mk2("div", `ap ${a.items ? "dir" : ""}`), face = mk2("span", "a-i");
    return w.title = a.name, w.dataset.n = i, face.append(...a.items ? a.items.slice(0, 4).map(pic) : [pic(a)]), w.append(face, mk2("span", "x", a.name), ibtn2("close", a.items ? T2("Défaire le dossier") : T2("Retirer"), () => remove(a))), w.addEventListener("click", () => {
      moved || (a.items ? (folder = i, name.value = a.name, render2()) : launch(a));
    }), w.addEventListener("pointerdown", (e) => {
      e.button === 0 && !e.target.closest(".ib") && grab(e, w, i);
    }), w;
  }
  function grab(e, w, i) {
    let x0 = e.clientX, y0 = e.clientY, ghost = null, goal = null;
    moved = !1;
    let clear = () => grid.querySelectorAll(".into,.before,.after").forEach((n) => n.classList.remove("into", "before", "after")) || back.classList.remove("into"), move = (v) => {
      if (!ghost) {
        if (Math.hypot(v.clientX - x0, v.clientY - y0) < 6) return;
        moved = S2.grab = !0, w.setPointerCapture(e.pointerId), ghost = w.querySelector(".a-i").cloneNode(!0), ghost.classList.add("ghost"), document.body.append(ghost), w.classList.add("held"), w.removeAttribute("title");
      }
      ghost.style.left = `${v.clientX}px`, ghost.style.top = `${v.clientY}px`, clear(), goal = null;
      let under = document.elementFromPoint(v.clientX, v.clientY), t = under?.closest?.(".ap");
      if (folder !== null && under?.closest?.(".a-head"))
        goal = { out: !0 }, back.classList.add("into");
      else if (t && t !== w) {
        let r = t.getBoundingClientRect(), k = (v.clientX - r.left) / r.width, item = here()[i], where = folder === null && !item?.items && k > 0.25 && k < 0.75 ? "in" : k < 0.5 ? "before" : "after";
        goal = { to: Number(t.dataset.n), where }, t.classList.add(where === "in" ? "into" : where);
      }
    }, end = (ok) => () => {
      if (w.removeEventListener("pointermove", move), w.removeEventListener("pointerup", up), w.removeEventListener("pointercancel", no), clear(), ghost?.remove(), w.classList.remove("held"), w.title = here()[i]?.name || "", S2.grab = !1, setTimeout(() => {
        moved = !1;
      }, 0), !(!ok || !goal))
        if (goal.out) {
          let a = here()[i];
          here().length <= 2 && close(), set([...without(top(), keyOf(a)), a]);
        } else setHere(drop(here(), i, goal.to, goal.where, T2("Dossier")));
    }, up = end(!0), no = end(!1);
    w.addEventListener("pointermove", move), w.addEventListener("pointerup", up), w.addEventListener("pointercancel", no);
  }
  return {
    reset: () => {
      S2.add = !1, query.value = "", close();
    },
    async pick() {
      S2.add = !S2.add, query.value = "", render2(), S2.add && (all = catalog(await load()), render2());
    },
    /** Affiche l'onglet et rend sa hauteur. */
    draw() {
      if (folder !== null && !top()[folder]?.items && close(), $2(".a-head").hidden = S2.add || folder === null, query.hidden = list.hidden = !S2.add, grid.hidden = S2.add, S2.add) {
        let q = plain(query.value.trim()), mine = new Set(top().flatMap((x) => x.items || [x]).map(keyOf)), found = (all || []).filter((a) => plain(a.name).includes(q)).slice(0, 60);
        return redraw2(list, `${all ? "" : "…"}${found.map((a) => keyOf(a) + mine.has(keyOf(a)) + !!icon(a)).join("|")}`, () => found.length ? found.map((a) => {
          let on2 = mine.has(keyOf(a)), w = mk2("div", `it ${on2 ? "sel" : ""}`), k = mk2("span", "ck");
          on2 && setIcon2(k, "check");
          let im = pic(a);
          return im.classList.add("sm"), w.append(k, im, mk2("span", "x", a.name)), w.addEventListener("click", () => {
            if (on2) {
              let f = top()[folder];
              f && f.items.length <= 2 && f.items.some((x) => keyOf(x) === keyOf(a)) && close(), set(without(top(), keyOf(a)));
            } else setHere([...here(), a]);
          }), w;
        }) : [mk2("div", "empty", T2(all ? "Aucune application trouvée" : "Lecture du menu Démarrer…"))]), 200;
      }
      let l = here();
      return redraw2(grid, `${folder}#${l.map((a) => a.name + (a.items ? a.items.map((x) => keyOf(x) + !!icon(x)) : keyOf(a) + !!icon(a))).join("|")}`, () => l.length ? l.map(tile) : [mk2("div", "empty", T2("Ajoute tes applis avec le lien en bas à droite, puis pose l'une sur l'autre pour créer un dossier"))]), (folder === null ? 0 : 38) + Math.min(folder === null ? 3 : 2, Math.max(1, Math.ceil(l.length / 6))) * 76;
    }
  };
}

// src/tabs.js
function arrange(all, order2 = []) {
  let out = order2.filter((id, i) => all.includes(id) && order2.indexOf(id) === i);
  return all.forEach((id, i) => {
    out.includes(id) || out.splice(i ? out.indexOf(all[i - 1]) + 1 : 0, 0, id);
  }), out;
}

// src/secret.js
var luhn = (d) => {
  let s = 0;
  return [...d].reverse().forEach((c, i) => {
    let n = Number(c);
    i % 2 && (n *= 2, n > 9 && (n -= 9)), s += n;
  }), s % 10 === 0;
};
function looksSecret(raw, app = "") {
  let t = (raw || "").trim();
  if (!t) return !1;
  if (/keepass|bitwarden|1password|proton ?pass|dashlane|lastpass|nordpass|enpass/i.test(app) || /-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(t) || /(?:^|[^a-z])(?:mot de passe|mdp|password|passwd|pwd|token|jeton|api[_ -]?key|secret)\s*[:=]\s*\S{4,}/i.test(t) || /\b(?:sk-[\w-]{16,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{10,}|eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]*|AIza[\w-]{30,}|glpat-[\w-]{16,})/.test(t)) return !0;
  let digits = t.replace(/[ -]/g, "");
  if (/^\d{13,19}$/.test(digits)) return luhn(digits);
  if (/^[a-z][a-z0-9+.-]*:\/\/[^/\s:@]+:[^/\s@]+@/i.test(t)) return !0;
  if (/\s/.test(t) || t.length < 8 || t.length > 200 || /^(?:[a-z][a-z0-9+.-]*:\/\/|www\.|mailto:)/i.test(t) || /^[a-z]:[\\/]|^\\\\|^~?\.{0,2}\//i.test(t) || /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/.test(t) || /^[\w()-]+(?:\.[\w()-]+)*\.(?=\w*[a-z])[a-z0-9]{2,5}$/i.test(t) || /^[\d.,:/+()€$%-]+$/.test(t) || /^#?[0-9a-f]{6,8}$/i.test(t) && t.length <= 9 || new RegExp("^(?:\\p{L}+[_-])+\\d{1,4}$", "u").test(t)) return !1;
  let cls = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(t)).length;
  return /^[\p{L}'’-]+[.,;:!?]?$/u.test(t) ? !1 : cls >= 4 ? !0 : cls === 3 ? /\d/.test(t) && !/^[A-Z][a-z]+(?:[_-]?[A-Z]?[a-z]*)*[_-]?\d{1,4}$/.test(t) : t.length >= 20 && /\d/.test(t) && /[a-z]/i.test(t) && !/[_-].*[_-]/.test(t);
}

// src/i18n.js
var EN = {
  Muet: "Muted",
  "Nouveau message": "New message",
  "Lecture en cours": "Now playing",
  "Session terminée": "Session complete",
  "Pause terminée": "Break over",
  "Clique pour lancer la pause": "Click to start the break",
  "Clique pour relancer une session": "Click to start another session",
  Répondre: "Reply",
  "Réponse non envoyée": "Reply not sent",
  Focus: "Focus",
  Pause: "Break",
  "Ne pas déranger": "Do not disturb",
  Appel: "Call",
  Musique: "Music",
  Volume: "Volume",
  Minuteur: "Timer",
  Tâches: "Tasks",
  "Presse-papiers": "Clipboard",
  Fichiers: "Files",
  Maison: "Home",
  "En cours": "Printing",
  "En pause": "Paused",
  Préparation: "Preparing",
  Terminée: "Finished",
  Échouée: "Failed",
  "Au repos": "Idle",
  Éteinte: "Offline",
  "État inconnu": "Unknown state",
  "Imprimante 3D": "3D printer",
  "Impression terminée": "Print finished",
  "La pièce est prête": "Your part is ready",
  "Impression arrêtée": "Print stopped",
  "À vérifier sur l'imprimante": "Check the printer",
  "Impression en pause": "Print paused",
  "L'imprimante attend une intervention": "The printer needs attention",
  "fin vers": "done around",
  "Jeton refusé par Home Assistant, colles-en un nouveau": "Home Assistant refused the token, paste a new one",
  "Renseigne l'adresse de Home Assistant dans les réglages (réseau local uniquement)": "Set the Home Assistant address in the settings (local network only)",
  "Colle ici un jeton Home Assistant pour l'imprimante et les boutons": "Paste a Home Assistant token to enable the printer and buttons",
  Scène: "Scene",
  Lumière: "Light",
  Script: "Script",
  Prise: "Switch",
  Bascule: "Toggle",
  Ventilateur: "Fan",
  "4 boutons au maximum": "4 buttons at most",
  "Aucune lumière ni scène trouvée": "No light or scene found",
  Indisponible: "Unavailable",
  Lancé: "Started",
  "Commande refusée": "Command refused",
  "Choisis tes boutons avec le lien en bas à droite": "Pick your buttons with the link at the bottom right",
  "Connexion à Home Assistant…": "Connecting to Home Assistant…",
  "Home Assistant ne répond pas, nouvel essai en cours": "Home Assistant is not responding, retrying",
  Répond: "Online",
  "Ne répond pas": "Not responding",
  "Non vérifié": "Not checked",
  Serveur: "Server",
  Général: "Master",
  Micro: "Microphone",
  "Couper / rétablir": "Mute / unmute",
  "Aucun périphérique audio": "No audio device",
  Supprimer: "Delete",
  "Rien à faire pour l'instant": "Nothing to do right now",
  Image: "Image",
  "Contenu copié": "Copied content",
  Détacher: "Unpin",
  Épingler: "Pin",
  Copié: "Copied",
  "Copie impossible": "Could not copy",
  Masquer: "Hide",
  "Afficher 5 secondes": "Show for 5 seconds",
  "•••••••••• masqué": "•••••••••• hidden",
  "Active l'historique du presse-papiers dans Windows (Win + V)": "Turn on clipboard history in Windows (Win + V)",
  "Presse-papiers vide": "Clipboard is empty",
  "Retirer de l'étagère (le fichier n'est pas supprimé)": "Remove from the shelf (the file is not deleted)",
  "Fichier introuvable": "File not found",
  "Retirer les tâches faites": "Clear completed tasks",
  "Vider l'étagère": "Empty the shelf",
  Terminé: "Done",
  "Choisir les boutons": "Choose buttons",
  "Aucune lecture en cours": "Nothing playing",
  "Rétablir le micro": "Unmute microphone",
  "Couper le micro": "Mute microphone",
  "Rétablir le son": "Unmute sound",
  "Couper le son": "Mute sound",
  Fermer: "Close",
  Envoyer: "Send",
  "utilise le micro": "is using the microphone",
  "Ouvrir Discord": "Open Discord",
  Précédent: "Previous",
  Suivant: "Next",
  "Lecture / pause": "Play / pause",
  "Démarrer / pause": "Start / pause",
  "Phase suivante": "Next phase",
  Réinitialiser: "Reset",
  "Ajouter une tâche": "Add a task",
  "Glisse un fichier ici pour le garder sous la main": "Drop a file here to keep it handy",
  "Jeton d'accès longue durée": "Long-lived access token",
  Connecter: "Connect",
  "Un serveur ne répond plus": "A server is not responding",
  Dossier: "Folder",
  "Défaire le dossier": "Ungroup folder",
  Retirer: "Remove",
  "Aucune application trouvée": "No app found",
  "Lecture du menu Démarrer…": "Reading the Start menu…",
  "Ajoute tes applis avec le lien en bas à droite, puis pose l'une sur l'autre pour créer un dossier": "Add your apps with the link at the bottom right, then drop one onto another to make a folder",
  "Organiser les onglets": "Arrange tabs",
  "Ordre d'origine": "Reset",
  Afficher: "Show",
  "Garde au moins un onglet": "Keep at least one tab",
  Applis: "Apps",
  "Ajouter des applis": "Add apps",
  "Ouverture refusée ou impossible": "Could not open, or not allowed",
  Retour: "Back",
  "Renommer le dossier": "Rename folder",
  "Chercher une application": "Search for an app",
  "Pendant le plein écran": "While in full screen",
  "notifications manquées": "missed notifications",
  "notification manquée": "missed notification",
  "Notifications manquées": "Missed notifications",
  "Tout effacer": "Clear all",
  Caméra: "Camera",
  Aperçu: "Preview",
  "Changer de vue": "Switch view",
  "Commande envoyée": "Command sent",
  Buse: "Nozzle",
  Plateau: "Bed",
  Couche: "Layer",
  vide: "empty",
  Confirmer: "Confirm",
  Reprendre: "Resume",
  "Mettre en pause": "Pause print",
  "Confirmer l'arrêt": "Confirm stop",
  Arrêter: "Stop"
}, KEYS = Object.keys(EN), fr = !0, setLang = (l) => {
  fr = !l || /^fr/i.test(l), document.documentElement.lang = fr ? "fr" : "en";
}, locale = () => fr ? "fr-FR" : "en-GB", T = (s) => fr ? s : EN[s] ?? s, translatePage = (root) => {
  if (!fr)
    for (let e of root.querySelectorAll("*")) {
      for (let a of ["title", "placeholder"]) e.hasAttribute(a) && e.setAttribute(a, T(e.getAttribute(a)));
      for (let n of e.childNodes) n.nodeType === 3 && EN[n.data.trim()] && (n.data = T(n.data.trim()));
    }
};

// src/index.js
var W = 540, H = 360, widget = Widget.self, $ = (s) => document.querySelector(s), P = {
  prev: "M6 5h2.4v14H6zM20 5v14L9.5 12z",
  next: "M15.6 5H18v14h-2.4zM4 5l10.5 7L4 19z",
  play: "M7 4.5v15l12.5-7.5z",
  pause: "M6.5 5h4v14h-4zM13.5 5h4v14h-4z",
  vol: "M4 9v6h4l5 4.5v-15L8 9zM16 8.2a5 5 0 0 1 0 7.6l1.4 1.5a7 7 0 0 0 0-10.6z",
  mute: "M4 9v6h4l5 4.5v-15L8 9zM21 9.6 19.6 8.2 17.5 10.3 15.4 8.2 14 9.6l2.1 2.1L14 13.8l1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z",
  close: "M18.3 7.1 16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z",
  call: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  home: "M12 3 2.5 11h2.7v9h5.3v-6h3v6h5.3v-9h2.7z",
  printer: "M4 3h16v2H4zM4 5h2v14H4zM18 5h2v14h-2zM3 19h18v2H3zM10 5h4v4l-2 2-2-2zM8.5 14h7v5h-7z",
  eye: "M12 6c4.500 0 8 3 9.500 6-1.500 3-5 6-9.500 6s-8-3-9.500-6C4 9 7.500 6 12 6zm0 2.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z",
  send: "M3 4l18 8-18 8 3-8zm4.500 7H14v2H7.500z",
  scene: "M12 3l2.300 6.200L21 12l-6.700 2.800L12 21l-2.300-6.200L3 12l6.700-2.800z",
  bulb: "M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2zM8.500 18.500h7V20h-7zM10 21h4v1.500h-4z",
  list: "M3.5 6.2 5 7.7 8 4.7 9 5.7 5 9.7 2.5 7.2zM11 6h10v2H11zM3.5 15.2 5 16.7 8 13.7 9 14.7 5 18.7 2.5 16.2zM11 15h10v2H11z",
  clip: "M9 2h6v2h4v17H5V4h4zM7 6v13h10V6h-2v2H9V6z",
  folder: "M3 5h6.5l2 2.2H21V19H3z",
  check: "M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.6 7.9l-1.4-1.4z",
  mic: "M12 14.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5.2-3a5.2 5.2 0 0 1-10.4 0H5a7 7 0 0 0 6 6.9V22h2v-3.6a7 7 0 0 0 6-6.9z",
  pin: "M14 2v2h-1v6l3 3v2h-3.2v6h-1.6v-6H8v-2l3-3V4h-1V2z",
  timer: "M9 1h6v2H9zM12 5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zm1 9h-2V8.5h2z",
  tune: "M4 6h9v2H4zM17 6h3v2h-3zM14 4h2v6h-2zM4 16h3v2H4zM11 16h9v2h-9zM8 14h2v6H8z",
  back: "M15.4 5 17 6.600 11.600 12l5.400 5.400L15.400 19l-7-7z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  bell: "M12 2.500a1.500 1.500 0 0 1 1.500 1.500v.7A6 6 0 0 1 18 10.500V16l2 2v1H4v-1l2-2v-5.500a6 6 0 0 1 4.500-5.800V4A1.500 1.500 0 0 1 12 2.500zM10 20h4a2 2 0 0 1-4 0z",
  reset: "M12 5V1L6.5 6 12 11V7a5.5 5.5 0 1 1-5.5 5.5h-2A7.5 7.5 0 1 0 12 5z",
  note: "M12 3v10.6A4 4 0 1 0 14 17V7h4V3z"
}, svg = (n) => {
  let s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  let p = document.createElementNS(s.namespaceURI, "path");
  return p.setAttribute("d", P[n]), s.append(p), s;
}, setIcon = (el2, n) => {
  el2.dataset.i !== (n || "") && (el2.dataset.i = n || "", el2.replaceChildren(...n ? [svg(n)] : []));
}, text = (el2, t) => {
  el2.textContent !== t && (el2.textContent = t);
}, pad = (n) => String(n).padStart(2, "0"), clock = (s) => {
  s = Math.max(0, Math.floor(s));
  let h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}, fail = (what) => (e) => console.error(what, e), get = (cmd, def) => invoke2(cmd).catch((e) => (console.error(cmd, e), def)), localSrc = (src) => {
  if (!src) return null;
  if (/^https?:/i.test(src))
    try {
      return new URL(src).hostname === "asset.localhost" ? src : null;
    } catch {
      return null;
    }
  return /^(asset|data|blob):/i.test(src) ? src : /^[a-z]:[\\/]/i.test(src) ? convertFileSrc(src) : null;
}, setImg = (el2, src) => {
  let s = src || "";
  el2.dataset.s !== s && (el2.dataset.s = s, s ? el2.src = s : el2.removeAttribute("src")), el2.hidden = !s;
};
await widget.init({ useThemes: !1 });
var cfg, monitor, windows = [], notifMode = "All", focusAssist = !1, players = [], devices = [[], []], icons = null, S = { hover: !1, panel: !1, peek: null, queue: [], callSince: 0, visible: null, reveal: !1, tab: "music", flash: "" }, applyCfg = (s) => {
  cfg = s.getCurrentWidgetConfig();
  let r = document.documentElement.style;
  r.setProperty("--bg-a", cfg.opacity / 100), r.setProperty("--top", `${cfg.margin}px`), r.setProperty("--accent", cfg.accent), document.documentElement.dataset.style = cfg.style;
}, first = await Settings.getAsync();
setLang((first.inner || first).language);
translatePage(document.body);
applyCfg(first);
var haKey = "", pickMonitor = (l) => l.find((m) => m.isPrimary) || l[0];
async function place() {
  if (!monitor) return;
  let d = window.devicePixelRatio || 1, r = monitor.rect, cx = (r.left + r.right) / 2;
  await widget.setPosition({ left: cx - W * d / 2, top: r.top, right: cx + W * d / 2, bottom: r.top + H * d });
}
var through = null, setThrough = (v) => {
  through !== v && (through = v, widget.window.setIgnoreCursorEvents(v).catch(fail("click-through")));
}, topWindow = () => windows.filter((w) => !w.isIconic && w.monitor === monitor?.id).sort((a, b) => b.lastForegroundAt - a.lastForegroundAt)[0], isFullscreen = () => cfg.hideFullscreen && !!topWindow()?.isFullscreen, isCovering = () => {
  if (!cfg.smartHide || !monitor) return !1;
  let d = window.devicePixelRatio || 1, cx = (monitor.rect.left + monitor.rect.right) / 2;
  return windows.some((w) => w.rect && !w.isIconic && w.monitor === monitor.id && w.rect.bottom > monitor.rect.top && w.rect.top < monitor.rect.top + ((cfg.style === "notch" ? 0 : cfg.margin) + 32) * d && w.rect.left < cx + 64 * d && w.rect.right > cx - 64 * d);
}, isDnd = () => notifMode !== "All" || focusAssist, player = () => players.find((p) => p.default) || players.find((p) => p.playing) || players[0] || null, output = () => devices[1].find((d) => d.isDefaultMultimedia) || null, isDiscord = (s) => !s.isSystem && /discord/i.test(`${s.name} ${s.appId} ${s.id}`), discordMic = () => cfg.showCalls && devices[0].some((d) => d.sessions.some(isDiscord)), pomo = Object.assign({ phase: "work", running: !1, end: 0, left: 0 }, (() => {
  try {
    return JSON.parse(localStorage.getItem("pomo")) || {};
  } catch {
    return {};
  }
})()), phaseLen = (p) => (p === "work" ? cfg.pomoWork : cfg.pomoBreak) * 60;
pomo.left || (pomo.left = phaseLen(pomo.phase));
var savePomo = () => {
  try {
    localStorage.setItem("pomo", JSON.stringify(pomo));
  } catch {
  }
}, pomoLeft = () => pomo.running ? (pomo.end - Date.now()) / 1e3 : pomo.left, pomoActive = () => pomo.running || pomo.left < phaseLen(pomo.phase), pomoToggle = () => {
  pomo.running ? (pomo.left = Math.max(1, pomoLeft()), pomo.running = !1) : (pomo.end = Date.now() + pomo.left * 1e3, pomo.running = !0), savePomo(), render();
}, pomoPhase = (phase, run) => {
  Object.assign(pomo, { phase, running: !1, left: phaseLen(phase) }), run && (pomo.running = !0, pomo.end = Date.now() + pomo.left * 1e3), savePomo(), render();
};
function pomoTick() {
  if (!pomo.running || pomoLeft() > 0) return;
  let done = pomo.phase, late = -pomoLeft() > 60;
  pomoPhase(done === "work" ? "break" : "work", !1), !(late || isFullscreen()) && (peek({ kind: "notif", local: !0, icon: "timer", meta: "Pomodoro", title: done === "work" ? T("Session terminée") : T("Pause terminée"), body: done === "work" ? `${T("Clique pour lancer la pause")} (${cfg.pomoBreak} min)` : T("Clique pour relancer une session"), tint: "#b8690a", open: () => pomoToggle() }, 9e3), cfg.pomoSound && !isDnd() && beep());
}
function beep() {
  try {
    let a = new AudioContext(), t = a.currentTime;
    [660, 880].forEach((f, i) => {
      let o = a.createOscillator(), g = a.createGain();
      o.frequency.value = f, g.gain.setValueAtTime(0, t + i * 0.18), g.gain.linearRampToValueAtTime(0.08, t + i * 0.18 + 0.02), g.gain.exponentialRampToValueAtTime(1e-4, t + i * 0.18 + 0.5), o.connect(g).connect(a.destination), o.start(t + i * 0.18), o.stop(t + i * 0.18 + 0.55);
    }), setTimeout(() => a.close(), 1200);
  } catch (e) {
    console.warn(e);
  }
}
var missed = [], recap = 0, miss = (p) => {
  missed.unshift({ ...p, at: Date.now(), fresh: !0 }), missed.length = Math.min(missed.length, 30);
};
function tellMissed() {
  clearTimeout(recap), recap = 0;
  let l = missed.filter((x) => x.fresh);
  if (!l.length || isFullscreen() || isDnd()) return;
  l.forEach((x) => {
    x.fresh = !1;
  });
  let by = /* @__PURE__ */ new Map();
  for (let x of l) by.set(x.meta, (by.get(x.meta) || 0) + 1);
  peek({ kind: "notif", local: !0, icon: "bell", meta: T("Pendant le plein écran"), title: l.length > 1 ? `${l.length} ${T("notifications manquées")}` : `1 ${T("notification manquée")}`, body: [...by].map(([n, c]) => `${n} ${c}`).join(" · "), tint: "#5b4a92", open: () => {
    S.panel = !0, S.tab = "missed", render();
  } }, 8e3);
}
var forget = (x) => {
  let i = missed.indexOf(x);
  i >= 0 && missed.splice(i, 1), render();
}, peekTimer = 0;
function armPeek(ms) {
  clearTimeout(peekTimer), peekTimer = setTimeout(endPeek, ms);
}
function endPeek() {
  if ((S.hover || typing) && S.peek?.kind === "notif") return armPeek(1200);
  S.peek = null;
  let n = S.queue.shift();
  n ? peek(n, cfg.notifTime * 1e3) : render();
}
function peek(p, ms) {
  if (isFullscreen()) {
    p.keep && miss(p);
    return;
  }
  if (p.kind === "volume" && (S.panel || S.peek?.kind === "notif")) return render();
  if (p.kind === "notif" && S.peek?.kind === "notif")
    return S.queue.length < 5 && S.queue.push(p), render();
  S.peek = p, p.kind === "notif" && (S.panel = !1), armPeek(ms), render();
}
var known = null;
function onNotifications(list) {
  let fresh = known ? list.filter((n) => !known.has(n.id) && Date.now() - Number(n.date) < 15e3) : [];
  known = new Set(list.map((n) => n.id)), S.peek?.id && !known.has(S.peek.id) && (blurInput(), S.hover = !1, clearTimeout(peekTimer), endPeek()), S.queue = S.queue.filter((q) => !q.id || known.has(q.id));
  for (let x of [...missed]) x.id && !known.has(x.id) && missed.splice(missed.indexOf(x), 1);
  if (cfg.showNotifs) {
    if (isFullscreen()) {
      cfg.showMissed && fresh.forEach((n) => miss(toPeek(n)));
      return;
    }
    isDnd() || fresh.sort((a, b) => Number(a.date) - Number(b.date)).forEach((n) => peek(toPeek(n), cfg.notifTime * 1e3));
  }
}
function toPeek(n) {
  let kids = n.content?.visual?.binding?.$value || [], texts = [], avatar = null;
  for (let k of kids)
    k.text ? texts.push(k.text.$value) : k.image && k.image["@placement"] === "AppLogoOverride" ? avatar = k.image["@src"] : k.group && k.group.subgroup.forEach((g) => g.$value.forEach((c) => c.text && texts.push(c.text.$value)));
  let t = texts.map((x) => (x || "").replace(/\s+/g, " ").trim()).filter((x) => x && !/^ms-resource:/i.test(x));
  cfg.showPreview || t.splice(1, 9, T("Nouveau message")), IconPackManager.requestIconExtraction({ umid: n.appUmid }).catch(() => {
  });
  let acts = n.content?.actions?.$value || [], inp = acts.find((x) => x.input && x.input["@type"] === "Text")?.input, btns = acts.filter((x) => x.action && x.action["@placement"] !== "ContextMenu" && x.action["@activationType"] !== "System").map((x) => x.action), act = inp && (btns.find((x) => x["@hint-inputid"] === inp["@id"]) || (btns.length === 1 ? btns[0] : btns.find((x) => /reply|répond|repond|send|envoy/i.test(`${x["@content"]} ${x["@arguments"]}`))));
  return { kind: "notif", reply: cfg.showReply && act ? { hint: inp["@placeHolderContent"] || T("Répondre"), send: (v) => invoke2(SeelenCommand.ActivateNotification, { id: n.id, umid: n.appUmid, args: act["@arguments"], activationType: act["@activationType"], inputData: { [inp["@id"]]: v } }) } : null, id: n.id, umid: n.appUmid, avatar: localSrc(avatar), meta: n.appName, title: t[0] || n.appName, body: t.slice(1).join(" · "), open: () => openNotif(n) };
}
async function openNotif(n) {
  try {
    await invoke2(SeelenCommand.ActivateNotification, { id: n.id, umid: n.appUmid, args: n.content["@launch"] ?? "", activationType: n.content["@activationType"], inputData: {} });
  } catch (e) {
    console.warn("activation refusée", e), /discord/i.test(n.appUmid) && await invoke2(SeelenCommand.OpenFile, { path: "discord://" }).catch(fail("ouverture de Discord"));
  }
}
var appIcon = (umid) => {
  try {
    let i = icons?.getIcon({ umid });
    return localSrc(i && (i.dark || i.base));
  } catch {
    return null;
  }
}, mediaAt = Date.now(), mediaPos = 0, lastTitle = null;
function onMedia(list) {
  players = list;
  let p = player();
  p && Number(p.timeline.position) !== mediaPos && (mediaPos = Number(p.timeline.position), mediaAt = Date.now()), p && !p.playing && (mediaAt = Date.now());
  let title = p?.title ?? null;
  lastTitle !== null && title && title !== lastTitle && p.playing && cfg.showTrack && !isDnd() && !S.panel && peek({ kind: "notif", local: !0, icon: "note", avatar: localSrc(p.thumbnail), square: !0, meta: T("Lecture en cours"), title, body: p.author, open: () => openPanel(), tint: null }, 3500), lastTitle = title, render();
}
var lastVol = null;
function onDevices(d) {
  devices = d;
  let o = output(), v = o ? `${o.id}|${o.volume.toFixed(2)}|${o.muted}` : null;
  lastVol && v && lastVol.split("|")[0] === v.split("|")[0] && v !== lastVol && cfg.showVolume && !S.panel && peek({ kind: "volume" }, 1600), lastVol = v;
  let inCall = discordMic();
  inCall && !S.callSince && (S.callSince = Date.now()), inCall || (S.callSince = 0), render();
}
var toggleMute = () => {
  let o = output();
  o && invoke2(SeelenCommand.MediaToggleMute, { deviceId: o.id, sessionId: null }).catch(fail("muet"));
}, media = (cmd) => () => {
  let p = player();
  p && invoke2(cmd, { id: p.umid }).catch(fail("média"));
}, el = $("#island"), dragging = !1, openPanel = () => {
  S.peek = null, clearTimeout(peekTimer), S.panel = !0, S.tab = S.callSince ? "call" : player()?.playing ? "music" : printing() ? "print" : S.tab, render();
};
function mode() {
  return S.panel ? "panel" : S.peek ? S.peek.kind : !S.hover && !S.reveal && isCovering() ? "tucked" : S.callSince || pomoActive() || printing() || cfg.showMedia && player()?.playing ? "live" : "idle";
}
function render() {
  let hide = isFullscreen();
  if (S.visible !== !hide && (S.visible = !hide, hide ? (S.panel = S.hover = S.reveal = !1, endKeys(), S.peek = null, S.queue = [], clearTimeout(peekTimer), setThrough(!0), widget.hide()) : widget.isReady && widget.show()), !hide && !recap && !isDnd() && missed.some((x) => x.fresh) && (recap = setTimeout(tellMissed, 1200)), hide) return;
  let m = mode(), p = player(), o = output(), now = /* @__PURE__ */ new Date(), hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  el.dataset.mode = m, $(".alert").hidden = !serverDown() || m === "panel" || m === "notif", el.classList.toggle("down", serverDown());
  let pr0 = printing() && m !== "panel" && m !== "notif" ? print() : null;
  if ($(".pline").hidden = !pr0, pr0 && ($(".pline").style.width = `${pr0.pct}%`), m === "idle" || m === "live") {
    let playing = cfg.showMedia && p?.playing, ic = $(".c-icon"), right = $(".c-right"), pa = pomoActive(), pr = printing() ? print() : null, art = !S.callSince && playing ? localSrc(p.thumbnail) : null;
    setImg($(".c-art"), art), setIcon(ic, S.callSince ? "call" : art ? null : playing ? "note" : pa ? "timer" : pr ? "printer" : null);
    let phase = pomo.phase === "work" ? "work" : "rest";
    ic.className = `c-icon ${S.callSince ? "call" : pa && !playing ? phase : pr && !playing ? "print" : ""}`;
    let busy = S.callSince || playing, side = pa && busy ? clock(pomoLeft()) : pr && (busy || pa) ? `${pr.pct} %` : "";
    text(right, side), right.className = `c-right ${pa && busy ? phase : "print"}`, $(".eq").hidden = !playing || !!side || !!S.callSince, text($(".c-label"), S.callSince ? `Discord ${clock((Date.now() - S.callSince) / 1e3)}` : playing ? p.title : pa ? `${pomo.phase === "work" ? T("Focus") : T("Pause")} ${clock(pomoLeft())}` : pr ? `${pr.pct} %${pr.left ? ` · ${mins(pr.left)}` : ""}` : hm);
  }
  let vol = o ? Math.round(o.volume * 100) : 0, vi = !o || o.muted || !vol ? "mute" : "vol";
  if (m === "volume" && (setIcon($(".b-mute"), vi), $(".v-volume .bar b").style.width = `${o?.muted ? 0 : vol}%`, text($(".v-volume .num"), o?.muted ? T("Muet") : `${vol} %`)), m === "notif") {
    let n = S.peek, pic = $(".n-pic"), app = $(".n-app"), src = n.umid ? appIcon(n.umid) : null;
    setImg(app, src || (n.avatar ? null : iconData(n.icon || "note"))), setImg($(".n-avatar"), n.avatar), $(".n-avatar").style.borderRadius = n.square ? "12px" : "50%", pic.classList.toggle("has-avatar", !!n.avatar), text($(".n-meta"), S.queue.length ? `${n.meta} · ${S.queue.length} de plus` : n.meta), text($(".n-title"), n.title), text($(".n-body"), n.body), $(".n-body").hidden = !n.body, el.classList.toggle("can-reply", !!n.reply), n.reply && ($(".n-in").placeholder = n.reply.hint), n !== S.shown && (S.shown = n, $(".n-in").value = "");
  }
  m === "panel" && renderPanel(p, o, now, hm), setTint(m === "notif" ? S.peek.tint || imgTint(S.peek.avatar || S.peek.umid && appIcon(S.peek.umid)) : m === "panel" ? tabTint(p) : null);
}
var iconData = (n) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 36 36"><rect x="-6" y="-6" width="36" height="36" rx="9" fill="${n === "timer" ? "#ff9f0a" : "#3a3a40"}"/><path fill="#fff" d="${P[n]}"/></svg>`)}`, ha = new HA(() => {
  trackPrint(), render();
});
ha.want = () => [...new Set([...Object.values(ha.printer() || {}).flat(), ...store.buttons].filter(Boolean))];
async function connect(force2) {
  let k = `${cfg.haUrl}|${!!store.ha}`;
  if (!force2 && k === haKey) return;
  haKey = k;
  let t = "";
  if (store.ha) try {
    t = await unseal(store.ha);
  } catch {
    store.ha = null, save();
  }
  ha.start(cfg.haUrl, t);
}
var mins = (m) => (m = Math.max(0, Math.round(m)), m >= 60 ? `${Math.floor(m / 60)} h ${pad(m % 60)}` : `${m} min`);
function print() {
  let e = ha.status === "ok" && ha.printer();
  if (!e) return null;
  let st = ha.states[e.status]?.s || "", l = ha.states[e.left], u = l?.a.unit_of_measurement, n = Number(l?.s);
  return { st: st.toLowerCase(), pct: Math.max(0, Math.min(100, Math.round(Number(ha.states[e.progress]?.s) || 0))), left: Number.isFinite(n) ? n * (u === "h" ? 60 : u === "s" ? 1 / 60 : u === "d" ? 1440 : 1) : 0, task: e.task && !/^(unknown|unavailable)?$/.test(ha.states[e.task]?.s || "") && ha.states[e.task].s || "" };
}
var BUSY = ["running", "pause", "prepare", "slicing", "init"], printing = () => cfg.showPrint && BUSY.includes(print()?.st), STATE = { running: T("En cours"), pause: T("En pause"), prepare: T("Préparation"), slicing: T("Préparation"), init: T("Préparation"), finish: T("Terminée"), failed: T("Échouée"), idle: T("Au repos"), offline: T("Éteinte") }, lastPrint = null;
function trackPrint() {
  let p = print();
  if (!p || !STATE[p.st]) return;
  let was = lastPrint;
  if (lastPrint = p.st, was === null || was === p.st || !cfg.showPrint) return;
  let note = (title, body, tint) => {
    S.panel && S.tab === "print" || (!isDnd() || isFullscreen()) && peek({ kind: "notif", keep: cfg.showMissed, local: !0, icon: "printer", meta: T("Imprimante 3D"), title, body, tint, open: () => {
      openPanel(), force("print");
    } }, 12e3);
  };
  BUSY.includes(was) && p.st === "finish" ? note(T("Impression terminée"), p.task || T("La pièce est prête"), "#23864a") : BUSY.includes(was) && p.st === "failed" ? note(T("Impression arrêtée"), p.task || T("À vérifier sur l'imprimante"), "#b3372f") : was === "running" && p.st === "pause" && note(T("Impression en pause"), p.task || T("L'imprimante attend une intervention"), "#b8690a");
}
var servers = [1, 2].map((i) => ({ i, bad: 0, ok: null, get n() {
  return cfg[`server${i}Name`] || T("Serveur");
}, get url() {
  return (cfg[`server${i}Url`] || "").trim();
} })), watched = () => cfg.showServer ? servers.filter((s) => s.url) : [], reach = async (u) => {
  let x = localUrl(u);
  if (!x) return null;
  try {
    return await fetch(x, { mode: "no-cors", cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(5e3) }), !0;
  } catch {
    return !1;
  }
};
async function checkServers() {
  let mark = (s, up) => {
    up === null ? (s.ok = null, s.bad = 0) : up ? (s.ok = !0, s.bad = 0, store.seen.includes(s.url) || (store.seen.push(s.url), save())) : ++s.bad >= 2 && (s.ok = store.seen.includes(s.url) ? !1 : null);
  };
  await Promise.all(watched().map(async (s) => {
    let u = s.url, up = await reach(u);
    u === s.url && mark(s, up);
  })), render();
}
var serverDown = () => watched().some((s) => s.ok === !1);
function renderHome() {
  let need = ha.status === "jeton" || ha.status === "refus" || ha.status === "adresse";
  $("[data-tab=home]").classList.toggle("pick", S.pick && ha.status === "ok"), $(".h-setup").hidden = !need, $(".h-btns").hidden = need, text($(".h-msg"), ha.status === "refus" ? T("Jeton refusé par Home Assistant, colles-en un nouveau") : ha.status === "adresse" ? T("Renseigne l'adresse de Home Assistant dans les réglages (réseau local uniquement)") : T("Colle ici un jeton Home Assistant pour l'imprimante et les boutons")), $(".h-form").hidden = ha.status === "adresse";
  let h = 24;
  if (need) h += 74;
  else if (ha.status === "ok")
    if (S.pick) {
      let all = ha.controls();
      redraw($(".h-btns"), "p" + all.map((c) => c.id).join() + store.buttons.join(), () => all.length ? all.map((c) => {
        let i = store.buttons.indexOf(c.id), w = mk("div", `it ${i >= 0 ? "sel" : ""}`), k = mk("span", "ck");
        return i >= 0 && setIcon(k, "check"), w.append(k, mk("span", "x", c.name), mk("span", "m", { scene: T("Scène"), light: T("Lumière"), script: T("Script"), switch: T("Prise"), input_boolean: T("Bascule"), fan: T("Ventilateur") }[c.dom])), w.addEventListener("click", () => {
          i >= 0 ? store.buttons.splice(i, 1) : store.buttons.length < 4 ? store.buttons.push(c.id) : (S.flash = T("4 boutons au maximum"), setTimeout(() => {
            S.flash = "", render();
          }, 1800)), save(), ha.follow(), render();
        }), w;
      }) : [mk("div", "empty", T("Aucune lumière ni scène trouvée"))]), h += 176;
    } else {
      let rows = store.buttons.map((id) => ({ id, v: ha.states[id] }));
      redraw($(".h-btns"), "b" + rows.map(({ id, v }) => `${id}${v?.s}${v?.a.friendly_name}`).join("|"), () => rows.length ? rows.map(({ id, v }) => {
        let once2 = /^(scene|script)\./.test(id), off = !v || v.s === "unavailable", b = mk("button", `hb ${!once2 && v?.s === "on" ? "on" : ""}`), i = mk("span");
        return setIcon(i, once2 ? "scene" : id.startsWith("light.") ? "bulb" : "home"), b.append(i, mk("span", "x", v?.a.friendly_name || id)), b.disabled = off, b.title = off ? T("Indisponible") : "", b.addEventListener("click", () => ha.press(id).then(() => {
          once2 && (S.flash = T("Lancé"), render(), setTimeout(() => {
            S.flash = "", render();
          }, 1500));
        }).catch(() => {
          S.flash = T("Commande refusée"), render(), setTimeout(() => {
            S.flash = "", render();
          }, 2500);
        })), b;
      }) : [mk("div", "empty", T("Choisis tes boutons avec le lien en bas à droite"))]), h += 48;
    }
  else
    redraw($(".h-btns"), "w" + ha.status, () => [mk("div", "empty", ha.status === "connexion" ? T("Connexion à Home Assistant…") : T("Home Assistant ne répond pas, nouvel essai en cours"))]), h += 44;
  return redraw($(".h-srv"), JSON.stringify(watched().map((s) => [s.n, s.ok])) + ha.status + ha.up + cfg.haUrl, () => [...watched().map((s) => [s.n, s.ok]), ...cfg.haUrl ? [["Home Assistant", ha.status === "ok" ? !0 : ha.status === "hors ligne" ? !1 : ha.status === "jeton" ? ha.up : null]] : []].map(([n, ok]) => {
    let w = mk("span", `srv ${ok === !0 ? "up" : ok === !1 ? "ko" : ""}`, n);
    return w.title = ok === !0 ? T("Répond") : ok === !1 ? T("Ne répond pas") : T("Non vérifié"), w;
  })), h;
}
var num = (id) => {
  let n = id ? parseFloat(ha.states[id]?.s) : NaN;
  return Number.isFinite(n) ? Math.round(n) : null;
}, camAt = 0, camBusy = !1;
function showPic(e) {
  let box = $(".pr-pic"), im = $(".pr-img"), cam = ha.image(e.cam), cover = ha.image(e.cover), view = cam && (S.pic !== "cover" || !cover) ? "cam" : cover ? "cover" : "";
  if (setIcon($(".pr-no"), "printer"), text($(".pr-k"), view === "cam" ? T("Caméra") : view === "cover" ? T("Aperçu") : ""), box.title = cam && cover ? T("Changer de vue") : "", box.disabled = !(cam && cover), !view) {
    im.hidden = !0, im.dataset.v = "";
    return;
  }
  let same = im.dataset.v === view + (view === "cover" ? cover : "");
  if (camBusy || same && (view === "cover" || Date.now() - camAt < 4e3)) return;
  let src = view === "cam" ? `${cam}${cam.includes("?") ? "&" : "?"}t=${Date.now()}` : cover, next = new Image();
  camBusy = !0, camAt = Date.now(), same || (im.hidden = !0);
  let end = (ok) => () => {
    camBusy = !1, im.dataset.v = view + (view === "cover" ? cover : ""), ok && (im.src = src), im.hidden = !ok;
  };
  next.onload = end(!0), next.onerror = end(!1), next.src = src;
}
var ask = null;
function order(what, id) {
  if (!ask || ask.what !== what)
    return clearTimeout(ask?.t), ask = { what, at: Date.now(), t: setTimeout(() => {
      ask = null, render();
    }, 4e3) }, render();
  if (Date.now() - ask.at < 500) return;
  clearTimeout(ask.t), ask = null;
  let say = (t) => {
    S.flash = T(t), render(), setTimeout(() => {
      S.flash = "", render();
    }, 2500);
  };
  ha.push(id).then(() => say("Commande envoyée")).catch(() => say("Commande refusée"));
}
function renderPrint() {
  let p = print(), e = ha.printer();
  if (!p || !e) return 84;
  let busy = BUSY.includes(p.st);
  showPic(e), text($(".h-task"), p.task || T("Imprimante 3D")), text($(".h-state"), STATE[p.st] || T("État inconnu")), $(".h-bar").hidden = !busy, $(".h-bar b").style.width = `${p.pct}%`, text($(".h-pct"), busy ? `${p.pct} %` : ""), text($(".h-left"), busy && p.left ? `${mins(p.left)} · ${T("fin vers")} ${new Date(Date.now() + p.left * 6e4).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" })}` : "");
  let deg = (n, a2, b) => {
    let v = num(a2), w2 = num(b);
    return v === null ? null : `${T(n)} ${v}${w2 ? `/${w2}` : ""} °C`;
  }, la = num(e.layer), lt = num(e.layers);
  text($(".pr-t"), [deg("Buse", e.nozzle, e.nozzleTo), deg("Plateau", e.bed, e.bedTo), busy && la !== null && lt ? `${T("Couche")} ${la}/${lt}` : null].filter(Boolean).join(" · "));
  let tr = e.trays.map((id) => ha.states[id]).filter(Boolean);
  redraw($(".pr-ams"), JSON.stringify(tr.map((v) => [v.a.color, v.a.active, v.a.empty, v.a.type, v.a.remain, v.s])), () => tr.map((v, i) => {
    let d = mk("span", `dot ${v.a.active ? "on" : ""} ${v.a.empty ? "no" : ""}`), c = /^#[0-9a-f]{6}/i.exec(v.a.color || "")?.[0], left = Number(v.a.remain);
    return c && !v.a.empty && (d.style.background = c), d.title = v.a.empty ? `${i + 1} : ${T("vide")}` : `${i + 1} : ${v.a.type || v.s}${left > 0 ? ` · ${left} %` : ""}`, d;
  }));
  let paused = p.st === "pause", a = paused ? e.resume : e.pause, can = (id) => !!id && !!ha.states[id] && ha.states[id].s !== "unavailable", b1 = $(".pr-pause"), b2 = $(".pr-stop");
  b1.hidden = !busy || !can(a), b2.hidden = !busy || !can(e.stop);
  let w = paused ? "resume" : "pause";
  return text(b1, ask?.what === w ? T("Confirmer") : paused ? T("Reprendre") : T("Mettre en pause")), text(b2, ask?.what === "stop" ? T("Confirmer l'arrêt") : T("Arrêter")), b1.classList.toggle("sure", ask?.what === w), b2.classList.toggle("off", ask?.what === "stop"), b1.onclick = () => order(w, a), b2.onclick = () => order("stop", e.stop), 84 + (tr.length || !b1.hidden || !b2.hidden ? 44 : 0);
}
var tints = /* @__PURE__ */ new Map();
function imgTint(src) {
  if (!src) return null;
  if (tints.has(src)) return tints.get(src);
  tints.set(src, null), tints.size > 60 && tints.delete(tints.keys().next().value);
  let im = new Image();
  return im.crossOrigin = "anonymous", im.onload = () => {
    try {
      let c = document.createElement("canvas");
      c.width = c.height = 20;
      let x = c.getContext("2d");
      x.drawImage(im, 0, 0, 20, 20);
      let d = x.getImageData(0, 0, 20, 20).data, R = 0, G = 0, B = 0, W2 = 0;
      for (let i = 0; i < d.length; i += 4) {
        let mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]), w = d[i + 3] / 255 * ((mx - mn) / 255 + 0.02) * (mx / 255 + 0.1);
        R += d[i] * w, G += d[i + 1] * w, B += d[i + 2] * w, W2 += w;
      }
      if (W2) {
        let k = Math.min(1.6, 150 / Math.max(R / W2, G / W2, B / W2, 1));
        tints.set(src, `rgb(${[R, G, B].map((v) => Math.min(255, Math.round(v / W2 * k))).join(" ")})`), render();
      }
    } catch (e) {
      console.warn("teinte", e);
    }
  }, im.src = src, null;
}
var setTint = (c) => {
  c && el.style.getPropertyValue("--tint") !== c && el.style.setProperty("--tint", c);
}, TINT = { call: "#1f8f4d", volume: "#3d5a96", tasks: "#2c6b50", clip: "#5b4a92", files: "#2f5f8f", home: "#1f6f78", print: "#1f6f78", apps: "#4a4a86", missed: "#5b4a92" }, tabTint = (p) => S.tab === "music" ? imgTint(p && localSrc(p.thumbnail)) || "#3a3a44" : S.tab === "timer" ? pomo.phase === "work" ? "#b8690a" : "#23864a" : TINT[S.tab], TABS = [["missed", "bell", T("Notifications manquées")], ["call", "call", T("Appel")], ["apps", "grid", T("Applis")], ["music", "note", T("Musique")], ["volume", "vol", T("Volume")], ["timer", "timer", T("Minuteur")], ["tasks", "list", T("Tâches")], ["clip", "clip", T("Presse-papiers")], ["files", "folder", T("Fichiers")], ["print", "printer", T("Imprimante 3D")], ["home", "home", T("Maison")]], mk = (tag, cls, txt) => {
  let e = document.createElement(tag);
  return cls && (e.className = cls), txt != null && (e.textContent = txt), e;
}, ibtn = (icon, title, f, cls = "") => {
  let b = mk("button", `ib ${cls}`);
  return b.title = title, setIcon(b, icon), b.addEventListener("click", (e) => {
    e.stopPropagation(), f(e);
  }), b;
}, tabOn = { clip: () => cfg.tabClip, files: () => cfg.tabFiles, tasks: () => cfg.tabTasks, home: () => cfg.tabHome && !!(cfg.haUrl || watched().length), call: () => !!S.callSince, apps: () => cfg.tabApps, print: () => cfg.showPrint && !!print(), missed: () => missed.length > 0 }, PINNED = ["missed", "call"], FREE = TABS.map((t) => t[0]).filter((t) => !PINNED.includes(t)), tabOrder = () => [...PINNED, ...arrange(FREE, store.tabs.order)], able = (id) => !tabOn[id] || !!tabOn[id](), masked = (id) => (store.tabs.hidden || []).includes(id), shown = (id) => able(id) && (!masked(id) || S.force === id), visible = () => tabOrder().filter(shown), force = (id) => {
  S.tab = S.force = id, render();
}, goTab = (id) => {
  id !== S.force && (S.force = null), S.tab = id, S.pick = !1, clearTimeout(ask?.t), ask = null, apps.reset(), blurInput();
};
for (let [id, ic, title] of TABS) {
  let b = mk("button", id);
  b.dataset.t = id, b.title = title, setIcon(b, ic), b.addEventListener("click", () => {
    goTab(id), render();
  }), $(".tabs").append(b);
}
var redraw = (box, key, build) => {
  box.dataset.k !== key && (box.dataset.k = key, box.replaceChildren(...build()));
}, store = { tasks: [], files: [], apps: [], buttons: [], ha: null, seen: [], tabs: {} }, clip = { history: [], pinnedIds: [] }, save = () => invoke2(SeelenCommand.WriteFile, { filename: "donnees.json", content: JSON.stringify(store) }).catch(fail("enregistrement")), baseName = (p) => p.split(/[\\/]/).pop() || p, isImg = (p) => /\.(png|jpe?g|webp|gif|svg)$/i.test(p), asked = /* @__PURE__ */ new Set(), want = (o) => {
  let k = o.umid || o.path;
  !k || asked.has(k) || (asked.add(k), IconPackManager.requestIconExtraction(o).catch(() => {
  }));
}, fileIcon = (p) => {
  if (isImg(p)) return localSrc(p);
  try {
    let i = icons?.getIcon({ path: p });
    return i || want({ path: p }), localSrc(i && (i.dark || i.base));
  } catch {
    return null;
  }
}, addFiles = (paths) => {
  for (let p of paths) store.files.includes(p) || store.files.unshift(p);
  store.files.length = Math.min(store.files.length, 20), save();
}, progIcon = (a) => {
  let i = a.umid && appIcon(a.umid);
  return i || (a.umid && want({ umid: a.umid }), fileIcon(a.path));
}, apps = appsTab({
  root: $("[data-tab=apps]"),
  store: () => store,
  S,
  mk,
  ibtn,
  setIcon,
  redraw,
  T,
  icon: progIcon,
  save: () => save(),
  render: () => render(),
  load: () => get(SeelenCommand.GetStartMenuItems, []),
  launch: (a) => invoke2(SeelenCommand.OpenFile, { path: a.umid ? `shell:AppsFolder\\${a.umid}` : a.path }).then(() => shutPanel()).catch((e) => {
    fail("ouverture")(e), S.flash = T("Ouverture refusée ou impossible"), render(), setTimeout(() => {
      S.flash = "", render();
    }, 2500);
  })
}), discordOut = () => devices[1].flatMap((d) => d.sessions.filter(isDiscord).map((x) => ({ d, x }))), discordIn = () => devices[0].find((d) => d.sessions.some(isDiscord)), isMuted = () => {
  let o = discordOut();
  return o.length > 0 && o.every(({ x }) => x.muted);
};
function volRows(o) {
  let mic = devices[0].find((d) => d.isDefaultCommunications) || devices[0].find((d) => d.isDefaultMultimedia), rows = [];
  o && rows.push({ id: o.id, d: o.id, s: null, n: T("Général"), v: o.volume, m: o.muted, i: "vol" }), mic && rows.push({ id: mic.id, d: mic.id, s: null, n: T("Micro"), v: mic.volume, m: mic.muted, i: "mic" });
  let seen = /* @__PURE__ */ new Set();
  for (let x of o?.sessions || [])
    x.isSystem || seen.has(x.appId) || (seen.add(x.appId), rows.push({ id: x.appId, d: o.id, s: x.instanceId, n: x.name, v: x.volume, m: x.muted, i: "note", img: x.iconPath ? fileIcon(x.iconPath) : null }));
  return rows.slice(0, 9);
}
var pend = /* @__PURE__ */ new Map();
function setLevel(r, v) {
  let first2 = !pend.has(r.id);
  pend.set(r.id, v), first2 && setTimeout(() => {
    let n = pend.get(r.id);
    pend.delete(r.id), invoke2(SeelenCommand.SetVolumeLevel, { deviceId: r.d, sessionId: r.s, level: n / 100 }).catch(fail("volume"));
  }, 60);
}
function renderVolume(box, o) {
  let rows = volRows(o);
  redraw(box, rows.map((r) => r.id + r.s + (r.img || "")).join("|") || "vide", () => rows.length ? rows.map((r, i) => {
    let w = mk("div", "vol"), b = ibtn(r.i, T("Couper / rétablir"), () => {
      let c = volRows(output())[i];
      c && invoke2(SeelenCommand.MediaToggleMute, { deviceId: c.d, sessionId: c.s }).catch(fail("muet"));
    }), n = mk("span", "n", r.n), g = mk("input"), t = mk("span", "num");
    if (g.type = "range", g.min = 0, g.max = 100, g.setAttribute("aria-label", r.n), g.addEventListener("input", () => {
      dragging = !0, g.style.setProperty("--v", `${g.value}%`), text(t, `${g.value} %`), setLevel(r, Number(g.value));
    }), g.addEventListener("change", () => setTimeout(() => dragging = !1, 250)), r.img) {
      let im = mk("img");
      im.onerror = () => im.remove(), im.src = r.img, n.prepend(im, " "), im.style.cssText = "display:inline-block;vertical-align:-4px;margin-right:6px";
    }
    return w.append(b, n, g, t), w;
  }) : [mk("div", "empty", T("Aucun périphérique audio"))]), dragging || rows.forEach((r, i) => {
    let w = box.children[i], v = Math.round(r.v * 100), g = w?.querySelector("input");
    g && (g.value = v, g.style.setProperty("--v", `${r.m ? 0 : v}%`), text(w.querySelector(".num"), r.m ? T("Muet") : `${v} %`), w.querySelector(".ib").style.opacity = r.m ? 0.4 : 1);
  });
}
function renderTasks() {
  redraw($(".t-list"), JSON.stringify(store.tasks), () => store.tasks.length ? store.tasks.map((t) => {
    let w = mk("div", `it ${t.done ? "done" : ""}`), k = mk("span", "ck");
    return t.done && setIcon(k, "check"), w.append(k, mk("span", "x", t.text), ibtn("close", T("Supprimer"), () => {
      store.tasks = store.tasks.filter((x) => x !== t), save(), render();
    })), w.addEventListener("click", () => {
      t.done = !t.done, save(), render();
    }), w;
  }) : [mk("div", "empty", T("Rien à faire pour l'instant"))]);
}
var secret = (e) => cfg.clipMask && looksSecret(e.content.text, `${e.sourceAppName || ""} ${e.sourceAppPath || ""}`), gone = /* @__PURE__ */ new Set();
function purgeClip() {
  if (!cfg.tabClip || !(cfg.clipTtl > 0)) return;
  let pins = new Set(clip.pinnedIds), now = Date.now();
  for (let e of clip.history)
    pins.has(e.id) || gone.has(e.id) || now - Number(e.timestamp) > (secret(e) ? Math.min(2, cfg.clipTtl) : cfg.clipTtl) * 6e4 && (gone.add(e.id), invoke2(SeelenCommand.ClipboardDeleteEntry, { id: e.id }).catch((x) => {
      gone.delete(e.id), fail("effacement")(x);
    }));
}
function renderClip(box) {
  let pins = new Set(clip.pinnedIds), all = [...clip.history].sort((a, b) => pins.has(b.id) - pins.has(a.id)).slice(0, 25);
  redraw(box, all.map((e) => e.id + pins.has(e.id) + (S.seen === e.id)).join("|") + cfg.clipMask || "vide", () => all.length ? all.map((e) => {
    let c = e.content, w = mk("div", "it"), pinned = pins.has(e.id), hush = secret(e), shown2 = S.seen === e.id;
    if (c.bitmap) {
      let im = mk("img");
      im.src = c.bitmap.startsWith("data:") ? c.bitmap : `data:image/webp;base64,${c.bitmap}`, w.append(im);
    }
    return w.append(
      mk("span", `x ${hush && !shown2 ? "hush" : ""}`, hush && !shown2 ? T("•••••••••• masqué") : (c.text || c.webLink || (c.files?.length ? c.files.map(baseName).join(", ") : c.bitmap ? T("Image") : T("Contenu copié"))).replace(/\s+/g, " ").trim().slice(0, 200)),
      ...hush ? [ibtn("eye", shown2 ? T("Masquer") : T("Afficher 5 secondes"), () => {
        S.seen = shown2 ? null : e.id, render(), shown2 || setTimeout(() => {
          S.seen === e.id && (S.seen = null, render());
        }, 5e3);
      })] : [],
      mk("span", "m", e.sourceAppName || ""),
      ibtn("pin", pinned ? T("Détacher") : T("Épingler"), () => invoke2(pinned ? SeelenCommand.ClipboardUnpinEntry : SeelenCommand.ClipboardPinEntry, { id: e.id }).catch(fail("épingle")), pinned ? "pin" : ""),
      ibtn("close", T("Supprimer"), () => invoke2(SeelenCommand.ClipboardDeleteEntry, { id: e.id }).catch(fail("suppression")))
    ), w.addEventListener("click", async () => {
      try {
        await invoke2(SeelenCommand.ClipboardSetContent, { id: e.id }), S.flash = T("Copié");
      } catch {
        S.flash = T("Copie impossible");
      }
      render(), setTimeout(() => {
        S.flash = "", render();
      }, 1500);
    }), w;
  }) : [mk("div", "empty", clip.isHistoryEnabled === !1 ? T("Active l'historique du presse-papiers dans Windows (Win + V)") : T("Presse-papiers vide"))]);
}
function renderFiles() {
  redraw($(".f-list"), store.files.map((f) => f + (fileIcon(f) ? 1 : 0)).join("|"), () => store.files.map((f) => {
    let w = mk("div", "f"), im = mk("img");
    return im.src = fileIcon(f) || iconData("folder"), im.onerror = () => {
      im.onerror = null, im.src = iconData("folder");
    }, w.title = f, w.append(im, mk("span", "x", baseName(f)), ibtn("close", T("Retirer de l'étagère (le fichier n'est pas supprimé)"), () => {
      store.files = store.files.filter((x) => x !== f), save(), render();
    })), w.addEventListener("click", () => invoke2(SeelenCommand.SelectFileOnExplorer, { path: f }).catch(() => {
      S.flash = T("Fichier introuvable"), render();
    })), w;
  })), $(".f-empty").hidden = store.files.length > 0;
}
function renderMissed(box) {
  redraw(box, missed.map((x) => `${x.id}${x.at}${x.umid && appIcon(x.umid) ? 1 : 0}`).join("|"), () => missed.map((x) => {
    let w = mk("div", "it"), im = mk("img", "sm");
    return im.src = x.umid && appIcon(x.umid) || iconData(x.icon || "bell"), im.onerror = () => im.remove(), w.append(im, mk("span", "x", [x.title, x.body].filter(Boolean).join(" · ")), mk("span", "m", `${x.meta} ${new Date(x.at).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" })}`), ibtn("close", T("Retirer"), () => forget(x))), w.addEventListener("click", () => {
      missed.splice(missed.indexOf(x), 1), S.panel = S.hover = !1, x.open?.(), render();
    }), w;
  }));
}
var slid = !1;
function renderTune() {
  let box = $("[data-tab=tune]"), list = arrange(FREE, store.tabs.order).filter(able), names = new Map(TABS.map((t) => [t[0], t])), put = (v) => {
    store.tabs = { ...store.tabs, ...v }, save(), render();
  };
  return redraw(box, list.map((id) => id + masked(id)).join(), () => list.map((id) => {
    let [, ic, title] = names.get(id), w = mk("div", `ap tn ${masked(id) ? "off" : ""}`), face = mk("span", "a-i"), k = mk("span", "ck");
    return w.dataset.id = id, setIcon(face, ic), masked(id) || setIcon(k, "check"), w.append(face, mk("span", "x", title), k), w.title = masked(id) ? T("Afficher") : T("Masquer"), w.addEventListener("click", () => {
      if (slid) return;
      let h = store.tabs.hidden || [];
      if (masked(id)) return put({ hidden: h.filter((x) => x !== id) });
      if (list.filter((x) => !masked(x)).length > 1) return put({ hidden: [...h, id] });
      S.flash = T("Garde au moins un onglet"), render(), setTimeout(() => {
        S.flash = "", render();
      }, 2500);
    }), w.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      let x0 = e.clientX, y0 = e.clientY, ghost = null, goal = null;
      slid = !1;
      let clear = () => box.querySelectorAll(".before,.after").forEach((n) => n.classList.remove("before", "after")), move = (v) => {
        if (!ghost) {
          if (Math.hypot(v.clientX - x0, v.clientY - y0) < 6) return;
          slid = S.grab = !0, w.setPointerCapture(e.pointerId), ghost = face.cloneNode(!0), ghost.classList.add("ghost", "tg"), document.body.append(ghost), w.classList.add("held"), w.removeAttribute("title");
        }
        ghost.style.left = `${v.clientX}px`, ghost.style.top = `${v.clientY}px`, clear(), goal = null;
        let t = document.elementFromPoint(v.clientX, v.clientY)?.closest?.(".tn");
        if (!t || t === w) return;
        let r = t.getBoundingClientRect(), where = v.clientX < r.left + r.width / 2 ? "before" : "after";
        goal = { to: t.dataset.id, where }, t.classList.add(where);
      }, end = (ok) => () => {
        if (w.removeEventListener("pointermove", move), w.removeEventListener("pointerup", up), w.removeEventListener("pointercancel", no), clear(), ghost?.remove(), w.classList.remove("held"), S.grab = !1, setTimeout(() => {
          slid = !1;
        }, 0), ok && goal) {
          let l = arrange(FREE, store.tabs.order);
          put({ order: drop(l, l.indexOf(id), l.indexOf(goal.to), goal.where) });
        }
      }, up = end(!0), no = end(!1);
      w.addEventListener("pointermove", move), w.addEventListener("pointerup", up), w.addEventListener("pointercancel", no);
    }), w;
  })), Math.max(1, Math.ceil(list.length / 6)) * 76;
}
function renderPanel(p, o, now, hm) {
  let tabs = visible();
  S.tab !== "tune" && !tabs.includes(S.tab) && (S.tab = tabs[0] || "tune"), document.querySelectorAll(".tabs button").forEach((b) => {
    b.hidden = !tabs.includes(b.dataset.t), b.style.order = tabs.indexOf(b.dataset.t), b.classList.toggle("on", b.dataset.t === S.tab);
  }), document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.tab === S.tab)), text($(".p-clock"), hm), text($(".p-date"), now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })), text($(".p-flag"), S.flash || (isDnd() ? T("Ne pas déranger") : ""));
  let nDone = store.tasks.filter((t) => t.done).length, cl = $(".b-clear");
  cl.hidden = !(S.tab === "tasks" && nDone || S.tab === "files" && store.files.length || S.tab === "apps" || S.tab === "missed" || S.tab === "tune" && (store.tabs.order || store.tabs.hidden?.length) || S.tab === "home" && ha.status === "ok"), $(".p-tune").classList.toggle("on", S.tab === "tune"), text(cl, S.tab === "tune" ? T("Ordre d'origine") : S.tab === "apps" ? S.add ? T("Terminé") : T("Ajouter des applis") : S.tab === "missed" ? T("Tout effacer") : S.tab === "home" ? S.pick ? T("Terminé") : T("Choisir les boutons") : S.tab === "tasks" ? T("Retirer les tâches faites") : T("Vider l'étagère"));
  let h = 104;
  if (S.tab === "music") {
    let art = p ? localSrc(p.thumbnail) : null;
    setImg($(".p-art"), art), $(".p-noart").hidden = !!art, setIcon($(".p-noart"), "note"), text($(".p-title"), p?.title || T("Aucune lecture en cours")), text($(".p-author"), p?.author || "");
    let len = p ? Number(p.timeline.end) / 1e9 : 0, pos = p ? Math.min(len, Number(p.timeline.position) / 1e9 + (p.playing ? (Date.now() - mediaAt) / 1e3 : 0)) : 0;
    $(".p-time").hidden = !(len > 0), text($(".p-time .a"), clock(pos)), text($(".p-time .z"), clock(len)), $(".p-time .bar b").style.width = `${len ? pos / len * 100 : 0}%`;
    let c = p?.availableControls;
    $(".b-prev").disabled = !c?.previous, $(".b-next").disabled = !c?.next, $(".b-play").disabled = !p, setIcon($(".b-play"), p?.playing ? "pause" : "play"), len > 0 || (h = 82);
  } else if (S.tab === "volume") {
    let b = $("[data-tab=volume]");
    renderVolume(b, o), h = Math.min(6, Math.max(1, b.children.length)) * 32 + 4;
  } else if (S.tab === "timer")
    text($(".p-pomo .k"), pomo.phase === "work" ? T("Focus") : T("Pause")), text($(".p-pomo .t"), clock(pomoLeft())), setIcon($(".b-pstart"), pomo.running ? "pause" : "play"), $(".prog b").style.width = `${100 - pomoLeft() / phaseLen(pomo.phase) * 100}%`, h = 76;
  else if (S.tab === "tasks")
    renderTasks(), h = Math.min(5, Math.max(1, store.tasks.length)) * 34 + 42;
  else if (S.tab === "clip") {
    let b = $("[data-tab=clip]");
    renderClip(b), h = Math.min(6, Math.max(1.5, b.children.length)) * 34 + 2;
  } else if (S.tab === "files") renderFiles();
  else if (S.tab === "home") h = renderHome();
  else if (S.tab === "print") h = renderPrint();
  else if (S.tab === "tune") h = renderTune();
  else if (S.tab === "apps") h = apps.draw();
  else if (S.tab === "missed") {
    let b = $("[data-tab=missed]");
    renderMissed(b), h = Math.min(6, Math.max(1, b.children.length)) * 34 + 2;
  } else if (S.tab === "call") {
    text($(".call-head .d"), clock((Date.now() - S.callSince) / 1e3));
    let m = !!discordIn()?.muted, d = isMuted();
    text($(".b-mic"), m ? T("Rétablir le micro") : T("Couper le micro")), $(".b-mic").classList.toggle("off", m), text($(".b-deaf"), d ? T("Rétablir le son") : T("Couper le son")), $(".b-deaf").classList.toggle("off", d), $(".b-deaf").disabled = !discordOut().length, h = 98;
  }
  document.documentElement.style.setProperty("--panel-h", `${Math.round(h) + 82}px`);
}
var tNew = $(".t-new"), typing = null, blurInput = () => {
  if (!typing) return;
  let i = typing;
  typing = null, i.blur(), widget.window.setFocusable(!1).catch(fail("clavier"));
};
function endKeys() {
  S.keys && (S.keys = !1, typing || widget.window.setFocusable(!1).catch(fail("clavier")));
}
function shutPanel() {
  blurInput(), endKeys(), apps.reset(), S.panel = S.hover = S.reveal = S.pick = !1, S.seen = S.force = null, S.tab === "tune" && (S.tab = S.prev), render();
}
async function toggleByKey() {
  if (!isFullscreen()) {
    if (S.panel) return shutPanel();
    openPanel(), S.keys = !0;
    try {
      await widget.window.setFocusable(!0), await widget.focus();
    } catch (e) {
      fail("clavier")(e);
    }
  }
}
document.addEventListener("keydown", (e) => {
  if (!S.panel || !S.keys || typing) return;
  if (e.key === "Escape") return shutPanel();
  let d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!d || e.target.type === "range") return;
  let l = visible();
  l.length && goTab(l[(l.indexOf(S.tab) + d + l.length) % l.length]), render();
});
for (let i of [tNew, $(".n-in"), $(".h-token"), $(".a-q"), $(".a-name")])
  i.addEventListener("click", (e) => e.stopPropagation()), i.addEventListener("pointerdown", async () => {
    if (typing) {
      typing = i;
      return;
    }
    typing = i;
    try {
      await widget.window.setFocusable(!0), await widget.focus(), i.focus();
    } catch (e) {
      fail("clavier")(e);
    }
  }), i.addEventListener("keydown", (e) => {
    e.key === "Escape" && (e.stopPropagation(), shutPanel()), e.key === "Enter" && i === $(".a-name") && (blurInput(), render());
  });
$(".n-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  let p = S.peek, v = $(".n-in").value.trim();
  if (!(!p?.reply || !v))
    try {
      await p.reply.send(v), $(".n-in").value = "", blurInput(), S.hover = !1, clearTimeout(peekTimer), S.peek = null, endPeek();
    } catch (x) {
      console.error("réponse", x), text($(".n-meta"), T("Réponse non envoyée"));
    }
});
$(".n-form").addEventListener("click", (e) => e.stopPropagation());
$(".t-form").addEventListener("submit", (e) => {
  e.preventDefault();
  let v = tNew.value.trim();
  v && (store.tasks.unshift({ text: v, done: !1 }), store.tasks.length = Math.min(store.tasks.length, 50), tNew.value = "", save(), render());
});
[[".b-prev", "prev"], [".b-next", "next"], [".n-close", "close"], [".n-send", "send"], [".b-pskip", "next"], [".b-preset", "reset"]].forEach(([s, n]) => setIcon($(s), n));
var on = (s, f) => $(s).addEventListener("click", (e) => {
  e.stopPropagation(), f(e);
});
$(".v-compact").addEventListener("click", openPanel);
$(".v-notif").addEventListener("click", () => {
  let p = S.peek;
  p && (S.peek = null, clearTimeout(peekTimer), p.open?.(), S.panel || (S.hover = !1, endPeek()));
});
on(".n-close", () => {
  let p = S.peek;
  S.hover = !1, clearTimeout(peekTimer), p?.id && invoke2(SeelenCommand.NotificationsClose, { id: p.id }).catch(fail("fermeture")), endPeek();
});
on(".b-prev", media(SeelenCommand.MediaPrev));
on(".b-play", media(SeelenCommand.MediaTogglePlayPause));
on(".b-next", media(SeelenCommand.MediaNext));
on(".b-mute", toggleMute);
on(".b-mic", () => {
  let d = discordIn();
  d && invoke2(SeelenCommand.MediaToggleMute, { deviceId: d.id, sessionId: null }).catch(fail("micro"));
});
on(".b-deaf", () => {
  let want2 = !isMuted(), seen = /* @__PURE__ */ new Set();
  for (let { d, x } of discordOut())
    seen.has(d.id) || x.muted === want2 || (seen.add(d.id), invoke2(SeelenCommand.MediaToggleMute, { deviceId: d.id, sessionId: x.instanceId }).catch(fail("son Discord")));
});
on(".b-odisc", () => invoke2(SeelenCommand.OpenFile, { path: "discord://" }).catch(fail("ouverture de Discord")));
on(".pr-pic", () => {
  S.pic = S.pic === "cover" ? "cam" : "cover", render();
});
setIcon($(".p-tune"), "tune");
on(".p-tune", () => {
  if (S.tab === "tune") goTab(S.prev);
  else {
    let from = S.tab;
    goTab("tune"), S.prev = from;
  }
  render();
});
on(".b-clear", () => {
  if (S.tab === "tune")
    return store.tabs = {}, save(), render();
  if (S.tab === "apps") return apps.pick();
  if (S.tab === "missed")
    return missed.length = 0, render();
  if (S.tab === "home")
    return S.pick = !S.pick, render();
  S.tab === "tasks" ? store.tasks = store.tasks.filter((t) => !t.done) : store.files = [], save(), render();
});
$(".h-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  let i = $(".h-token"), v = i.value.trim();
  v && (i.value = "", blurInput(), store.ha = await seal(v), await save(), connect(!0));
});
$(".seek").addEventListener("click", (e) => {
  let p = player(), b = e.currentTarget.getBoundingClientRect();
  p?.availableControls.seek && invoke2(SeelenCommand.MediaSeek, { id: p.umid, position: Math.round((e.clientX - b.left) / b.width * Number(p.timeline.end)) }).catch(fail("position"));
});
on(".b-pstart", pomoToggle);
on(".b-pskip", () => pomoPhase(pomo.phase === "work" ? "break" : "work", pomo.running));
on(".b-preset", () => pomoPhase("work", !1));
var roll = 0, rollAt = 0, rollV = 0;
el.addEventListener("wheel", (e) => {
  let o = output();
  if (!cfg.wheelVolume || !o || S.panel && S.tab !== "music" || S.peek?.kind === "notif" || (e.preventDefault(), roll += e.deltaY, Math.abs(roll) < 30)) return;
  let up = roll < 0;
  roll = 0, rollV = Math.max(0, Math.min(100, (Date.now() - rollAt < 600 ? rollV : Math.round(o.volume * 100)) + (up ? 2 : -2))), rollAt = Date.now(), up && o.muted && toggleMute(), setLevel({ id: o.id, d: o.id, s: null }, rollV), S.panel ? (S.flash = `${T("Volume")} ${rollV} %`, render(), clearTimeout(S.ft), S.ft = setTimeout(() => {
    S.flash = "", render();
  }, 1200)) : peek({ kind: "volume" }, 1600);
}, { passive: !1 });
var leaveTimer = 0;
function setHover(h) {
  h ? (clearTimeout(leaveTimer), leaveTimer = 0, S.hover || (S.hover = !0, render())) : S.hover && !leaveTimer && (leaveTimer = setTimeout(() => {
    leaveTimer = 0, !(dragging || typing || S.drag || S.grab) && shutPanel();
  }, 600));
}
function onMouse([x, y]) {
  if (!monitor || !S.visible) return;
  let d = window.devicePixelRatio || 1, cx = (monitor.rect.left + monitor.rect.right) / 2, r = el.getBoundingClientRect(), lx = (x - cx) / d + W / 2, ly = (y - monitor.rect.top) / d, g = 4, inside = S.grab || ly >= 0 && lx >= r.left - g && lx <= r.right + g && ly <= r.bottom + g;
  setThrough(!inside), setHover(inside), typing && !inside && ly > r.bottom + 60 && (blurInput(), setHover(!1));
}
var sub = (e, f) => subscribe(e, ({ payload }) => {
  try {
    f(payload);
  } catch (x) {
    console.error(e, x);
  }
}).catch(fail(e));
monitor = pickMonitor(await get(SeelenCommand.SystemGetMonitors, []));
await place();
setThrough(!0);
await Settings.onChange((s) => {
  applyCfg(s), connect(), (!pomoActive() || !pomo.running && pomo.left > phaseLen(pomo.phase)) && (pomo.left = phaseLen(pomo.phase)), render();
});
await Promise.all([
  sub(SeelenEvent.SystemMonitorsChanged, (l) => {
    monitor = pickMonitor(l), place(), render();
  }),
  sub(SeelenEvent.UserAppWindowsChanged, (l) => {
    windows = l, render();
  }),
  sub(SeelenEvent.NotificationsModeChanged, (m) => {
    notifMode = m, render();
  }),
  sub(SeelenEvent.FocusAssistChanged, (v) => {
    focusAssist = v, render();
  }),
  sub(SeelenEvent.MediaSessions, onMedia),
  sub(SeelenEvent.MediaDevices, onDevices),
  sub(SeelenEvent.Notifications, onNotifications),
  sub(SeelenEvent.GlobalMouseMove, onMouse),
  sub(SeelenEvent.ClipboardDataChanged, (d) => {
    clip = d, purgeClip(), render();
  }),
  sub(SeelenEvent.GlobalFocusChanged, (f) => {
    f.id !== widget.windowId && (S.keys && !S.hover ? shutPanel() : typing && blurInput());
  }),
  getCurrentWebview().onDragDropEvent(({ payload: d }) => {
    if (!cfg.tabFiles) return;
    let z = $("[data-tab=files]");
    d.type === "enter" || d.type === "over" ? (S.drag = !0, (!S.panel || S.tab !== "files") && (openPanel(), force("files")), z.classList.add("drop")) : (S.drag = !1, z.classList.remove("drop"), d.type === "drop" && addFiles(d.paths || []), render());
  }).catch(fail("glisser-déposer"))
]);
[windows, notifMode, focusAssist] = await Promise.all([get(SeelenCommand.GetUserAppWindows, []), get(SeelenCommand.GetNotificationsMode, "All"), get(SeelenCommand.GetFocusAssist, !1)]);
try {
  store = { ...store, ...JSON.parse(await invoke2(SeelenCommand.ReadFile, { filename: "donnees.json" })) };
} catch {
}
connect();
setTimeout(checkServers, 1500);
setInterval(checkServers, 3e4);
clip = await get(SeelenCommand.ClipboardGetData, clip);
purgeClip();
setInterval(purgeClip, 3e4);
onNotifications(await get(SeelenCommand.GetNotifications, []));
onMedia(await get(SeelenCommand.GetMediaSessions, []));
onDevices(await get(SeelenCommand.GetMediaDevices, [[], []]));
IconPackManager.create().then((m) => {
  icons = m, m.onChange(render), render();
}).catch(fail("icônes"));
widget.onTrigger(toggleByKey);
setInterval(() => {
  pomoTick(), S.visible !== !1 && render();
}, 1e3);
window.matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", place);
render();
await widget.ready({ show: S.visible });
