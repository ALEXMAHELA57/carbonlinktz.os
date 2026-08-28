import { useEffect, useState } from 'react';
import { formatDate } from '../../components/ActivityCard';
import { CATEGORIES, REGIONS } from '../../lib/siteData';
import {
  fetchActivities,
  createActivity,
  updateActivity,
  deleteActivity,
  setFeatured,
  uploadActivityImage,
} from '../../lib/activities';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'environment',
  region: REGIONS[0],
  date: '',
  image_url: '',
  featured: false,
};

export default function ActivitiesPanel({ showToast }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      setActivities(await fetchActivities());
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditId(null);
  }

  function startEdit(a) {
    setEditId(a.id);
    setForm({
      title: a.title,
      description: a.description || '',
      category: a.category,
      region: a.region,
      date: a.date,
      image_url: a.image_url || '',
      featured: a.featured,
    });
    window.scrollTo(0, 0);
  }

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadActivityImage(file);
      setForm((f) => ({ ...f, image_url: url }));
      showToast('Image uploaded.');
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Give the activity a title first.');
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, date: form.date || new Date().toISOString().slice(0, 10) };
      if (editId) {
        await updateActivity(editId, payload);
        showToast('Activity updated.');
      } else {
        await createActivity(payload);
        showToast('Activity published.');
      }
      resetForm();
      await load();
    } catch (err) {
      showToast(`Save failed: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this activity? This cannot be undone.')) return;
    try {
      await deleteActivity(id);
      showToast('Activity deleted.');
      await load();
    } catch (err) {
      showToast(`Delete failed: ${err.message}`);
    }
  }

  async function handleToggleFeatured(a) {
    try {
      await setFeatured(a.id, !a.featured);
      await load();
    } catch (err) {
      showToast(`Update failed: ${err.message}`);
    }
  }

  return (
    <div className="admin-grid">
      <div className="admin-panel">
        <h3>{editId ? 'Edit Activity' : 'Publish New Activity'}</h3>
        <form onSubmit={submit}>
          <div className="form-field">
            <label>Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Tree Planting in Iringa" />
          </div>
          <div className="form-field">
            <label>Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What happened, who was involved, what changed" />
          </div>
          <div className="form-field">
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <option key={key} value={key}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Region</label>
            <select value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}>
              {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="form-field">
            <label>Date</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Photo</label>
            <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} />
            {uploading && <p style={{ fontSize: 12, marginTop: 6 }}>Uploading…</p>}
            {form.image_url && (
              <div className="at-thumb" style={{ backgroundImage: `url('${form.image_url}')`, marginTop: 8, width: 60, height: 60 }} />
            )}
            <input
              style={{ marginTop: 8 }}
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              placeholder="or paste an image URL"
            />
          </div>
          <div className="form-field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="checkbox"
              id="featured"
              style={{ width: 'auto' }}
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            <label htmlFor="featured" style={{ margin: 0 }}>Feature on homepage</label>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <button className="btn btn-primary" type="submit" disabled={saving} style={{ flex: 1, justifyContent: 'center', textTransform: 'none' }}>
              {saving ? 'Saving…' : editId ? 'Save Changes' : 'Publish'}
            </button>
            {editId && (
              <button type="button" className="icon-btn" onClick={resetForm}>Cancel</button>
            )}
          </div>
        </form>
      </div>

      <div>
        {error && <div className="form-error">{error}</div>}
        <div className="admin-table">
          <div className="at-row head">
            <span>Img</span><span>Title</span><span>Category</span><span>Region</span><span>Featured</span><span>Actions</span>
          </div>
          {loading ? (
            <div className="empty-state"><h4>Loading…</h4></div>
          ) : !activities.length ? (
            <div className="empty-state"><h4>Nothing published</h4><p>Use the form to add your first field activity.</p></div>
          ) : (
            activities.map((a) => {
              const cat = CATEGORIES[a.category] || CATEGORIES.environment;
              return (
                <div className="at-row" key={a.id}>
                  <div className="at-thumb" style={a.image_url ? { backgroundImage: `url('${a.image_url}')` } : {}} />
                  <div className="at-title">{a.title}<small>{formatDate(a.date)}</small></div>
                  <div><span className={`pill ${cat.color}`}>{cat.label}</span></div>
                  <div>{a.region}</div>
                  <div>
                    <button className={`icon-btn feat ${a.featured ? 'active' : ''}`} onClick={() => handleToggleFeatured(a)}>
                      {a.featured ? '★ Featured' : '☆ Feature'}
                    </button>
                  </div>
                  <div className="at-actions">
                    <button className="icon-btn" onClick={() => startEdit(a)}>Edit</button>
                    <button className="icon-btn danger" onClick={() => handleDelete(a.id)}>Delete</button>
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
