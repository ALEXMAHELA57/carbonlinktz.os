import { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import { getSetting } from '../lib/settings';

const FOCUS_ITEMS = [
  { icon: 'Leaf', color: '#1F5C3D', label: 'Environment Conservation' },
  { icon: 'Globe', color: '#163C2A', label: 'Climate Change & Carbon Markets' },
  { icon: 'Sprout', color: '#4B8B3B', label: 'Climate-Smart Agriculture' },
  { icon: 'Droplet', color: '#1E86C7', label: 'WASH & Public Health' },
  { icon: 'HardHat', color: '#1F5C3D', label: 'Occupational Health & Safety' },
  { icon: 'Users', color: '#2F8132', label: 'Inclusive & Gender Development' },
  { icon: 'Recycle', color: '#2F8132', label: 'Sustainable Waste Management' },
  { icon: 'BookOpen', color: '#163C2A', label: 'Research & Capacity Building' },
];

export default function HeroSection() {
  const [heroUrl, setHeroUrl] = useState('');

  useEffect(() => {
    getSetting('hero_image_url').then(setHeroUrl).catch(() => {});
  }, []);

  return (
    <>
      <div className="hero">
        <div
          className="hero-bg"
          style={heroUrl ? { backgroundImage: `url('${heroUrl}')` } : { background: 'linear-gradient(135deg,#153B29,#0e2419)' }}
        />
        <div className="hero-scrim" />
        <div className="wrap hero-inner">
          <h1>Building a Sustainable Future for People and the <span className="accent">Environment</span></h1>
          <p>Carbon Link Tanzania works with communities, institutions and partners to promote sustainable resource management, climate resilience, environmental health and improved livelihoods.</p>
        </div>
      </div>

      <div className="focus-strip">
        <div className="wrap">
          <div className="focus-grid">
            {FOCUS_ITEMS.map((item) => {
              const Icon = Icons[item.icon] || Icons.Circle;
              return (
                <div
                  className="focus-item"
                  key={item.label}
                  onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <div className="focus-icon"><Icon size={20} color={item.color} /></div>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
