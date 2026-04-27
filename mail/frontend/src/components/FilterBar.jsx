import React from 'react';

const FILTERS = [
  { key: 'all',    label: 'All Active' },
  { key: 'high',   label: '🔴 High' },
  { key: 'medium', label: '🟡 Medium' },
  { key: 'low',    label: '🟢 Low' },
  { key: 'done',   label: '✓ Done' },
];

export default function FilterBar({ current, onChange, counts }) {
  return (
    <div style={{
      display: 'flex', gap: 8, flexWrap: 'wrap',
      marginBottom: 20,
    }}>
      {FILTERS.map(({ key, label }) => {
        const active = current === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            style={{
              border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
              background: active ? 'rgba(124,106,247,0.15)' : 'var(--card)',
              color: active ? 'var(--accent)' : 'var(--muted)',
              padding: '7px 16px', borderRadius: 20,
              fontSize: 12, fontFamily: 'var(--font-mono)',
              cursor: 'pointer', transition: 'all 0.2s',
              letterSpacing: '0.5px',
            }}
          >
            {label}
            {counts && counts[key] !== undefined && (
              <span style={{
                marginLeft: 6, background: active ? 'rgba(124,106,247,0.3)' : 'var(--border)',
                padding: '1px 6px', borderRadius: 10, fontSize: 10,
              }}>
                {counts[key]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
