import { Calendar, MapPin, ExternalLink } from 'lucide-react';

export function formatPostDate(d) {
  if (!d) return '';
  const dt = new Date(`${d}T00:00:00`);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// "5 Dec 2026" for a single day, "5 – 7 Dec 2026" within one month,
// "28 Nov – 2 Dec 2026" within one year, full dates across years.
export function formatPostRange(start, end) {
  if (!start) return '';
  if (!end || end === start) return formatPostDate(start);
  const a = new Date(`${start}T00:00:00`);
  const b = new Date(`${end}T00:00:00`);
  if (isNaN(a) || isNaN(b)) return `${formatPostDate(start)} – ${formatPostDate(end)}`;
  const month = (d) => d.toLocaleDateString('en-GB', { month: 'short' });
  if (a.getFullYear() === b.getFullYear()) {
    if (a.getMonth() === b.getMonth()) {
      return `${a.getDate()} – ${b.getDate()} ${month(a)} ${a.getFullYear()}`;
    }
    return `${a.getDate()} ${month(a)} – ${b.getDate()} ${month(b)} ${a.getFullYear()}`;
  }
  return `${formatPostDate(start)} – ${formatPostDate(end)}`;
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
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: 24,
        alignItems: 'start',
      }}
    >
      {posts.map((p) => (
        <article
          key={p.id}
          style={{
            background: '#fff',
            border: '1px solid var(--line)',
            borderRadius: 10,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {p.image_url && (
            <a href={p.image_url} target="_blank" rel="noreferrer" style={{ display: 'block', background: 'var(--bg-soft)' }}>
              <img
                src={p.image_url}
                alt={p.title}
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </a>
          )}
          <div style={{ padding: '18px 20px 22px' }}>
            <div className="meta" style={{ marginBottom: 10 }}>
              {p.date && <span><Calendar size={12} />{formatPostRange(p.date, p.end_date)}</span>}
              {p.location && <span><MapPin size={12} />{p.location}</span>}
            </div>
            <h4 style={{ fontSize: 18, marginBottom: 10, color: 'var(--ink)' }}>{p.title}</h4>
            {p.description && (
              <p style={{ fontSize: 14, whiteSpace: 'pre-line' }}>{p.description}</p>
            )}
            {p.link_url && (
              <a
                href={p.link_url}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: 13, fontWeight: 700, color: 'var(--brand)' }}
              >
                View <ExternalLink size={13} />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
