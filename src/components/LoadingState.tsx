export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full loading-spinner mb-4"></div>
      <p className="text-muted">Fetching earthquake data...</p>
    </div>
  );
}
