import { X } from 'lucide-react';
import clsx from 'clsx';
import { useId } from 'react';
import type { ToastProps } from '../../../types/toast';

/**
 * Toast notification component displaying a message with optional details.
 * Supports success, warning, and error variants with dismiss button.
 */
export const Toast = ({ kind, summary, details, onDismiss }: ToastProps) => {
  const summaryId = useId();

  return (
    <div
      role="alert"
      aria-labelledby={summaryId}
      className={clsx(
        'toast p-4 rounded-md shadow-md pointer-events-auto max-w-md w-full grid gap-2 border min-h-[80px]',
        {
          'bg-success/10 text-success border-success/20': kind === 'success',
          'bg-warning/10 text-warning border-warning/20': kind === 'warning',
          'bg-destructive/10 text-destructive border-destructive/20': kind === 'error',
        }
      )}
    >
      <div className="flex justify-between items-start min-h-[40px]">
        <div className="space-y-1">
          <div id={summaryId} className="font-semibold">
            {summary}
          </div>
          {details && <div className="text-muted-foreground">{details}</div>}
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ml-4 text-lg font-bold hover:text-muted-foreground transition-colors duration-200"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
