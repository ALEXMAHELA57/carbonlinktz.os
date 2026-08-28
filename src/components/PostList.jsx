import { Calendar, MapPin, ExternalLink } from 'lucide-react';

export function formatPostDate(d) {
  if (!d) return '';
  const dt = new Date(`${d}T00:00:00`);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function PostList({ posts, loading, error, emptyTitle, emptyHint }) {
  if (error) {
    return <div className="empty-state"><h4>Couldn't load this</h4><p>{error}</p></div>;
  }
  if (loading) return <p>Loading…</p>;
  if (!posts?.length) {
    return <div className="empty-state"><h4>{emptyTitle}</h4><p>{emptyHint}</p></div>;
  }

  return (
    <div className="grid-2">
      {posts.map((p) => (
        <div className="research-card" key={p.id}>
          {p.image_url && (
            <div
              style={{
                width: 72, height: 72, borderRadius: 8, flexShrink: 0,
                backgroundImage: `url('${p.image_url}')`, backgroundSize: 'cover', backgroundPosition: 'center',
              }}
            />
          )}
          <div>
            <div className="meta" style={{ marginBottom: 8 }}>
              {p.date && <span><Calendar size={12} />{formatPostDate(p.date)}</span>}
              {p.location && <span><MapPin size={12} />{p.location}</span>}
            </div>
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            {p.link_url && (
              <a
                href={p.link_url}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--brand)' }}
              >
                View <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}