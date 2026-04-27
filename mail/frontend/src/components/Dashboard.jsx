import { useState, useEffect } from 'react';
import { fetchAndExtractTasks, getMyTasks } from '../api/taskApi';
import TaskCard from './TaskCard';
import FilterBar from './FilterBar';

export default function Dashboard({ user }) {
  const [tasks, setTasks]     = useState([]);
  const [filter, setFilter]   = useState('all');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError]     = useState(null);
  const [newCount, setNewCount] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMyTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (e) {
      setError('Could not load tasks. Is the backend running?');
    }
    setLoading(false);
  };

  const fetchFromGmail = async () => {
    setFetching(true);
    setError(null);
    setNewCount(null);
    try {
      const newTasks = await fetchAndExtractTasks();
      setNewCount(Array.isArray(newTasks) ? newTasks.length : 0);
      await loadTasks();
    } catch (e) {
      setError('Failed to fetch from Gmail: ' + e.message);
    }
    setFetching(false);
  };

  useEffect(() => { loadTasks(); }, []);

  const counts = {
    all:    tasks.filter(t => !t.isDone).length,
    high:   tasks.filter(t => t.priority === 'HIGH'   && !t.isDone).length,
    medium: tasks.filter(t => t.priority === 'MEDIUM' && !t.isDone).length,
    low:    tasks.filter(t => t.priority === 'LOW'    && !t.isDone).length,
    done:   tasks.filter(t => t.isDone).length,
  };

  const filtered = (() => {
    if (filter === 'done')   return tasks.filter(t => t.isDone);
    if (filter === 'all')    return tasks.filter(t => !t.isDone);
    return tasks.filter(t => t.priority?.toLowerCase() === filter && !t.isDone);
  })();

  return (
    <div style={{ animation: 'fadeIn 0.4s ease' }}>

      {/* Stats Strip */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 12, marginBottom: 24,
      }}>
        {[
          { label: 'TOTAL',  val: tasks.length,   color: 'var(--accent)' },
          { label: 'HIGH',   val: counts.high,     color: 'var(--high)' },
          { label: 'MEDIUM', val: counts.medium,   color: 'var(--medium)' },
          { label: 'DONE',   val: counts.done,     color: 'var(--low)' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '14px 16px',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 26, fontWeight: 700, color: s.color }}>
              {s.val}
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          onClick={fetchFromGmail}
          disabled={fetching}
          style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            color: '#fff', border: 'none', padding: '11px 22px',
            borderRadius: 10, fontFamily: 'var(--font-sans)', fontWeight: 600,
            fontSize: 14, cursor: fetching ? 'not-allowed' : 'pointer',
            opacity: fetching ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: 8,
          }}
        >
          {fetching ? (
            <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }}/> Fetching Gmail...</>
          ) : '📬 Fetch from Gmail'}
        </button>

        <button
          onClick={loadTasks}
          disabled={loading}
          style={{
            background: 'transparent', color: 'var(--muted)',
            border: '1px solid var(--border)', padding: '11px 18px',
            borderRadius: 10, fontFamily: 'var(--font-sans)', fontSize: 13,
            cursor: 'pointer', transition: 'all 0.2s',
          }}
        >
          ↻ Refresh
        </button>

        {newCount !== null && (
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent3)',
            background: 'rgba(110,247,196,0.1)', border: '1px solid rgba(110,247,196,0.25)',
            padding: '6px 14px', borderRadius: 20,
          }}>
            ✓ {newCount} new task{newCount !== 1 ? 's' : ''} extracted
          </span>
        )}
      </div>

      {/* Status */}
      {error && (
        <div style={{
          background: 'rgba(255,95,126,0.1)', border: '1px solid rgba(255,95,126,0.3)',
          color: 'var(--high)', padding: '10px 16px', borderRadius: 10,
          fontSize: 13, marginBottom: 20, fontFamily: 'var(--font-mono)',
        }}>
          ⚠️ {error}
        </div>
      )}

      {loading && !tasks.length && (
        <div style={{
          background: 'rgba(124,106,247,0.1)', border: '1px solid rgba(124,106,247,0.3)',
          color: 'var(--accent)', padding: '10px 16px', borderRadius: 10,
          fontSize: 13, marginBottom: 20, fontFamily: 'var(--font-mono)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ width: 14, height: 14, border: '2px solid rgba(124,106,247,0.3)', borderTopColor: 'var(--accent)', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }}/>
          Loading tasks...
        </div>
      )}

      {/* Filter */}
      <FilterBar current={filter} onChange={setFilter} counts={counts} />

      {/* Task List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.length === 0 && !loading ? (
          <div style={{
            textAlign: 'center', padding: '50px 20px',
            color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 13,
          }}>
            <div style={{ fontSize: 40, marginBottom: 14 }}>
              {filter === 'done' ? '🎉' : '📭'}
            </div>
            {filter === 'done'
              ? 'No completed tasks yet'
              : tasks.length === 0
                ? 'No tasks yet — click "Fetch from Gmail" to start!'
                : 'No tasks in this filter'}
          </div>
        ) : (
          filtered.map((t, i) => (
            <div key={t.id} style={{ animationDelay: `${i * 40}ms` }}>
              <TaskCard task={t} onRefresh={loadTasks} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
