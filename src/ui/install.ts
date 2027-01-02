/** Local installation controls. No tracking, network requests or persistent storage. */
export type InstallMode = 'hidden' | 'prompt' | 'ios-safari' | 'ios-other' | 'generic';

export interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type InstallNavigator = Pick<Navigator, 'userAgent' | 'platform' | 'maxTouchPoints'> & {
  standalone?: boolean;
};

export interface InstallWindow {
  navigator: InstallNavigator;
  addEventListener(type: string, listener: (event: Event) => void): void;
  removeEventListener(type: string, listener: (event: Event) => void): void;
  matchMedia?(
    query: string,
  ): Pick<MediaQueryList, 'matches'> &
    Partial<Pick<MediaQueryList, 'addEventListener' | 'removeEventListener' | 'addListener' | 'removeListener'>>;
}

export interface InstallState {
  mode: InstallMode;
}

export function detectIos(
  nav: Pick<InstallNavigator, 'userAgent' | 'platform' | 'maxTouchPoints'>,
): 'ios-safari' | 'ios-other' | null {
  const ua = nav.userAgent;
  // iPadOS desktop mode reports itself as a Mac with touch support.
  const ipad = (nav.platform === 'MacIntel' || /Macintosh/.test(ua)) && nav.maxTouchPoints > 1;
  if (!/iPhone|iPad|iPod/i.test(ua) && !ipad) return null;
  const otherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|Ddg\/|GSA\/|YaBrowser|Brave|FBAN|FBAV|Instagram/i;
  if (otherBrowser.test(ua) || !/Safari\//.test(ua) || !/Version\//.test(ua)) return 'ios-other';
  return 'ios-safari';
}

function isInstallPrompt(event: Event): event is InstallPromptEvent {
  const e = event as Partial<InstallPromptEvent>;
  return typeof e.prompt === 'function' && e.userChoice !== undefined;
}

export const HIDDEN_INSTALL_STATE: InstallState = Object.freeze({ mode: 'hidden' });

export function createInstallController(win: InstallWindow) {
  const listeners = new Set<() => void>();
  const media = ['(display-mode: standalone)', '(display-mode: minimal-ui)'].flatMap((q) => {
    try {
      return win.matchMedia ? [win.matchMedia(q)] : [];
    } catch {
      return [];
    }
  });
  let deferred: InstallPromptEvent | null = null;
  let installed = false;
  let prompting = false;
  let connected = false;
  let state: InstallState = HIDDEN_INSTALL_STATE;

  function compute(): InstallMode {
    if (installed || win.navigator.standalone === true || media.some((m) => m.matches)) return 'hidden';
    if (prompting) return 'prompt';
    if (deferred) return 'prompt';
    return detectIos(win.navigator) ?? 'generic';
  }

  function update() {
    const mode = compute();
    if (mode === state.mode) return;
    state = mode === 'hidden' ? HIDDEN_INSTALL_STATE : { mode };
    for (const l of listeners) l();
  }

  function onBeforeInstall(event: Event) {
    if (!isInstallPrompt(event)) return;
    event.preventDefault();
    // A new prompt means the browser allows installation again, for example after uninstalling.
    installed = false;
    deferred = event;
    update();
  }

  function onInstalled() {
    installed = true;
    deferred = null;
    prompting = false;
    update();
  }

  function connect() {
    if (connected) return;
    connected = true;
    win.addEventListener('beforeinstallprompt', onBeforeInstall);
    win.addEventListener('appinstalled', onInstalled);
    win.addEventListener('pageshow', update);
    for (const m of media) {
      if (m.addEventListener) m.addEventListener('change', update);
      else m.addListener?.(update);
    }
    update();
  }

  function disconnect() {
    if (!connected) return;
    connected = false;
    win.removeEventListener('beforeinstallprompt', onBeforeInstall);
    win.removeEventListener('appinstalled', onInstalled);
    win.removeEventListener('pageshow', update);
    for (const m of media) {
      if (m.removeEventListener) m.removeEventListener('change', update);
      else m.removeListener?.(update);
    }
  }

  async function install(): Promise<void> {
    const event = deferred;
    if (!event || prompting || compute() === 'hidden') return;
    deferred = null;
    prompting = true;
    try {
      // Call prompt synchronously so the browser still sees the user's click.
      await event.prompt();
      const choice = await event.userChoice;
      if (choice.outcome === 'accepted') {
        installed = true;
        deferred = null;
      }
    } catch {
      // The footer falls back to manual installation instructions.
    } finally {
      prompting = false;
      update();
    }
  }

  update();

  return {
    connect,
    disconnect,
    install,
    getState: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export type InstallController = ReturnType<typeof createInstallController>;

let browserController: InstallController | null = null;

/** Called once at startup, before rendering, so an early browser prompt is not missed. */
export function startInstallController(): InstallController | null {
  if (typeof window === 'undefined') return null;
  if (!browserController) {
    browserController = createInstallController(window as unknown as InstallWindow);
    browserController.connect();
  }
  return browserController;
}
