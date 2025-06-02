import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import type { ToastProps } from '@/types/toast';
import { Toast } from '@/components/atoms';

type InternalToast = ToastProps & {
  id: number;
  timeoutInMillis?: number;
  dismissible?: boolean;
};
type CreateToastProps = Pick<ToastProps, 'kind' | 'summary' | 'details'> & {
  timeoutInMillis?: number;
  dismissible?: boolean;
};

type CreateToastFn = (props: CreateToastProps) => () => void;

let definedToastFn: CreateToastFn;

/**  Toaster component manages a stack of toast notifications, supporting auto-dismiss after a timeout
/ and manual dismissal via a close button. The exported createToast function allows adding toasts
/ from anywhere once the Toaster is mounted. */

export const createToast: CreateToastFn = (toast): (() => void) => {
  if (!definedToastFn) {
    throw new Error('Toaster not mounted');
  }
  return definedToastFn(toast);
};

export const Toaster = () => {
  const [toasts, setToasts] = useState<InternalToast[]>([]);
  const idRef = useRef(0);

  // Keep track of timeouts so we can clear them if toast is dismissed early
  const timers = useRef<Record<number, NodeJS.Timeout>>({});

  const removeToast = useCallback((id: number) => {
    setToasts((current) => current.filter((t) => t.id !== id));
    if (timers.current[id]) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  }, []);

  const addToast = useCallback(
    (toast: CreateToastProps) => {
      const id = idRef.current++;
      setToasts((current) => [...current, { ...toast, id }]);

      if (!toast.dismissible) {
        const timeout = toast.timeoutInMillis ?? 5000;
        timers.current[id] = setTimeout(() => removeToast(id), timeout);
      }

      return () => removeToast(id);
    },
    [removeToast]
  );

  useEffect(() => {
    definedToastFn = addToast;
    return () => {
      definedToastFn = undefined!;
      Object.values(timers.current).forEach(clearTimeout);
      timers.current = {};
    };
  }, [addToast]);

  return (
    <div
      className={clsx(
        'fixed top-20 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none'
      )}
      // not urgent
      aria-live="polite"
      //read entire message
      aria-atomic="true"
    >
      {toasts.map(({ id, kind, summary, details, onDismiss, dismissible }) => (
        <Toast
          key={id}
          kind={kind}
          summary={summary}
          details={details}
          dismissible={dismissible}
          onDismiss={() => {
            removeToast(id);
            onDismiss?.();
          }}
        />
      ))}
    </div>
  );
};
