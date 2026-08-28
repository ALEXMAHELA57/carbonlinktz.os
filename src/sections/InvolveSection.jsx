import { Handshake, Users, Heart, FlaskConical } from 'lucide-react';
import TeamCard from '../components/TeamCard';

const WAYS = [
  { icon: Handshake, title: 'Become a Partner', desc: 'Co-design and implement programs with our field and technical teams.', cta: 'Start a conversation' },
  { icon: Users, title: 'Volunteer', desc: 'Join field activities, training sessions or community events on the ground.', cta: 'Offer your time' },
  { icon: Heart, title: 'Support Our Work', desc: 'Fund tree planting, WASH infrastructure, or training for smallholder farmers.', cta: 'Support our work' },
  { icon: FlaskConical, title: 'Opportunities', desc: 'Internships, research collaborations and open roles with the CLT team.', cta: "See what's open" },
];

export default function InvolveSection({ team, loading, error }) {
  return (
    <section id="involve">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Get Involved</div>
          <h2>Nature and community respond to the same thing: people who show up.</h2>
        </div>
      </div>

      <div className="pad">
        <div className="wrap">
          <div className="eyebrow">Our Team</div>
          <h2 style={{ fontSize: 26, marginTop: 10, marginBottom: 26 }}>Practitioners in science, health and inclusive development</h2>
          {error ? (
            <div className="empty-state"><h4>Couldn't load the team</h4><p>{error}</p></div>
          ) : loading ? (
            <p>Loading team…</p>
          ) : !team?.length ? (
            <div className="empty-state"><h4>No team members added yet</h4><p>Add people from the Team tab in the admin dashboard.</p></div>
          ) : (
            <div className="team-grid">
              {team.map((t) => <TeamCard key={t.id} member={t} />)}
            </div>
          )}
        </div>
      </div>

      <div className="pad section-soft">
        <div className="wrap">
          <div className="eyebrow">Ways To Help</div>
          <h2 style={{ fontSize: 26, marginTop: 10, marginBottom: 26 }}>Become a Partner, Volunteer, Support or Explore Opportunities</h2>
          <div className="grid-4">
            {WAYS.map((w) => (
              <div className="involve-card" key={w.title}>
                <w.icon size={24} color="#7ED957" />
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
                <a href="mailto:info@clt.or.tz">{w.cta} →</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
