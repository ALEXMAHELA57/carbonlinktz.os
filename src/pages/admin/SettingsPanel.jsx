import { useEffect, useState } from 'react';
import { getSetting, setSetting, uploadSiteImage } from '../../lib/settings';

export default function SettingsPanel({ showToast }) {
  const [heroUrl, setHeroUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getSetting('hero_image_url')
      .then(setHeroUrl)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadSiteImage(file);
      setHeroUrl(url);
      showToast('Image uploaded — click Save to publish it.');
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function save() {
    setSaving(true);
    try {
      await setSetting('hero_image_url', heroUrl);
      showToast('Hero image updated on the live site.');
    } catch (err) {
      showToast(`Save failed: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function clearImage() {
    setHeroUrl('');
    setSaving(true);
    try {
      await setSetting('hero_image_url', '');
      showToast('Hero image cleared — back to the plain gradient.');
    } catch (err) {
      showToast(`Save failed: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-grid">
      <div className="admin-panel">
        <h3>Homepage Hero Background</h3>
        {error && <div className="form-error">{error}</div>}
        {loading ? (
          <p>Loading…</p>
        ) : (
          <>
            <div className="form-field">
              <label>Upload a photo</label>
              <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} />
              {uploading && <p style={{ fontSize: 12, marginTop: 6 }}>Uploading…</p>}
            </div>
            <div className="form-field">
              <label>Or paste an image URL</label>
              <input value={heroUrl} onChange={(e) => setHeroUrl(e.target.value)} placeholder="https://..." />
            </div>
            {heroUrl && (
              <div
                style={{
                  width: '100%', aspectRatio: '16/7', borderRadius: 8, marginBottom: 16,
                  backgroundImage: `url('${heroUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center',
                  border: '1px solid var(--line)',
                }}
              />
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" onClick={save} disabled={saving} style={{ flex: 1, justifyContent: 'center', textTransform: 'none' }}>
                {saving ? 'Saving…' : 'Save'}
              </button>
              {heroUrl && (
                <button className="icon-btn danger" onClick={clearImage} disabled={saving} type="button">
                  Clear
                </button>
              )}
            </div>
          </>
        )}
      </div>
      <div className="admin-panel">
        <h3>How this works</h3>
        <p style={{ fontSize: 13.5 }}>
          Upload or link an image here and click Save. The homepage hero section reads this
          value from Supabase every time it loads, so the live site updates immediately —
          no redeploy needed. Clearing it falls back to the plain green gradient.
        </p>
      </div>
    </div>
  );
}
