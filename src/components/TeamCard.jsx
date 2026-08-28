const PALETTE = ['#1F5C3D', '#8A6D2E', '#1E86C7', '#7A4C9C', '#2F8132', '#2E5E73'];

export function initialsOf(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

export function colorFor(seed = '') {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export default function TeamCard({ member }) {
  return (
    <div className="team-card">
      {member.photo_url ? (
        <div className="avatar" style={{ backgroundImage: `url('${member.photo_url}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      ) : (
        <div className="avatar" style={{ background: colorFor(member.name) }}>
          {initialsOf(member.name)}
        </div>
      )}
      <div className="team-info">
        <h4>{member.name}</h4>
        <span className="team-role">{member.role}</span>
        <p>{member.bio}</p>
      </div>
    </div>
  );
}
