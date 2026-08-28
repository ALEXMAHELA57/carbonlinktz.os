import { useEffect, useState } from 'react';
import {
  fetchTeam,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  uploadTeamPhoto,
} from '../../lib/team';

const EMPTY_FORM = {
  name: '',
  role: '',
  bio: '',
  photo_url: '',
  sort_order: 0,
};

export default function TeamPanel({ showToast }) {
  const [team, setTeam] = useState([]);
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
      setTeam(await fetchTeam());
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

  function startEdit(m) {
    setEditId(m.id);
    setForm({
      name: m.name,
      role: m.role || '',
      bio: m.bio || '',
      photo_url: m.photo_url || '',
      sort_order: m.sort_order ?? 0,
    });
    window.scrollTo(0, 0);
  }

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadTeamPhoto(file);
      setForm((f) => ({ ...f, photo_url: url }));
      showToast('Photo uploaded.');
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      showToast('Give this person a name first.');
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, sort_order: Number(form.sort_order) || 0 };
      if (editId) {
        await updateTeamMember(editId, payload);
        showToast('Team member updated.');
      } else {
        await createTeamMember(payload);
        showToast('Team member added.');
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
    if (!confirm('Remove this person from the team section? This cannot be undone.')) return;
    try {
      await deleteTeamMember(id);
      showToast('Team member removed.');
      await load();
    } catch (err) {
      showToast(`Delete failed: ${err.message}`);
    }
  }

  return (
    <div className="admin-grid">
      <div className="admin-panel">
        <h3>{editId ? 'Edit Team Member' : 'Add Team Member'}</h3>
        <form onSubmit={submit}>
          <div className="form-field">
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Dr. Jane Doe" />
          </div>
          <div className="form-field">
            <label>Role / Title</label>
            <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Environmental Scientist" />
          </div>
          <div className="form-field">
            <label>Bio</label>
            <textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Short professional bio" />
          </div>
          <div className="form-field">
            <label>Photo</label>
            <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} />
            {uploading && <p style={{ fontSize: 12, marginTop: 6 }}>Uploading…</p>}
            {form.photo_url && (
              <div
                className="at-thumb"
                style={{ backgroundImage: `url('${form.photo_url}')`, marginTop: 8, width: 60, height: 60, borderRadius: '50%' }}
              />
            )}
            <input
              style={{ marginTop: 8 }}
              value={form.photo_url}
              onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
              placeholder="or paste a photo URL"
            />
            <p style={{ fontSize: 11.5, marginTop: 6, color: 'var(--gray)' }}>
              No photo? A colored initials avatar is shown automatically instead.
            </p>
          </div>
          <div className="form-field">
            <label>Display order</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
              placeholder="0"
            />
            <p style={{ fontSize: 11.5, marginTop: 6, color: 'var(--gray)' }}>Lower numbers show first.</p>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <button className="btn btn-primary" type="submit" disabled={saving} style={{ flex: 1, justifyContent: 'center', textTransform: 'none' }}>
              {saving ? 'Saving…' : editId ? 'Save Changes' : 'Add to Team'}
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
            <span>Img</span><span>Name</span><span>Role</span><span>Order</span><span></span><span>Actions</span>
          </div>
          {loading ? (
            <div className="empty-state"><h4>Loading…</h4></div>
          ) : !team.length ? (
            <div className="empty-state"><h4>No team members yet</h4><p>Use the form to add your first person.</p></div>
          ) : (
            team.map((m) => (
              <div className="at-row" key={m.id}>
                <div
                  className="at-thumb"
                  style={m.photo_url ? { backgroundImage: `url('${m.photo_url}')`, borderRadius: '50%' } : { borderRadius: '50%' }}
                />
                <div className="at-title">{m.name}</div>
                <div>{m.role || '—'}</div>
                <div>{m.sort_order}</div>
                <div></div>
                <div className="at-actions">
                  <button className="icon-btn" onClick={() => startEdit(m)}>Edit</button>
                  <button className="icon-btn danger" onClick={() => handleDelete(m.id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
