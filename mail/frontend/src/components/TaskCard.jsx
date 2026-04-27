import React from 'react';
import { markTaskDone, deleteTask } from '../api/taskApi';

const BADGE = {
  HIGH:   { bg: 'rgba(255,95,126,0.15)',  color: 'var(--high)',   border: 'rgba(255,95,126,0.25)' },
  MEDIUM: { bg: 'rgba(255,179,71,0.12)',  color: 'var(--medium)', border: 'rgba(255,179,71,0.25)' },
  LOW:    { bg: 'rgba(77,255,160,0.10)',  color: 'var(--low)',    border: 'rgba(77,255,160,0.20)' },
};

const BAR_COLOR = { HIGH: 'var(--high)', MEDIUM: 'var(--medium)', LOW: 'var(--low)' };

export default function TaskCard({ task, onRefresh }) {
  const badge = BADGE[task.priority] || BADGE.MEDIUM;

  const handleDone = async () => {
    try { await markTaskDone(task.id); onRefresh(); }
    catch (e) { console.error(e); }
  };

  const handleDelete = async () => {
    try { await deleteTask(task.id); onRefresh(); }
    catch (e) { console.error(e); }
  };

  return (
    <div style={{
      background: 'var(--card)', borderRadius: 14,
      padding: '16px 20px', border: '1px solid var(--border)',
      opacity: task.isDone ? 0.5 : 1,
      transition: 'all 0.2s',
      position: 'relative', overflow: 'hidden',
      animation: 'fadeIn 0.35s ease both',
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(124,106,247,0.35)'}
    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      {/* Priority left bar */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 3, background: BAR_COLOR[task.priority] || 'var(--muted)',
        borderRadius: '14px 0 0 14px',
      }}/>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
        <span style={{
          background: badge.bg, color: badge.color,
          border: `1px solid ${badge.border}`,
          fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-mono)',
          padding: '3px 9px', borderRadius: 20, letterSpacing: 1,
          whiteSpace: 'nowrap',
        }}>
          {task.priority}
        </span>

        <div style={{ display: 'flex', gap: 6 }}>
          {!task.isDone && (
            <button onClick={handleDone} title="Mark as done" style={btnStyle('#4dffa0', 'rgba(77,255,160,0.08)')}>✓</button>
          )}
          <button onClick={handleDelete} title="Delete" style={btnStyle('#ff5f7e', 'rgba(255,95,126,0.08)')}>✕</button>
        </div>
      </div>

      <div style={{
        fontWeight: 600, fontSize: 14, lineHeight: 1.5,
        color: 'var(--text)', marginBottom: 10,
        textDecoration: task.isDone ? 'line-through' : 'none',
      }}>
        {task.title}
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <MetaItem icon="📧" text={task.sender || 'Unknown'} />
        <MetaItem icon="🗓" text={task.deadline || 'No deadline'} />
      </div>
    </div>
  );
}

const MetaItem = ({ icon, text }) => (
  <span style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
    {icon} {text}
  </span>
);

const btnStyle = (color, bg) => ({
  width: 28, height: 28, borderRadius: 7, cursor: 'pointer',
  border: `1px solid ${color}33`, background: bg,
  color: color, fontSize: 13, display: 'flex',
  alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.15s', fontFamily: 'inherit',
});
