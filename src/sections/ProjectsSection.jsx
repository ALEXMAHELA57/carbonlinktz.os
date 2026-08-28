import { useEffect, useState } from 'react';
import PostList from '../components/PostList';
import { fetchPosts } from '../lib/posts';

const PROJECTS = [
  { num: '01', title: 'Community Tree Nursery Establishment', desc: 'Setting up village-level nurseries to supply seedlings for restoration and agroforestry.' },
  { num: '02', title: 'Rural WASH Infrastructure Rollout', desc: 'Water points, latrines and hygiene stations installed with local school and health committees.' },
  { num: '03', title: 'Climate-Smart Farmer Field Schools', desc: 'Hands-on training sites where smallholders trial resilient crop and soil practices.' },
  { num: '04', title: 'Workplace Safety Audits Programme', desc: 'Site-by-site risk assessments and corrective action plans with partner employers.' },
];

const RESEARCH = [
  { num: '01', title: 'Forestry, Land Use & Carbon', desc: "Carbon stock assessment, land-use change and voluntary carbon market feasibility work across CLT's operating regions." },
  { num: '02', title: 'Water, Sanitation & Public Health', desc: 'WASH access surveys, disease-prevention education and community health research.' },
  { num: '03', title: 'Climate-Smart Agriculture Trials', desc: 'Applied trials on climate-resilient farming practice for food and nutrition security.' },
  { num: '04', title: 'Occupational Health & Safety Studies', desc: 'Workplace risk assessment and safety-monitoring research across partner sites.' },
];

const TABS = ['Projects', 'Research', 'Publications & Reports'];

export default function ProjectsSection() {
  const [tab, setTab] = useState('Projects');

  const [publications, setPublications] = useState([]);
  const [pubLoading, setPubLoading] = useState(true);
  const [pubError, setPubError] = useState('');

  useEffect(() => {
    fetchPosts('publication')
      .then(setPublications)
      .catch((e) => setPubError(e.message))
      .finally(() => setPubLoading(false));
  }, []);

  return (
    <section id="projects">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Projects &amp; Research</div>
          <h2>Where our field work becomes evidence.</h2>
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

          {tab === 'Projects' && (
            <div className="grid-2">
              {PROJECTS.map((p) => (
                <div className="research-card" key={p.num}>
                  <div className="num">{p.num}</div>
                  <div><h4>{p.title}</h4><p>{p.desc}</p></div>
                </div>
              ))}
            </div>
          )}

          {tab === 'Research' && (
            <div className="grid-2">
              {RESEARCH.map((r) => (
                <div className="research-card" key={r.num}>
                  <div className="num">{r.num}</div>
                  <div><h4>{r.title}</h4><p>{r.desc}</p></div>
                </div>
              ))}
            </div>
          )}

          {tab === 'Publications & Reports' && (
            <PostList
              posts={publications}
              loading={pubLoading}
              error={pubError}
              emptyTitle="No publications posted yet"
              emptyHint={<>Technical reports, papers and case studies will be listed here as they're finalized. <a href="#contact" style={{ color: 'var(--brand)', fontWeight: 700 }}>Contact us</a> for anything not yet published.</>}
            />
          )}
        </div>
      </div>
    </section>
  );
}
