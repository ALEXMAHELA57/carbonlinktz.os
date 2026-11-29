import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import ProgramsSection from '../sections/ProgramsSection';
import ProjectsSection from '../sections/ProjectsSection';
import NewsSection from '../sections/NewsSection';
import InvolveSection from '../sections/InvolveSection';
import ContactSection from '../sections/ContactSection';
import StatBar from '../components/StatBar';
import CampaignBanner from '../components/CampaignBanner';
import { ActivityGrid } from '../components/ActivityCard';
import { fetchActivities } from '../lib/activities';
import { fetchTeam } from '../lib/team';

export default function Home() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [team, setTeam] = useState([]);
  const [teamLoading, setTeamLoading] = useState(true);
  const [teamError, setTeamError] = useState('');

  useEffect(() => {
    fetchActivities()
      .then(setActivities)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));

    fetchTeam()
      .then(setTeam)
      .catch((e) => setTeamError(e.message))
      .finally(() => setTeamLoading(false));
  }, []);

  const featured = activities.filter((a) => a.featured).slice(0, 5);

  return (
    <main>
      <section id="home">
        <HeroSection />
        <CampaignBanner />

        <div className="pad section-soft">
          <div className="wrap">
            <div className="section-top">
              <div>
                <div className="eyebrow">Our Recent Activities</div>
                <h2>Making an Impact on the Ground</h2>
              </div>
              <a
                className="view-all"
                onClick={() => document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View All Activities <ArrowRight size={14} />
              </a>
            </div>
            {error ? (
              <div className="empty-state"><h4>Couldn't load activities</h4><p>{error}</p></div>
            ) : loading ? (
              <p>Loading activities…</p>
            ) : (
              <ActivityGrid
                activities={featured}
                columns="grid-5"
                emptyHint="Mark an activity as featured from the admin dashboard to show it here."
              />
            )}
          </div>
        </div>

        <StatBar />
      </section>

      <AboutSection />
      <ProgramsSection />
      <ProjectsSection />
      <NewsSection activities={activities} loading={loading} error={error} />
      <InvolveSection team={team} loading={teamLoading} error={teamError} />
      <ContactSection />
    </main>
  );
}
