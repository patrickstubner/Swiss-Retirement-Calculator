import { describe, expect, it, rs } from '@rstest/core';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { InstallAppView } from './components/InstallApp';
import { createInstallController, detectIos, type InstallMode, type InstallWindow } from './install';

const ANDROID =
  'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const IPAD =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15';

function env(options: { ua?: string; touch?: number; standalone?: boolean; iosStandalone?: boolean } = {}) {
  const events = new EventTarget();
  const mediaEvents = new EventTarget();
  const media = {
    matches: options.standalone ?? false,
    addEventListener: (type: 'change', listener: EventListenerOrEventListenerObject) =>
      mediaEvents.addEventListener(type, listener),
    removeEventListener: (type: 'change', listener: EventListenerOrEventListenerObject) =>
      mediaEvents.removeEventListener(type, listener),
  };
  const minimal = { matches: false, addEventListener: () => undefined, removeEventListener: () => undefined };
  const navigator = {
    userAgent: options.ua ?? ANDROID,
    platform: '',
    maxTouchPoints: options.touch ?? 0,
    standalone: options.iosStandalone,
  };
  const win = {
    navigator,
    addEventListener: (type: string, listener: (e: Event) => void) => events.addEventListener(type, listener),
    removeEventListener: (type: string, listener: (e: Event) => void) => events.removeEventListener(type, listener),
    matchMedia: (q: string) => (q.includes('standalone') ? media : minimal),
  } as unknown as InstallWindow;
  const controller = createInstallController(win);
  controller.connect();
  return { events, media, mediaEvents, controller };
}

function offer(events: EventTarget, outcome: 'accepted' | 'dismissed' = 'accepted') {
  const prompt = rs.fn(() => Promise.resolve());
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    prompt,
    userChoice: Promise.resolve({ outcome }),
  });
  events.dispatchEvent(event);
  return { event, prompt };
}

function render(mode: InstallMode, placement: 'header' | 'footer' = 'header') {
  return renderToStaticMarkup(
    createElement(InstallAppView, { state: { mode }, placement, onInstall: () => undefined }),
  );
}

describe('installation', () => {
  it('captures the browser prompt and only shows it on request, once', async () => {
    const { events, controller } = env();
    const listener = rs.fn();
    controller.subscribe(listener);
    const { event, prompt } = offer(events);
    expect(event.defaultPrevented).toBe(true);
    expect(controller.getState().mode).toBe('prompt');
    expect(listener).toHaveBeenCalled();
    expect(prompt).not.toHaveBeenCalled();
    const pending = controller.install();
    expect(prompt).toHaveBeenCalledTimes(1);
    await pending;
    await controller.install();
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(controller.getState().mode).toBe('hidden');
  });

  it('falls back to manual help after dismissal and accepts a later prompt', async () => {
    const { events, controller } = env();
    offer(events, 'dismissed');
    await controller.install();
    expect(controller.getState().mode).toBe('generic');
    offer(events);
    expect(controller.getState().mode).toBe('prompt');
  });

  it('handles a failing prompt and ignores malformed events', async () => {
    const { events, controller } = env();
    const malformed = new Event('beforeinstallprompt', { cancelable: true });
    events.dispatchEvent(malformed);
    expect(controller.getState().mode).toBe('generic');
    expect(malformed.defaultPrevented).toBe(false);
    events.dispatchEvent(
      Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
        prompt: () => {
          throw new Error('unavailable');
        },
        userChoice: Promise.resolve({ outcome: 'dismissed' }),
      }),
    );
    await controller.install();
    expect(controller.getState().mode).toBe('generic');
  });

  it('hides the entry after appinstalled on Android and iOS', async () => {
    for (const ua of [ANDROID, IPHONE]) {
      const { events, controller } = env({ ua });
      const { prompt } = offer(events);
      events.dispatchEvent(new Event('appinstalled'));
      expect(controller.getState().mode).toBe('hidden');
      await controller.install();
      expect(prompt).not.toHaveBeenCalled();
    }
  });

  it('hides the entry in standalone mode and follows display mode changes', () => {
    expect(env({ standalone: true }).controller.getState().mode).toBe('hidden');
    expect(env({ ua: IPHONE, iosStandalone: true }).controller.getState().mode).toBe('hidden');
    const { controller, events, media, mediaEvents } = env();
    offer(events);
    media.matches = true;
    mediaEvents.dispatchEvent(new Event('change'));
    expect(controller.getState().mode).toBe('hidden');
    media.matches = false;
    mediaEvents.dispatchEvent(new Event('change'));
    expect(controller.getState().mode).toBe('prompt');
  });

  it('detects iPhone, iPad and other iOS browsers', () => {
    const d = (userAgent: string, maxTouchPoints = 5, platform = '') =>
      detectIos({ userAgent, maxTouchPoints, platform });
    expect(d(IPHONE)).toBe('ios-safari');
    expect(d(IPAD)).toBe('ios-safari');
    expect(d(IPAD, 0, 'MacIntel')).toBeNull();
    expect(d(ANDROID)).toBeNull();
    expect(d(IPHONE.replace('Version/18.5', 'CriOS/140.0'))).toBe('ios-other');
    expect(d(IPHONE.replace('Version/18.5', 'FxiOS/140.0'))).toBe('ios-other');
    expect(d(IPHONE.replace('Version/18.5', 'EdgiOS/140.0'))).toBe('ios-other');
    expect(d('Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')).toBe(
      'ios-other',
    );
    expect(env({ ua: IPHONE }).controller.getState().mode).toBe('ios-safari');
  });

  it('removes listeners and subscribers', () => {
    const { events, controller } = env();
    const listener = rs.fn();
    const unsubscribe = controller.subscribe(listener);
    unsubscribe();
    controller.connect();
    controller.disconnect();
    offer(events);
    expect(listener).not.toHaveBeenCalled();
    expect(controller.getState().mode).toBe('generic');
  });

  it('renders the install button, the iOS guide and fallback help', () => {
    expect(render('prompt')).toContain('App installieren');
    expect(render('prompt')).not.toContain('<dialog');
    expect(render('hidden')).toBe('');
    const safari = render('ios-safari');
    expect(safari).toContain('App installieren');
    expect(safari).toContain('«Teilen»');
    expect(safari).toContain('«Zum Home-Bildschirm»');
    expect(safari).toContain('«Hinzufügen»');
    expect(safari).not.toContain('install-dialog__note');
    expect(render('ios-other')).toContain('install-dialog__note');
    expect(render('generic')).toBe('');
    expect(render('generic', 'footer')).toContain('So installieren Sie die App');
  });
});
