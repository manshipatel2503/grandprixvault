import { type ReactNode } from 'react';

export type TToastKind = 'warning' | 'success' | 'error';

export type ToastProps = {
  kind: TToastKind;
  summary: string;
  onDismiss?(): void;
  details?: ReactNode | string;
  timeoutInMillis?: number;
  dismissible?: boolean;
};
