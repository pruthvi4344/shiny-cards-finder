import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="h-14 w-14 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
      <AlertCircle className="h-7 w-7 text-destructive" />
    </div>
    <h3 className="font-display text-lg font-semibold text-foreground mb-1">Something went wrong</h3>
    <p className="text-sm text-muted-foreground max-w-md mb-4">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Try Again
      </button>
    )}
  </div>
);

export default ErrorMessage;
