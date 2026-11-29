import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import { fetchCampaign, isActive } from '../lib/campaigns';
import { loadImage, ensureFonts, renderBadge, photoGeometry, clamp } from '../lib/badge';

const slug = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function CampaignPage() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(undefined); // undefined = loading, null = not available
  const [tpl, setTpl] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [error, setError] = useState('');
  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    fetchCampaign(id)
      .then(async (c) => {
        if (!c || !isActive(c)) { setCampaign(null); return; }
        setCampaign(c);
        try { setTpl(await loadImage(c.template_url)); }
        catch { setError('Could not load the template image.'); }
      })
      .catch(() => setCampaign(null));
  }, [id]);

  useEffect(() => {
    if (!campaign || !tpl || !canvasRef.current) return;
    let cancel = false;
    ensureFonts().then(() => {
      if (!cancel) renderBadge(canvasRef.current, { template: tpl, photo, cfg: campaign, name, org, zoom, pan, placeholder: true });
    });
    return () => { cancel = true; };
  }, [campaign, tpl, photo, name, org, zoom, pan]);

  function onFile(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    loadImage(url, false)
      .then((img) => { setPhoto(img); setZoom(1); setPan({ x: 0, y: 0 }); setError(''); URL.revokeObjectURL(url); })
      .catch(() => setError('Could not read that image. Try a JPG or PNG.'));
  }

  function onDown(e) {
    if (!photo) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY };
  }
  function onMove(e) {
    if (!dragRef.current || !photo) return;
    const c = canvasRef.current;
    const r = c.getBoundingClientRect();
    const f = c.width / r.width;
    const dx = (e.clientX - dragRef.current.x) * f;
    const dy = (e.clientY - dragRef.current.y) * f;
    dragRef.current = { x: e.clientX, y: e.clientY };
    const g = photoGeometry(campaign, c.width, c.height, photo, zoom);
    setPan((p) => ({
      x: g.maxX ? clamp(p.x + dx / g.maxX, -1, 1) : 0,
      y: g.maxY ? clamp(p.y + dy / g.maxY, -1, 1) : 0,
    }));
  }
  function onUp() { dragRef.current = null; }

  async function download() {
    if (!photo) { setError('Please choose your photo first.'); return; }
    if (campaign.show_name && !name.trim()) { setError('Please enter your name.'); return; }
    setError('');
    try {
      await ensureFonts();
      const c = canvasRef.current;
      renderBadge(c, { template: tpl, photo, cfg: campaign, name, org, zoom, pan, placeholder: false });
      c.toBlob((blob) => {
        if (!blob) { setError('Could not create the image.'); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${slug(campaign.title)}-${slug(name) || 'badge'}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, 'image/png');
    } catch {
      setError('Could not export the image. Please try again.');
    }
  }

  const topBar = (
    <div style={{ background: '#fff', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
        <div className="brand-text">CARBON LINK<span>TANZANIA</span></div>
        <Link to="/" className="view-all">← Back to website</Link>
      </div>
    </div>
  );

  if (campaign === undefined) {
    return <>{topBar}<div className="wrap pad"><p>Loading…</p></div></>;
  }
  if (campaign === null) {
    return (
      <>
        {topBar}
        <div className="wrap pad">
          <div className="empty-state">
            <h4>This campaign isn't available</h4>
            <p>It may not have started yet, or it has ended. <Link to="/" style={{ color: 'var(--brand)', fontWeight: 700 }}>Go to the homepage</Link></p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {topBar}
      <div className="pad" style={{ background: 'var(--bg-soft)' }}>
        <div className="wrap two-col" style={{ alignItems: 'start' }}>
          <div>
            <canvas
              ref={canvasRef}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              style={{
                width: '100%', height: 'auto', display: 'block', borderRadius: 10,
                border: '1px solid var(--line)', background: '#fff',
                touchAction: photo ? 'none' : 'auto', cursor: photo ? 'grab' : 'default',
              }}
            />
          </div>
          <div>
            <div className="eyebrow">Create your badge</div>
            <h2 style={{ fontSize: 28, margin: '10px 0 12px' }}>{campaign.title}</h2>
            {campaign.description && <p style={{ marginBottom: 22 }}>{campaign.description}</p>}

            {error && <div className="form-error">{error}</div>}

            {campaign.show_name && (
              <div className="form-field">
                <label>Your name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jane Doe" />
              </div>
            )}
            {campaign.show_org && (
              <div className="form-field">
                <label>Organization / institution</label>
                <input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. University of Dar es Salaam" />
              </div>
            )}
            <div className="form-field">
              <label>Your photo</label>
              <input type="file" accept="image/*" onChange={onFile} />
              <p style={{ fontSize: 12, marginTop: 6 }}>Your photo stays on your device — it is not uploaded anywhere.</p>
            </div>
            {photo && (
              <div className="form-field">
                <label>Zoom</label>
                <input type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} style={{ padding: 0 }} />
                <p style={{ fontSize: 12, marginTop: 6 }}>Drag the photo in the preview to move it.</p>
              </div>
            )}
            <button className="btn btn-primary" onClick={download} style={{ textTransform: 'none', marginTop: 8 }}>
              <Download size={16} /> Download my badge
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
