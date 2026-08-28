import * as Icons from 'lucide-react';
import { STATS } from '../lib/siteData';

export default function StatBar() {
  return (
    <div className="stat-bar">
      <div className="wrap">
        <div className="stat-grid">
          {STATS.map((s) => {
            const Icon = Icons[s.icon] || Icons.Circle;
            return (
              <div className="stat-item" key={s.label}>
                <div className="stat-icon"><Icon size={20} /></div>
                <div>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
