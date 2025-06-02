import type { FallbackProps } from 'react-error-boundary';
import { Button } from '../button/Button';
import { Typography } from '../typography/Typography';

// Fallback UI component to be shown when an error is caught by ErrorBoundary
export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-background"
      tabIndex={-1}
      ref={(ref) => ref?.focus()}
    >
      <div className="p-8 rounded-lg bg-card shadow-lg max-w-md w-full mx-4">
        <Typography variant="h2" className="text-destructive mb-4">
          Something went wrong
        </Typography>
        <div role="alert">
          <Typography variant="body" className="text-muted-foreground mb-6 overflow-auto">
            {error.message}
          </Typography>
        </div>
        <div className="flex gap-4">
          <Button variant="primary" onClick={resetErrorBoundary} className="flex-1">
            Try again
          </Button>
          <Button variant="secondary" onClick={() => window.location.reload()} className="flex-1">
            Refresh page
          </Button>
        </div>
      </div>
    </div>
  );
}
