import React from 'react';

export interface TabItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  activeKey,
  onChange,
  className = '',
  children,
  ariaLabel = 'Tabs',
}) => {
  return (
    <div className={className}>
      <div className="sp-tabs__list" role="tablist" aria-label={ariaLabel}>
        {items.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`sp-tab-${item.key}`}
              aria-selected={isActive}
              aria-controls={`sp-panel-${item.key}`}
              tabIndex={isActive ? 0 : -1}
              disabled={item.disabled}
              onClick={() => onChange(item.key)}
              className={`sp-tabs__tab ${isActive ? 'sp-tabs__tab--active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge}
            </button>
          );
        })}
      </div>
      {children && (
        <div
          role="tabpanel"
          id={`sp-panel-${activeKey}`}
          aria-labelledby={`sp-tab-${activeKey}`}
          className="sp-tabs__panel"
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default Tabs;

