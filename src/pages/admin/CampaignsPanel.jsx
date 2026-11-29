import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPostRange } from '../../components/PostList';
import {
  fetchAllCampaigns, createCampaign, updateCampaign, deleteCampaign,
  uploadCampaignImage, todayLocal,
} from '../../lib/campaigns';
import { loadImage, ensureFonts, renderBadge, clamp } from '../../lib/badge';

const EMPTY = {
  title: '', description: '', template_url: '',
  photo_x: 10, photo_y: 40, photo_w: 40, photo_h: 40, photo_layer: 'front',
  show_name: true, name_x: 10, name_y: 85, name_size: 3.5,
  show_org: false, org_x: 10, org_y: 90, org_size: 2.5,
  text_color: '#ffffff', start_date: '', end_date: '',
};

const r1 = (v) => Math.round(v * 10) / 10;

function statusOf(c) {
  const t = todayLocal();
  if (c.start_date > t) return { label: 'Scheduled', color: '#8A6D2E' };
  if (c.end_date && c.end_date < t) return { label: 'Expired', color: '#8a8f8b' };
  return { label: 'Live', color: '#2F8132' };
}

function NumField({ label, value, onChange, step = 0.5 }) {
  return (
    <div style={{ flex: 1, minWidth: 70 }}>
      <label style={{ fontSize: 11.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>{label}</label>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%', padding: '8px 10px', border: '1px solid var(--line)', borderRadius: 6, fontSize: 13 }}
      />
    </div>
  );
}

export default function CampaignsPanel({ showToast }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [tpl, setTpl] = useState(null);
  const [mode, setMode] = useState('photo');
  const canvasRef = useRef(null);
  const drag = useRef(null);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try { setList(await fetchAllCampaigns()); setError(''); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    let cancel = false;
    if (!form.template_url) { setTpl(null); return; }
    loadImage(form.template_url).then((img) => { if (!cancel) setTpl(img); }).catch(() => { if (!cancel) setTpl(null); });
    return () => { cancel = true; };
  }, [form.template_url]);

  useEffect(() => {
    if (!tpl || !canvasRef.current) return;
    let cancel = false;
    ensureFonts().then(() => {
      if (!cancel) renderBadge(canvasRef.current, {
        template: tpl, photo: null, placeholder: true, cfg: form,
        name: 'Your Name', org: 'Your organization', zoom: 1, pan: { x: 0, y: 0 },
      });
    });
    return () => { cancel = true; };
  }, [tpl, form]);

  function pos(e) {
    const r = canvasRef.current.getBoundingClientRect();
    return {
      x: clamp(((e.clientX - r.left) / r.width) * 100, 0, 100),
      y: clamp(((e.clientY - r.top) / r.height) * 100, 0, 100),
    };
  }
  function onDown(e) {
    if (!tpl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pos(e);
    drag.current = { start: p };
    if (mode === 'name') set({ name_x: r1(p.x), name_y: r1(p.y) });
    if (mode === 'org') set({ org_x: r1(p.x), org_y: r1(p.y) });
  }
  function onMove(e) {
    if (!drag.current) return;
    const p = pos(e);
    const s = drag.current.start;
    if (mode === 'photo') {
      set({ photo_x: r1(Math.min(s.x, p.x)), photo_y: r1(Math.min(s.y, p.y)), photo_w: r1(Math.abs(p.x - s.x)), photo_h: r1(Math.abs(p.y - s.y)) });
    } else if (mode === 'name') set({ name_x: r1(p.x), name_y: r1(p.y) });
    else set({ org_x: r1(p.x), org_y: r1(p.y) });
  }
  function onUp() { drag.current = null; }

  function resetForm() { setForm(EMPTY); setEditId(null); }

  function startEdit(c) {
    setEditId(c.id);
    setForm({ ...EMPTY, ...c, description: c.description || '', end_date: c.end_date || '' });
    window.scrollTo(0, 0);
  }

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadCampaignImage(file);
      set({ template_url: url });
      showToast('Template uploaded.');
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally { setUploading(false); }
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) { showToast('Give the campaign a title first.'); return; }
    if (!form.template_url) { showToast('Upload a template image first.'); return; }
    const start = form.start_date || todayLocal();
    if (form.end_date && form.end_date < start) { showToast('End date cannot be before the start date.'); return; }
    setSaving(true);
    try {
      const { id, created_at, ...rest } = form;
      const payload = { ...rest, start_date: start, end_date: form.end_date || null, description: form.description || null };
      if (editId) { await updateCampaign(editId, payload); showToast('Campaign updated.'); }
      else { await createCampaign(payload); showToast('Campaign published.'); }
      resetForm();
      await load();
    } catch (err) {
      showToast(`Save failed: ${err.message}`);
    } finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this campaign? Its public link will stop working.')) return;
    try { await deleteCampaign(id); showToast('Deleted.'); await load(); }
    catch (err) { showToast(`Delete failed: ${err.message}`); }
  }

  async function copyLink(id) {
    const url = `${window.location.origin}/campaign/${id}`;
    try { await navigator.clipboard.writeText(url); showToast('Link copied.'); }
    catch { showToast(url); }
  }

  const modeBtn = (id, label) => (
    <button
      type="button"
      className={`icon-btn ${mode === id ? 'feat active' : ''}`}
      onClick={() => setMode(id)}
    >
      {label}
    </button>
  );

  return (
    <div className="admin-grid">
      <div className="admin-panel">
        <h3>{editId ? 'Edit Campaign' : 'New Badge Campaign'}</h3>
        <form onSubmit={submit}>
          <div className="form-field">
            <label>Title</label>
            <input value={form.title} onChange={(e) => set({ title: e.target.value })} placeholder="e.g. I will be attending — Ride for the River" />
          </div>
          <div className="form-field">
            <label>Short description (optional)</label>
            <textarea rows={2} value={form.description} onChange={(e) => set({ description: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Template image (poster with an empty area for the photo)</label>
            <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} />
            {uploading && <p style={{ fontSize: 12, marginTop: 6 }}>Uploading…</p>}
          </div>
          <div className="form-field">
            <label>Show from</label>
            <input type="date" value={form.start_date} onChange={(e) => set({ start_date: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Hide after (leave empty to keep it open until you delete it)</label>
            <input type="date" min={form.start_date || undefined} value={form.end_date} onChange={(e) => set({ end_date: e.target.value })} />
          </div>

          <h4 style={{ fontSize: 14, margin: '18px 0 8px' }}>Photo area</h4>
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <NumField label="X %" value={form.photo_x} onChange={(v) => set({ photo_x: v })} />
            <NumField label="Y %" value={form.photo_y} onChange={(v) => set({ photo_y: v })} />
            <NumField label="Width %" value={form.photo_w} onChange={(v) => set({ photo_w: v })} />
            <NumField label="Height %" value={form.photo_h} onChange={(v) => set({ photo_h: v })} />
          </div>
          <div className="form-field">
            <label>Photo goes</label>
            <select value={form.photo_layer} onChange={(e) => set({ photo_layer: e.target.value })}>
              <option value="front">On top of the template (template has a plain placeholder area)</option>
              <option value="behind">Behind the template (template is a PNG with a transparent window)</option>
            </select>
          </div>

          <h4 style={{ fontSize: 14, margin: '18px 0 8px' }}>Name text</h4>
          <div className="form-field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" id="show_name" style={{ width: 'auto' }} checked={form.show_name} onChange={(e) => set({ show_name: e.target.checked })} />
            <label htmlFor="show_name" style={{ margin: 0 }}>Ask visitors for their name</label>
          </div>
          {form.show_name && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <NumField label="X %" value={form.name_x} onChange={(v) => set({ name_x: v })} />
              <NumField label="Y %" value={form.name_y} onChange={(v) => set({ name_y: v })} />
              <NumField label="Size %" value={form.name_size} step={0.1} onChange={(v) => set({ name_size: v })} />
            </div>
          )}

          <h4 style={{ fontSize: 14, margin: '18px 0 8px' }}>Second line (organization / title)</h4>
          <div className="form-field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" id="show_org" style={{ width: 'auto' }} checked={form.show_org} onChange={(e) => set({ show_org: e.target.checked })} />
            <label htmlFor="show_org" style={{ margin: 0 }}>Also ask for organization</label>
          </div>
          {form.show_org && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <NumField label="X %" value={form.org_x} onChange={(v) => set({ org_x: v })} />
              <NumField label="Y %" value={form.org_y} onChange={(v) => set({ org_y: v })} />
              <NumField label="Size %" value={form.org_size} step={0.1} onChange={(v) => set({ org_size: v })} />
            </div>
          )}

          <div className="form-field">
            <label>Text color</label>
            <input type="color" value={form.text_color} onChange={(e) => set({ text_color: e.target.value })} style={{ height: 40, padding: 2 }} />
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <button className="btn btn-primary" type="submit" disabled={saving} style={{ flex: 1, justifyContent: 'center', textTransform: 'none' }}>
              {saving ? 'Saving…' : editId ? 'Save Changes' : 'Publish campaign'}
            </button>
            {editId && <button type="button" className="icon-btn" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        {tpl && (
          <div className="admin-panel" style={{ marginBottom: 24 }}>
            <h3>Preview &amp; positioning</h3>
            <p style={{ fontSize: 13, marginBottom: 10 }}>
              Pick what to place, then drag on the preview: draw a rectangle for the photo area, or click/drag to move the text.
            </p>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              {modeBtn('photo', 'Draw photo area')}
              {form.show_name && modeBtn('name', 'Place name')}
              {form.show_org && modeBtn('org', 'Place organization')}
            </div>
            <canvas
              ref={canvasRef}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              style={{ width: '100%', maxWidth: 520, height: 'auto', display: 'block', border: '1px solid var(--line)', borderRadius: 8, cursor: 'crosshair', touchAction: 'none' }}
            />
          </div>
        )}

        {error && <div className="form-error">{error}</div>}
        <div className="admin-table">
          <div className="at-row head">
            <span>Img</span><span>Title</span><span>Dates</span><span>Status</span><span>Link</span><span>Actions</span>
          </div>
          {loading ? (
            <div className="empty-state"><h4>Loading…</h4></div>
          ) : !list.length ? (
            <div className="empty-state"><h4>No campaigns yet</h4><p>Upload a template and publish your first badge campaign.</p></div>
          ) : (
            list.map((c) => {
              const st = statusOf(c);
              return (
                <div className="at-row" key={c.id}>
                  <div className="at-thumb" style={{ backgroundImage: `url('${c.template_url}')` }} />
                  <div className="at-title">{c.title}</div>
                  <div>{formatPostRange(c.start_date, c.end_date)}</div>
                  <div><span className="pill" style={{ background: st.color }}>{st.label}</span></div>
                  <div><button className="icon-btn" onClick={() => copyLink(c.id)}>Copy link</button></div>
                  <div className="at-actions">
                    <button className="icon-btn" onClick={() => startEdit(c)}>Edit</button>
                    <button className="icon-btn danger" onClick={() => handleDelete(c.id)}>Delete</button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
