import React from 'react';

interface WorldStateProps {
  characters: any[];
  dict: any;
}

const WorldState: React.FC<WorldStateProps> = ({ characters, dict }) => {
  const partyMembers = characters.filter(c => c.role === 'HERO' || c.role === 'NPC');

  return (
    <div className="glass-panel" style={{ height: '100%', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div>
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-main)' }}>{dict.worldState}</h3>
      </div>

      <div className="divider"></div>

      <div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>{dict.currentLocation}</div>
        <div style={{ fontSize: '1.05rem', color: 'var(--primary)' }}>The Whispering Crypts</div>
      </div>

      <div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>{dict.activeQuest}</div>
        <div style={{ fontSize: '1rem', color: 'var(--text-main)' }}>The Lost Arcanum</div>
      </div>

      <div style={{ 
        width: '100%', 
        height: '180px', 
        borderRadius: '8px', 
        border: '1px solid var(--border-glow)',
        background: 'linear-gradient(to bottom, rgba(192, 132, 252, 0.1), rgba(0,0,0,0.5))',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '30%', left: '20%', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--gold)', boxShadow: '0 0 10px var(--gold)' }}></div>
        <div style={{ position: 'absolute', top: '60%', left: '50%', width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }}></div>
        <div style={{ position: 'absolute', bottom: '20%', right: '30%', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 15px var(--primary)' }}></div>
        
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <path d="M 60 55 Q 120 40 160 110 T 220 145" fill="none" stroke="rgba(192, 132, 252, 0.4)" strokeWidth="2" />
        </svg>

        <span style={{ position: 'absolute', bottom: '10px', right: '15px', fontSize: '0.75rem', color: 'var(--primary)' }}>Arcane Glyph</span>
        <span style={{ position: 'absolute', top: '15px', left: '15px', fontSize: '0.75rem', color: 'var(--gold)' }}>Crypt Entrance</span>
      </div>

      <div style={{ flex: 1 }}>
        <h4 style={{ marginBottom: '10px', color: 'var(--text-muted)', letterSpacing: '1px' }}>{dict.loreSnippets}</h4>
        <div className="glass-panel-solid" style={{ padding: '12px', fontSize: '0.85rem', color: 'var(--text-dim)', fontStyle: 'italic', lineHeight: 1.6 }}>
          "The arcane glyph throbs with ancient power, a remnant of a forgotten epoch buried within the crypts."
        </div>
      </div>

      <div className="divider"></div>

      <div>
        <h4 style={{ marginBottom: '10px', color: 'var(--text-muted)', letterSpacing: '1px' }}>{dict.partyMembers}</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {partyMembers.length === 0 ? (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{dict.alone}</div>
          ) : (
            partyMembers.map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary-dim)', border: '1px solid var(--primary)' }}></div>
                <div style={{ fontSize: '0.9rem' }}>
                  {m.profile?.identity?.name || 'Unknown'} <span style={{ color: 'var(--text-muted)' }}>[{dict[m.role?.toLowerCase()] || m.role}]</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default WorldState;
