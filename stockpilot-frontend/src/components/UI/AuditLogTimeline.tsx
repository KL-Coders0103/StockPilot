import React from 'react';
import EmptyState from './EmptyState';

export interface TimelineEntry {
  id: string;
  timestamp: string;
  actor?: string;
  action: string;
  details?: string;
}

export interface AuditLogTimelineProps {
  entries: TimelineEntry[];
  className?: string;
}

export const AuditLogTimeline: React.FC<AuditLogTimelineProps> = ({
  entries,
  className = '',
}) => {
  if (entries.length === 0) {
    return (
      <EmptyState
        title="No audit activity"
        description="Events will appear here as changes are recorded."
      />
    );
  }

  return (
    <ol className={`sp-timeline ${className}`}>
      {entries.map((entry) => (
        <li key={entry.id} className="sp-timeline__item">
          <span className="sp-timeline__dot" aria-hidden="true" />
          <div className="sp-timeline__time">
            {new Date(entry.timestamp).toLocaleString()}
            {entry.actor ? ` · ${entry.actor}` : ''}
          </div>
          <div className="sp-timeline__title">{entry.action}</div>
          {entry.details && <div className="sp-timeline__detail">{entry.details}</div>}
        </li>
      ))}
    </ol>
  );
};

export default AuditLogTimeline;

