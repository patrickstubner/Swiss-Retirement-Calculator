import { useId, useRef, useSyncExternalStore } from 'react';
import { HIDDEN_INSTALL_STATE, type InstallController, type InstallState, startInstallController } from '../install';

const noSubscribe = () => () => undefined;
const hidden = () => HIDDEN_INSTALL_STATE;

function ShareIcon() {
  return (
    <svg
      className="install-share-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 15V3m-4 4 4-4 4 4" />
      <path d="M8 10H5v11h14V10h-3" />
    </svg>
  );
}

export function InstallAppView({
  state,
  placement,
  onInstall,
}: {
  state: InstallState;
  placement: 'header' | 'footer';
  onInstall: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const { mode } = state;
  if (mode === 'hidden' || (mode === 'generic' && placement === 'header')) return null;

  const ios = mode === 'ios-safari' || mode === 'ios-other';

  return (
    <div className={`install-app install-app--${placement}`}>
      <button
        ref={trigger}
        type="button"
        className="knopf knopf--sekundaer install-app__button"
        aria-haspopup={mode === 'prompt' ? undefined : 'dialog'}
        onClick={() => {
          if (mode === 'prompt') onInstall();
          else if (dialog.current && !dialog.current.open) dialog.current.showModal();
        }}
      >
        {mode === 'generic' ? 'So installieren Sie die App' : 'App installieren'}
      </button>
      {mode !== 'prompt' ? (
        <dialog
          ref={dialog}
          className="install-dialog"
          aria-labelledby={titleId}
          onClose={() => trigger.current?.focus()}
        >
          <h2 id={titleId}>Zum Home-Bildschirm hinzufügen</h2>
          {ios ? (
            <>
              {mode === 'ios-other' ? (
                <p className="install-dialog__note">
                  In Chrome, Firefox und Edge können Sie ab iOS 16.4 beziehungsweise iPadOS 16.4 ebenfalls das
                  Teilen-Menü des Browsers verwenden. Fehlt die Option, öffnen Sie diese Seite in Safari. Das gilt auch,
                  wenn Sie einen Link innerhalb einer anderen App geöffnet haben.
                </p>
              ) : null}
              <ol>
                <li>
                  Öffnen Sie das Menü <strong>«Teilen»</strong> <ShareIcon /> (Quadrat mit Pfeil nach oben).
                  {mode === 'ios-safari'
                    ? ' Je nach Safari-Ansicht finden Sie es unter der Taste mit den drei Punkten (⋯).'
                    : ' Es befindet sich je nach Browser in der Adressleiste oder im Browser-Menü.'}
                </li>
                <li>
                  Scrollen Sie nach unten und wählen Sie <strong>«Zum Home-Bildschirm»</strong>. In neueren Versionen
                  kann der Eintrag <strong>«Zu Home-Bildschirm hinzufügen»</strong> heissen. Fehlt er, ergänzen Sie ihn
                  ganz unten unter «Aktionen bearbeiten».
                </li>
                <li>
                  Lassen Sie <strong>«Als Web-App öffnen»</strong> eingeschaltet, falls diese Option erscheint, und
                  tippen Sie auf <strong>«Hinzufügen»</strong>.
                </li>
              </ol>
              <p className="install-dialog__data">
                Die installierte App speichert ihre Eingaben getrennt vom Browser. Zum Übernehmen legen Sie auf der
                Startseite mit «Version B anlegen» eine zweite Version an und wählen dann «Exportieren (Datei)».
                Importieren Sie die Datei danach auf demselben Weg in der installierten App.
              </p>
            </>
          ) : (
            <p>
              Dieser Browser bietet gerade keine direkte Installation an. Öffnen Sie die Seite in Chrome oder Edge und
              wählen Sie dort im Browser-Menü «App installieren» oder «Zum Startbildschirm hinzufügen». Auf dem iPhone
              oder iPad verwenden Sie das Teilen-Menü von Safari.
            </p>
          )}
          <button type="button" className="knopf" onClick={() => dialog.current?.close()}>
            Schliessen
          </button>
        </dialog>
      ) : null}
    </div>
  );
}

export function InstallApp({ placement }: { placement: 'header' | 'footer' }) {
  const controller: InstallController | null = startInstallController();
  const state = useSyncExternalStore(
    controller ? controller.subscribe : noSubscribe,
    controller ? controller.getState : hidden,
    hidden,
  );
  return (
    <InstallAppView
      state={state}
      placement={placement}
      onInstall={() => {
        void controller?.install();
      }}
    />
  );
}
