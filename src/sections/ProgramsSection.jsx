import * as Icons from 'lucide-react';
import { PROGRAMS } from '../lib/siteData';

export default function ProgramsSection() {
  return (
    <section id="programs">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Our Programs</div>
          <h2>Eight areas, one goal: resources managed well, for people and place.</h2>
        </div>
      </div>
      <div className="pad">
        <div className="wrap">
          <div className="prog-grid">
            {PROGRAMS.map((p) => {
              const Icon = Icons[p.icon] || Icons.Circle;
              return (
                <div className="prog-card" key={p.title}>
                  <div className="prog-icon"><Icon size={22} color={p.color} /></div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
