import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, MapPin, Mail, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '../lib/siteData';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const observerRef = useRef(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  }

  return (
    <header>
      <div className="topbar">
        <div className="wrap">
          <div className="topbar-left">
            <span className="topbar-item hide-mobile"><MapPin size={14} />P.O.BOX 2286 Iringa, Tanzania</span>
            <span className="topbar-item hide-mobile"><Mail size={14} />info@clt.or.tz</span>
            <span className="topbar-item"><Phone size={14} />+255 733 344 405</span>
            <span className="topbar-item hide-mobile"><MessageCircle size={14} />0784 – 768149</span>
          </div>
        </div>
      </div>
      <div className="wrap headerbar">
        <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
          <div className="brand-mark"><Leaf size={24} color="var(--brand)" /></div>
          <div className="brand-text">CARBON LINK<span>TANZANIA</span></div>
        </a>
        <button className="hamburger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <nav>
          <ul className={open ? 'open' : ''}>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  className={active === l.id ? 'active' : ''}
                  onClick={() => scrollTo(l.id)}
                >
                  {l.label}
                  {(l.id === 'programs' || l.id === 'involve') && <ChevronDown size={10} />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="nav-cta" onClick={() => scrollTo('involve')}>Partner With Us</button>
      </div>
    </header>
  );
}
