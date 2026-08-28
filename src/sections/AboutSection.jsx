import { VALUES, OBJECTIVES } from '../lib/siteData';

export default function AboutSection() {
  return (
    <section id="about">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">About Us</div>
          <h2>A pioneering Tanzanian organization at the intersection of resources, resilience and livelihoods.</h2>
        </div>
      </div>

      <div className="pad">
        <div className="wrap">
          <div className="eyebrow">Who We Are</div>
          <h2 style={{ fontSize: 26, marginTop: 10, marginBottom: 20 }}>A closer look at Carbon Link Tanzania</h2>
          <div style={{ maxWidth: 820 }}>
            <p style={{ fontSize: 15 }}>
              Carbon Link Tanzania (CLT) is a non-profit organization dedicated to addressing Tanzania's environmental and
              livelihood challenges. Through training, research and impactful projects, CLT promotes sustainable resource
              management, strengthens occupational health and safety, advances public health, and raises awareness of carbon
              trading as a route to foreign currency for local communities.
            </p>
            <p style={{ fontSize: 15, marginTop: 14 }}>
              As Tanzania works to reduce poverty and build resilience to climate change, gaps remain in research on ecosystem
              integrity, sustainable waste management, and the use of digital tools to optimize natural resource use and public
              health. CLT was established to close those gaps — advancing resource assessment, sustainable management practice,
              and livelihood improvement through collaboration.
            </p>
          </div>
        </div>
      </div>

      <div className="pad-tight section-soft">
        <div className="wrap">
          <div className="eyebrow">Mission, Vision &amp; Goal</div>
          <h2 style={{ fontSize: 26, marginTop: 10, marginBottom: 22 }}>What drives our work</h2>
          <div className="pillar-grid" style={{ marginTop: 0 }}>
            <div className="pillar">
              <div className="eyebrow">Mission</div>
              <p style={{ marginTop: 10 }}>To become a center of excellence promoting knowledge, skills and attitude for resource management across development initiatives, in service of sustainable, livelihood-focused development.</p>
            </div>
            <div className="pillar">
              <div className="eyebrow">Vision</div>
              <p style={{ marginTop: 10 }}>Managing resources and human health to enhance sustainable resource utilization, improve livelihoods, and build climate-adaptive capacity.</p>
            </div>
            <div className="pillar">
              <div className="eyebrow">Goal</div>
              <p style={{ marginTop: 10 }}>Efficient management of available resources toward human development — achieving environmental sustainability, livelihood improvement and resilience to climate change.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="pad" style={{ background: 'var(--dark)', color: '#fff' }}>
        <div className="wrap">
          <div className="section-top" style={{ marginBottom: 24 }}>
            <div>
              <div className="eyebrow" style={{ color: '#7ED957' }}>What Guides Us</div>
              <h2 style={{ color: '#fff' }}>Our Values</h2>
            </div>
          </div>
          <div className="value-strip">
            {VALUES.map((v) => (
              <div className="value-row" key={v.num}>
                <span className="value-num">{v.num}</span>
                <div>
                  <h4>{v.title}</h4> — <span className="def">{v.def}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pad">
        <div className="wrap two-col">
          <div>
            <div className="eyebrow">Where We Work</div>
            <h2 style={{ fontSize: 22, margin: '10px 0 12px' }}>Nationwide coverage</h2>
            <p>CLT operates across mainland Tanzania, with active programming concentrated in the Southern Highlands — including Iringa, Mbeya, Morogoro and Ruvuma regions.</p>
          </div>
          <div className="pillar">
            <div className="eyebrow">Objectives</div>
            <ul className="obj-list">
              {OBJECTIVES.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
