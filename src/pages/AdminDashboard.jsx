import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { useToast } from '../components/Toast';
import ActivitiesPanel from './admin/ActivitiesPanel';
import TeamPanel from './admin/TeamPanel';
import PostsPanel from './admin/PostsPanel';
import SettingsPanel from './admin/SettingsPanel';
import CampaignsPanel from './admin/CampaignsPanel';

const TABS = [
  { id: 'activities', label: 'Activities' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'campaigns', label: 'Badge Campaigns' },
  { id: 'news', label: 'News' },
  { id: 'events', label: 'Events' },
  { id: 'publications', label: 'Publications & Reports' },
  { id: 'team', label: 'Team' },
  { id: 'settings', label: 'Settings' },
];

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const { showToast, ToastEl } = useToast();
  const [tab, setTab] = useState('activities');

  return (
    <main>
      <div className="admin-shell">
        <div className="wrap">
          <div className="admin-note">
            Signed in as <strong>{user?.email}</strong>. Changes here write straight to Supabase and are
            visible on the public site immediately. <button className="icon-btn" onClick={signOut} style={{ marginLeft: 8 }}>Sign out</button>
          </div>

          <div className="section-top" style={{ marginBottom: 8 }}>
            <div>
              <div className="eyebrow">Content Management</div>
              <h2 style={{ fontSize: 27 }}>Admin Dashboard</h2>
            </div>
            <Link to="/" className="view-all">← Back to website</Link>
          </div>

          <div className="subtabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`subtab-btn ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'activities' && <ActivitiesPanel showToast={showToast} />}
          {tab === 'announcements' && <PostsPanel type="announcement" showToast={showToast} />}
          {tab === 'campaigns' && <CampaignsPanel showToast={showToast} />}
          {tab === 'news' && <PostsPanel type="news" showToast={showToast} />}
          {tab === 'events' && <PostsPanel type="event" showToast={showToast} />}
          {tab === 'publications' && <PostsPanel type="publication" showToast={showToast} />}
          {tab === 'team' && <TeamPanel showToast={showToast} />}
          {tab === 'settings' && <SettingsPanel showToast={showToast} />}
        </div>
      </div>
      {ToastEl}
    </main>
  );
}
