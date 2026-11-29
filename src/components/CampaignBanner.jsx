import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchActiveCampaigns } from '../lib/campaigns';

export default function CampaignBanner() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetchActiveCampaigns().then(setList).catch(() => {});
  }, []);

  if (!list.length) return null;

  return (
    <div style={{ background: 'var(--dark)' }}>
      <div className="wrap" style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {list.map((c) => (
          <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <img
              src={c.template_url}
              alt=""
              style={{ width: 84, height: 104, objectFit: 'cover', borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)' }}
            />
            <div style={{ flex: 1, minWidth: 220 }}>
              <div className="eyebrow" style={{ color: '#7ED957' }}>Join the campaign</div>
              <h3 style={{ color: '#fff', fontSize: 20, marginTop: 6 }}>{c.title}</h3>
              {c.description && (
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, marginTop: 6 }}>{c.description}</p>
              )}
            </div>
            <Link to={`/campaign/${c.id}`} className="btn btn-primary" style={{ textTransform: 'none' }}>
              Create your badge
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
