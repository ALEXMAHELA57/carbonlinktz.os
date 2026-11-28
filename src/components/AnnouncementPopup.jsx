import { useEffect, useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { fetchActiveAnnouncements } from '../lib/announcements';

const key = (id) => `clt-ann-dismissed-${id}`;

function wasDismissed(id) {
  try { return sessionStorage.getItem(key(id)) === '1'; } catch { return false; }
}
function markDismissed(id) {
  try { sessionStorage.setItem(key(id), '1'); } catch { /* ignore */ }
}

export default function AnnouncementPopup() {
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    fetchActiveAnnouncements()
      .then((list) => setQueue(list.filter((a) => !wasDismissed(a.id))))
      .catch(() => {});
  }, []);

  const current = queue[0];

  function close() {
    if (!current) return;
    markDismissed(current.id);
    setQueue((q) => q.slice(1));
  }

  useEffect(() => {
    if (!current) return;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current]);

  if (!current) return null;

  return (
    <div
      onClick={close}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(10,26,17,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={current.title}
        style={{
          position: 'relative', background: '#fff', borderRadius: 12, overflow: 'hidden',
          width: '100%', maxWidth: 520, maxHeight: '92vh', overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
        }}
      >
        <button
          onClick={close}
          aria-label="Close"
          style={{
            position: 'absolute', top: 10, right: 10, width: 34, height: 34, borderRadius: '50%',
            border: 'none', background: 'rgba(0,0,0,0.6)', color: '#fff', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 2,
          }}
        >
          <X size={18} />
        </button>

        {current.image_url && (
          <img src={current.image_url} alt={current.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        )}

        <div style={{ padding: '20px 22px 24px' }}>
          <h3 style={{ fontSize: 20, color: 'var(--ink)', marginBottom: current.description ? 10 : 0 }}>{current.title}</h3>
          {current.description && (
            <p style={{ fontSize: 14, whiteSpace: 'pre-line' }}>{current.description}</p>
          )}
          {current.link_url && (
            <a
              href={current.link_url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ marginTop: 16, textTransform: 'none' }}
            >
              Learn more <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
