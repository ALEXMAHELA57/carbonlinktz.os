import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div className="brand-mark" style={{ borderColor: '#7ED957' }}>
                <Leaf size={24} color="#7ED957" />
              </div>
              <div className="brand-text" style={{ color: '#fff' }}>
                CARBON LINK<span style={{ color: '#7ED957' }}>TANZANIA</span>
              </div>
            </div>
            <p style={{ fontSize: 13.5, maxWidth: 280, color: 'rgba(255,255,255,0.55)' }}>
              Building sustainable resource management, climate resilience and improved livelihoods across Tanzania.
            </p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#projects">Projects &amp; Research</a></li>
              <li><a href="#news">News</a></li>
            </ul>
          </div>
          <div>
            <h5>Organization</h5>
            <ul>
              <li><a href="#involve">Our Team</a></li>
              <li><a href="#involve">Get Involved</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>P.O. Box 2286, Iringa</li>
              <li>info@clt.or.tz</li>
              <li>+255 733 344 405</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Carbon Link Tanzania. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
