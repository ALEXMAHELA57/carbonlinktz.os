import { useEffect, useState } from 'react';
import { formatPostRange } from '../../components/PostList';
import { fetchPosts, createPost, updatePost, deletePost, uploadPostImage } from '../../lib/posts';

const TYPE_CONFIG = {
  announcement: {
    heading: 'Announcement',
    dateLabel: 'Show from',
    endLabel: 'Hide after (leave empty to keep showing until you delete it)',
    linkLabel: 'Button link (optional)',
    showLocation: false,
    showEndDate: true,
    showStatus: true,
    emptyTitle: 'No announcements yet',
    emptyHint: 'Add a poster or notice. It pops up on the homepage between the two dates you choose.',
  },
  news: {
    heading: 'News Article',
    dateLabel: 'Publish date',
    linkLabel: 'Read more link (optional)',
    showLocation: false,
    showEndDate: false,
    emptyTitle: 'No news articles posted yet',
    emptyHint: 'Add your first press release or announcement using the form.',
  },
  event: {
    heading: 'Event',
    dateLabel: 'Start date',
    endLabel: 'End date (optional — leave empty for a one-day event)',
    linkLabel: 'More info link (optional)',
    showLocation: true,
    showEndDate: true,
    emptyTitle: 'No upcoming events scheduled',
    emptyHint: 'Add a workshop, training or community event using the form.',
  },
  publication: {
    heading: 'Publication / Report',
    dateLabel: 'Publish date',
    linkLabel: 'Document / download link',
    showLocation: false,
    showEndDate: false,
    emptyTitle: 'No publications posted yet',
    emptyHint: 'Add a report, paper or case study — link to the PDF or hosted document.',
  },
};

const EMPTY_FORM = {
  title: '',
  description: '',
  date: '',
  end_date: '',
  location: '',
  link_url: '',
  image_url: '',
};

const todayLocal = () => new Date().toLocaleDateString('en-CA');

function statusOf(p) {
  const today = todayLocal();
  if (p.date > today) return { label: 'Scheduled', color: '#8A6D2E' };
  if (p.end_date && p.end_date < today) return { label: 'Expired', color: '#8a8f8b' };
  return { label: 'Live', color: '#2F8132' };
}

export default function PostsPanel({ type, showToast }) {
  const cfg = TYPE_CONFIG[type];

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { resetForm(); load(); }, [type]);

  async function load() {
    setLoading(true);
    try {
      setPosts(await fetchPosts(type));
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

  function startEdit(p) {
    setEditId(p.id);
    setForm({
      title: p.title,
      description: p.description || '',
      date: p.date || '',
      end_date: p.end_date || '',
      location: p.location || '',
      link_url: p.link_url || '',
      image_url: p.image_url || '',
    });
    window.scrollTo(0, 0);
  }

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPostImage(file);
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
      showToast('Give this a title first.');
      return;
    }
    const start = form.date || todayLocal();
    if (cfg.showEndDate && form.end_date && form.end_date < start) {
      showToast('End date cannot be before the start date.');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        type,
        date: start,
        // empty string is not a valid date for the database — send null instead
        end_date: cfg.showEndDate && form.end_date ? form.end_date : null,
      };
      if (editId) {
        await updatePost(editId, payload);
        showToast(`${cfg.heading} updated.`);
      } else {
        await createPost(payload);
        showToast(`${cfg.heading} published.`);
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
    if (!confirm('Delete this? This cannot be undone.')) return;
    try {
      await deletePost(id);
      showToast('Deleted.');
      await load();
    } catch (err) {
      showToast(`Delete failed: ${err.message}`);
    }
  }

  return (
    <div className="admin-grid">
      <div className="admin-panel">
        <h3>{editId ? `Edit ${cfg.heading}` : `Add ${cfg.heading}`}</h3>
        <form onSubmit={submit}>
          <div className="form-field">
            <label>Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" />
          </div>
          <div className="form-field">
            <label>Description</label>
            <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Details" />
          </div>
          <div className="form-field">
            <label>{cfg.dateLabel}</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          {cfg.showEndDate && (
            <div className="form-field">
              <label>{cfg.endLabel}</label>
              <input
                type="date"
                value={form.end_date}
                min={form.date || undefined}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              />
            </div>
          )}
          {cfg.showLocation && (
            <div className="form-field">
              <label>Location</label>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Iringa Regional Office" />
            </div>
          )}
          <div className="form-field">
            <label>{cfg.linkLabel}</label>
            <input value={form.link_url} onChange={(e) => setForm({ ...form, link_url: e.target.value })} placeholder="https://..." />
          </div>
          <div className="form-field">
            <label>Image {type === 'announcement' ? '(poster shown in the pop-up)' : '(optional)'}</label>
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
          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <button className="btn btn-primary" type="submit" disabled={saving} style={{ flex: 1, justifyContent: 'center', textTransform: 'none' }}>
              {saving ? 'Saving…' : editId ? 'Save Changes' : 'Publish'}
            </button>
            {editId && <button type="button" className="icon-btn" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        {error && <div className="form-error">{error}</div>}
        <div className="admin-table">
          <div className="at-row head">
            <span>Img</span><span>Title</span><span>Date</span><span>{cfg.showLocation ? 'Location' : 'Link'}</span><span>{cfg.showStatus ? 'Status' : ''}</span><span>Actions</span>
          </div>
          {loading ? (
            <div className="empty-state"><h4>Loading…</h4></div>
          ) : !posts.length ? (
            <div className="empty-state"><h4>{cfg.emptyTitle}</h4><p>{cfg.emptyHint}</p></div>
          ) : (
            posts.map((p) => {
              const st = cfg.showStatus ? statusOf(p) : null;
              return (
                <div className="at-row" key={p.id}>
                  <div className="at-thumb" style={p.image_url ? { backgroundImage: `url('${p.image_url}')` } : {}} />
                  <div className="at-title">{p.title}</div>
                  <div>{formatPostRange(p.date, p.end_date)}</div>
                  <div>{cfg.showLocation ? (p.location || '—') : (p.link_url ? 'Linked' : '—')}</div>
                  <div>{st && <span className="pill" style={{ background: st.color }}>{st.label}</span>}</div>
                  <div className="at-actions">
                    <button className="icon-btn" onClick={() => startEdit(p)}>Edit</button>
                    <button className="icon-btn danger" onClick={() => handleDelete(p.id)}>Delete</button>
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
