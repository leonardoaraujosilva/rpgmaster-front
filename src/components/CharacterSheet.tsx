import React from 'react';

interface CharacterSheetProps {
  humanPlayerId: string | null;
  characters: any[];
  dict: any;
}

const CharacterSheet: React.FC<CharacterSheetProps> = ({ characters, humanPlayerId, dict }) => {
  const hero = characters.find(c => c.id === humanPlayerId) || characters[0];

  if (!hero) {
    return (
      <div className="glass-panel" style={{ height: '100%', padding: '20px' }}>
        <h3 style={{ color: 'var(--gold)', marginBottom: '15px' }}>{dict.observer}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{dict.noHeroes}</p>
      </div>
    );
  }

  const profile = hero.profile || { name: 'Unknown', markdownSheet: '' };
  const role = hero.role || 'HERO';

  return (
    <div className="glass-panel" style={{ height: '100%', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div>
        <h2 style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>{profile.name}</h2>
        <div style={{ color: 'var(--primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '4px' }}>
          {dict[role.toLowerCase()] || role}
        </div>
      </div>

      <div className="divider"></div>

      <div style={{ flex: 1, overflowY: 'auto', whiteSpace: 'pre-wrap', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
        {profile.markdownSheet || "Nenhuma ficha disponível."}
      </div>

    </div>
  );
};

export default CharacterSheet;
