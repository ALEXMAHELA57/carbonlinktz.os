import { Calendar, MapPin } from 'lucide-react';
import { CATEGORIES } from '../lib/siteData';

export function formatDate(d) {
  if (!d) return '—';
  const dt = new Date(`${d}T00:00:00`);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ActivityCard({ activity }) {
  const cat = CATEGORIES[activity.category] || CATEGORIES.environment;
  const imgStyle = activity.image_url
    ? { backgroundImage: `url('${activity.image_url}')` }
    : { background: 'linear-gradient(135deg,#eef3ea,#dfe8da)' };

  return (
    <div className="card">
      <div className="card-img" style={imgStyle}>
        <span className={`tag ${cat.color}`}>{cat.label}</span>
      </div>
      <div className="card-body">
        <h4>{activity.title}</h4>
        <div className="meta">
          <span><Calendar size={12} />{formatDate(activity.date)}</span>
          <span><MapPin size={12} />{activity.region}</span>
        </div>
      </div>
    </div>
  );
}

export function ActivityGrid({ activities, columns = 'grid-4', emptyHint }) {
  if (!activities?.length) {
    return (
      <div className="empty-state" style={{ gridColumn: '1/-1' }}>
        <h4>No activity published yet</h4>
        <p>{emptyHint || 'Publish one from the admin dashboard and it will appear here automatically.'}</p>
      </div>
    );
  }
  return (
    <div className={columns}>
      {activities.map((a) => <ActivityCard key={a.id} activity={a} />)}
    </div>
  );
}
