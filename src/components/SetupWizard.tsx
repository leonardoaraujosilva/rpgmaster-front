import React, { useState, useEffect } from 'react';
import { createCampaign, addCharacter, getModels } from '../api/client';
import { getDict } from '../i18n';

interface SetupWizardProps {
  campaignId: string | null;
  onCampaignCreated: (id: string, language: string) => void;
  onFinishSetup: () => void;
}

const SetupWizard: React.FC<SetupWizardProps> = ({ campaignId, onCampaignCreated, onFinishSetup }) => {
  const [step, setStep] = useState<1 | 2>(campaignId ? 2 : 1);
  const [language, setLanguage] = useState<'Português' | 'Inglês' | 'Espanhol'>('Português');
  
  const [campName, setCampName] = useState('A Cidadela Perdida');
  const [model, setModel] = useState('llama3');
  const [masterSheet, setMasterSheet] = useState('Mestre implacável e sombrio. Adora adicionar consequências morais e físicas extremas para as falhas.');
  const [narratorSheet, setNarratorSheet] = useState('Narrativa literária em terceira pessoa. Use descrições poéticas, ricas em adjetivos melancólicos. Não economize detalhes viscerais.');
  const [worldDesc, setWorldDesc] = useState('Uma cidadela em ruínas flutuando sobre um mar de nuvens amaldiçoadas. Magia é ilegal e gárgulas anciãs patrulham os skies.');
  const [creatingCamp, setCreatingCamp] = useState(false);
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [loadingModels, setLoadingModels] = useState(false);

  useEffect(() => {
    setLoadingModels(true);
    getModels().then(models => {
      setAvailableModels(models);
      if (models.length > 0) setModel(models[0]);
    }).catch(err => {
      console.warn("Could not load ollama models", err);
    }).finally(() => setLoadingModels(false));
  }, []);

  const [charRole, setCharRole] = useState<'HERO'|'VILLAIN'|'NPC'>('HERO');
  const [controlledBy, setControlledBy] = useState<'HUMAN'|'AI'>('HUMAN');
  const [charName, setCharName] = useState('Lyra');
  const [markdownSheet, setMarkdownSheet] = useState(`# Identidade
Lyra, uma arqueira celta das florestas sagradas.

# Personalidade
Focada, Ágil, Desconfiada.

# Objetivos
- Sobreviver à besta
- Proteger a floresta

# Crenças
- A natureza prove
- Magia viking é uma abominação

# Valores
Coragem e Precisão.

# Segredos
Tem medo de fogo.

# Medos
Ser esmagada.`);
  const [addingChar, setAddingChar] = useState(false);
  const [addedChars, setAddedChars] = useState<string[]>([]);

  const dict = getDict(language);

  const handleCreateCampaign = async () => {
    setCreatingCamp(true);
    try {
      const data = await createCampaign({
        name: campName,
        ollamaModel: model,
        masterSheet,
        narratorSheet,
        worldDescription: worldDesc
      });
      onCampaignCreated(data.id, language);
      setStep(2);
    } catch (e) {
      alert('Erro ao forjar o mundo.');
    }
    setCreatingCamp(false);
  };

  const handleAddCharacter = async () => {
    if (!campaignId) return;
    setAddingChar(true);
    try {
      const profile: any = {
        name: charName,
        markdownSheet: markdownSheet
      };

      await addCharacter(campaignId, { profile, role: charRole, controlledBy });
      setAddedChars(prev => [...prev, `${charName} (${charRole}) - ${controlledBy}`]);
      
      if (charName === 'Lyra') {
          setCharName('Olaf');
          setMarkdownSheet(`# Identidade\nOlaf, um mago viking que só fala nórdico antigo.\n\n# Personalidade\nBruto, Místico, Impaciente.\n\n# Objetivos\n- Destruir o ciclope\n- Provar o poder de Odin\n\n# Crenças\n- Valhalla aguarda os bravos\n\n# Valores\nGlória, Poder.\n\n# Segredos\nSua magia falha no escuro.\n\n# Medos\nMorrer como um covarde.`);
      } else if (charName === 'Olaf') {
          setCharName('Ciclope');
          setCharRole('VILLAIN');
          setMarkdownSheet(`# Identidade\nCiclope gigante das montanhas.\n\n# Personalidade\nFaminto, Feroz.\n\n# Objetivos\nEsmagar os intrusos e devorá-los.\n\n# Medos\nNenhum.`);
      } else {
          setCharName(''); setMarkdownSheet('');
      }
    } catch (e) {
      alert('Erro ao manifestar entidade.');
    }
    setAddingChar(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <div className="wizard-steps">
        <div className={`wizard-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}></div>
        <div className={`wizard-step ${step >= 2 ? 'active' : ''}`}></div>
      </div>

      <div className="glass-panel" style={{ padding: '40px' }}>
        {step === 1 && (
          <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <h2>{dict.worldForge}</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>{dict.worldForgeDesc}</p>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="field-group" style={{ flex: 1 }}>
                <label className="field-label">{dict.campName}</label>
                <input className="glow-input" value={campName} onChange={e => setCampName(e.target.value)} />
              </div>
              <div className="field-group" style={{ width: '180px' }}>
                <label className="field-label">{dict.language}</label>
                <select className="glow-input" value={language} onChange={e => setLanguage(e.target.value as any)}>
                  <option value="Português">Português</option>
                  <option value="Inglês">Inglês</option>
                  <option value="Espanhol">Espanhol</option>
                </select>
              </div>
              <div className="field-group" style={{ width: '180px' }}>
                <label className="field-label">{dict.llmCore}</label>
                <select className="glow-input" value={model} onChange={e => setModel(e.target.value)} disabled={loadingModels}>
                  {loadingModels ? <option>Carregando...</option> : availableModels.length === 0 ? <option value="llama3">Nenhum modelo encontrado</option> : availableModels.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="field-group" style={{ flex: 2 }}>
                <label className="field-label">{dict.worldPremise}</label>
                <textarea className="glow-input" value={worldDesc} onChange={e => setWorldDesc(e.target.value)} style={{ minHeight: '80px' }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="field-group" style={{ flex: 1 }}>
                <label className="field-label">Ficha do Mestre (Como ele julga as ações)</label>
                <textarea className="glow-input" value={masterSheet} onChange={e => setMasterSheet(e.target.value)} style={{ minHeight: '80px' }} />
              </div>
              <div className="field-group" style={{ flex: 1 }}>
                <label className="field-label">Ficha do Narrador (Estilo literário)</label>
                <textarea className="glow-input" value={narratorSheet} onChange={e => setNarratorSheet(e.target.value)} style={{ minHeight: '80px' }} />
              </div>
            </div>

            <button className="btn-gold" style={{ marginTop: '20px' }} onClick={handleCreateCampaign} disabled={creatingCamp || !campName}>
              {creatingCamp ? dict.btnIgniting : dict.btnAwaken}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <h2>{dict.pantheon}</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>{dict.pantheonDesc}</p>
            </div>

            <div className="glass-panel-solid" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', gap: '15px' }}>
                <div className="field-group" style={{ flex: 1 }}>
                  <label className="field-label">{dict.entityName}</label>
                  <input className="glow-input" value={charName} onChange={e => setCharName(e.target.value)} />
                </div>
                <div className="field-group" style={{ width: '120px' }}>
                  <label className="field-label">{dict.role}</label>
                  <select className="glow-input" value={charRole} onChange={e => setCharRole(e.target.value as any)}>
                    <option value="HERO">{dict.hero}</option>
                    <option value="VILLAIN">{dict.villain}</option>
                    <option value="NPC">{dict.npc}</option>
                  </select>
                </div>
                <div className="field-group" style={{ width: '120px' }}>
                  <label className="field-label">{dict.control}</label>
                  <select className="glow-input" value={controlledBy} onChange={e => setControlledBy(e.target.value as any)}>
                    <option value="HUMAN">{dict.human}</option>
                    <option value="AI">{dict.ai}</option>
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Ficha (Markdown)</label>
                <textarea className="glow-input" value={markdownSheet} onChange={e => setMarkdownSheet(e.target.value)} style={{ minHeight: '300px', fontFamily: 'monospace' }} />
              </div>

              <button className="btn-secondary" onClick={handleAddCharacter} disabled={addingChar || !charName}>
                {addingChar ? dict.btnManifesting : dict.btnAddEntity}
              </button>
            </div>

            {addedChars.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {addedChars.map((c, i) => <span key={i} className="tag tag-gold">{c}</span>)}
              </div>
            )}

            <button className="btn-gold" style={{ marginTop: '20px' }} onClick={onFinishSetup}>
              {dict.btnEnterRealm}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SetupWizard;