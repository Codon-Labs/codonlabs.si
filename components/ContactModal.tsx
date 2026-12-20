'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { site } from '@/lib/content';

const ModalContext = createContext<() => void>(() => {});

// Opens the calendar. Without JavaScript it is a normal link to the booking page.
export function BookButton({ className }: { className?: string }) {
  const open = useContext(ModalContext);
  return (
    <a
      href={site.bookingUrl}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        open();
      }}
    >
      Book a call
    </a>
  );
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [calendarReady, setCalendarReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const open = useCallback(() => {
    setMounted(true);
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', '#book');
  }, []);

  const close = useCallback(() => {
    setVisible(false);
    document.body.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
    setTimeout(() => {
      dialog.current?.close(); // also returns focus to the button that opened it
      setMounted(false);
    }, 180);
  }, []);

  // Shareable link: codonlabs.si/#book. Older #message links open the calendar too.
  useEffect(() => {
    if (location.hash === '#book' || location.hash === '#message') open();
  }, [open]);

  // showModal() keeps the keyboard inside and makes the page behind inert
  useEffect(() => {
    if (!mounted) return;
    setCalendarReady(false);
    dialog.current?.showModal();
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [mounted]);

  return (
    <ModalContext.Provider value={open}>
      {children}
      {mounted && (
        <dialog
          ref={dialog}
          className={`modal${visible ? ' open' : ''}`}
          aria-labelledby="modal-title"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="modal-panel">
            <div className="modal-head">
              <h2 id="modal-title">Book a call</h2>
              <button type="button" className="modal-x" onClick={close} aria-label="Close">
                <svg viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <p className="pane-note">
              <span>Video call on Google Meet</span>
              <span>30 minutes, Monday to Friday</span>
              <span>Times are shown in your time zone</span>
              <a href={site.bookingUrl} target="_blank" rel="noreferrer">
                Open in a new tab
              </a>
            </p>
            <div className="cal">
              {!calendarReady && <p role="status">Loading the calendar…</p>}
              <iframe src={site.bookingUrl} title="Book a call with Codon Labs" onLoad={() => setCalendarReady(true)} />
            </div>
            <div className="book-done">
              <p>After you book, a confirmation email with your Google Meet link arrives straight away.</p>
              <button type="button" className="btn btn-blue" onClick={close}>
                Done
              </button>
            </div>
          </div>
        </dialog>
      )}
    </ModalContext.Provider>
  );
}
