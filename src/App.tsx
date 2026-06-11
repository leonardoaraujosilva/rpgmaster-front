import { useState } from 'react';
import SetupWizard from './components/SetupWizard';
import PlayMode from './components/PlayMode';

function App() {
  const [campaignId, setCampaignId] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>('Português');
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <header style={{ padding: '15px 30px', borderBottom: '1px solid var(--glass-border)', background: 'var(--bg-panel)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--gold))', boxShadow: '0 0 15px rgba(192, 132, 252, 0.4)' }}></div>
          <h1 style={{ fontSize: '1.6rem', letterSpacing: '2px', textTransform: 'uppercase', textShadow: '0 0 10px rgba(192, 132, 252, 0.3)' }}>
            Chronicles of <span style={{ color: 'var(--primary)' }}>Aethelgard</span>
          </h1>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: campaignId ? 'var(--success)' : 'var(--danger)', boxShadow: campaignId ? '0 0 8px var(--success)' : '0 0 8px var(--danger)' }}></span>
            {campaignId ? 'REALITY ENGINE ONLINE' : 'ENGINE OFFLINE'}
          </span>
        </div>
      </header>
      
      <main style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {!isPlaying ? (
          <SetupWizard 
            campaignId={campaignId} 
            onCampaignCreated={(id, lang) => { setCampaignId(id); setLanguage(lang); }} 
            onFinishSetup={() => setIsPlaying(true)} 
          />
        ) : (
          <PlayMode campaignId={campaignId!} language={language} />
        )}
      </main>
    </div>
  );
}

export default App;
