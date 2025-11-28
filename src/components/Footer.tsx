interface FooterProps {
  lastUpdated: Date | null;
}

export function Footer({ lastUpdated }: FooterProps) {
  return (
    <div className="mt-8 text-center text-sm text-muted">
      <p>
        Data source:{' '}
        <a
          href="https://earthquake.usgs.gov/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: 'var(--accent-blue)' }}
        >
          USGS Earthquake Hazards Program
        </a>
      </p>
      {lastUpdated && (
        <p className="mt-1">Last updated: {lastUpdated.toLocaleString()}</p>
      )}
    </div>
  );
}
