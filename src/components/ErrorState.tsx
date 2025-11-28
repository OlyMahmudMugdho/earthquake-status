import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      className="rounded-xl p-6 text-center"
      style={{
        backgroundColor: 'var(--accent-red-light)',
        border: '1px solid var(--accent-red)'
      }}
    >
      <AlertCircle
        size={48}
        className="mx-auto mb-4"
        style={{ color: 'var(--accent-red)' }}
      />
      <p className="font-medium mb-4" style={{ color: 'var(--accent-red)' }}>
        {message}
      </p>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
