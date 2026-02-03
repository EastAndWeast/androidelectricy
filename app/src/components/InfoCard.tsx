import React from 'react';

interface InfoCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  colSpan?: 1 | 2;
  subtext?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, value, icon, colSpan = 1, subtext }) => {
  return (
    <div 
      className={`card-glass`} 
      style={{ gridColumn: `span ${colSpan}` }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span className="text-sm">{title}</span>
        {icon && <span className="text-accent">{icon}</span>}
      </div>
      <div className="text-xl" style={{ wordBreak: 'break-all' }}>
        {value}
      </div>
      {subtext && <div className="text-sm" style={{ marginTop: '4px', opacity: 0.7 }}>{subtext}</div>}
    </div>
  );
};
