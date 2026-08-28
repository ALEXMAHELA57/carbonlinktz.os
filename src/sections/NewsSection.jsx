import { useEffect, useState } from 'react';
import { ActivityGrid } from '../components/ActivityCard';
import PostList from '../components/PostList';
import { fetchPosts } from '../lib/posts';

const TABS = ['News', 'Events', 'Activities & Field Stories'];

export default function NewsSection({ activities, loading, error }) {
  const [tab, setTab] = useState('Activities & Field Stories');

  const [news, setNews] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState('');

  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState('');

  useEffect(() => {
    fetchPosts('news').then(setNews).catch((e) => setNewsError(e.message)).finally(() => setNewsLoading(false));
    fetchPosts('event').then(setEvents).catch((e) => setEventsError(e.message)).finally(() => setEventsLoading(false));
  }, []);

  return (
    <section id="news">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">News &amp; Updates</div>
          <h2>Field activity, as it happens.</h2>
        </div>
      </div>
      <div className="pad">
        <div className="wrap">
          <div className="subtabs">
            {TABS.map((t) => (
              <button key={t} className={`subtab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>

          {tab === 'News' && (
            <PostList
              posts={news}
              loading={newsLoading}
              error={newsError}
              emptyTitle="No news articles posted yet"
              emptyHint="Press releases, announcements and organizational updates will appear here."
            />
          )}

          {tab === 'Events' && (
            <PostList
              posts={events}
              loading={eventsLoading}
              error={eventsError}
              emptyTitle="No upcoming events scheduled"
              emptyHint="Workshops, trainings and community events will be listed here as they're planned."
            />
          )}

          {tab === 'Activities & Field Stories' && (
            error ? (
              <div className="empty-state"><h4>Couldn't load activities</h4><p>{error}</p></div>
            ) : loading ? (
              <p>Loading activities…</p>
            ) : (
              <ActivityGrid activities={activities} columns="grid-4" />
            )
          )}
        </div>
      </div>
    </section>
  );
}
