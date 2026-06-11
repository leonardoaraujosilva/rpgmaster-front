import React, { useState, useEffect } from 'react';
import CharacterSheet from './CharacterSheet';
import NarrativeStream from './NarrativeStream';
import WorldState from './WorldState';
import { advanceTurn, listCharacters, generatePartialNarrative } from '../api/client';
import { getDict } from '../i18n';

interface PlayModeProps {
  campaignId: string;
  language: string;
}

const PlayMode: React.FC<PlayModeProps> = ({ campaignId, language }) => {
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [characters, setCharacters] = useState<any[]>([]);
  const [humanPlayerId, setHumanPlayerId] = useState<string | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const dict = getDict(language);

  useEffect(() => {
    listCharacters(campaignId).then(chars => {
      setCharacters(chars);
      const human = chars.find((c: any) => c.controlledBy === 'HUMAN');
      if (human) setHumanPlayerId(human.id);
    }).catch(console.error);
  }, [campaignId]);

  const handleSend = async () => {
    if (!inputText.trim() && humanPlayerId) return;
    if (isProcessing) return;
    
    setIsProcessing(true);
    try {
      const intents = [];
      if (humanPlayerId) {
        intents.push({ characterId: humanPlayerId, description: inputText });
      }
      
      await advanceTurn(campaignId, intents);
      setInputText('');
      window.dispatchEvent(new CustomEvent('refresh-narrative'));
    } catch (e) {
      alert('Erro ao enviar ação.');
    }
    setIsProcessing(false);
  };

  useEffect(() => {
    let autoPlayTimeout: NodeJS.Timeout;
    const runAutoPlay = async () => {
      if (!isAutoPlaying || humanPlayerId || isProcessing) return;
      
      setIsProcessing(true);
      try {
        await advanceTurn(campaignId, []);
        window.dispatchEvent(new CustomEvent('refresh-narrative'));
      } catch (e) {
        console.error('Erro no Auto-play', e);
        setIsAutoPlaying(false);
      }
      setIsProcessing(false);
      
      // Call again after a delay to avoid aggressive looping
      if (isAutoPlaying) {
        autoPlayTimeout = setTimeout(runAutoPlay, 2000);
      }
    };

    if (isAutoPlaying) {
      runAutoPlay();
    }

    return () => clearTimeout(autoPlayTimeout);
  }, [isAutoPlaying, campaignId, humanPlayerId, isProcessing]);

  const handleGeneratePartial = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      await generatePartialNarrative(campaignId);
      window.dispatchEvent(new CustomEvent('refresh-narrative'));
    } catch (e) {
      alert('Erro ao gerar narrativa.');
    }
    setIsProcessing(false);
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', padding: '20px', gap: '20px' }}>
      
      <div style={{ width: '320px', display: 'flex', flexDirection: 'column' }}>
        <CharacterSheet characters={characters} humanPlayerId={humanPlayerId} dict={dict} />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="glass-panel" style={{ flex: 1, overflowY: 'auto' }}>
          <NarrativeStream campaignId={campaignId} dict={dict} />
        </div>
        
        <div className="glass-panel" style={{ padding: '15px 20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <input 
            type="text" 
            className="glow-input" 
            style={{ flex: 1, background: 'transparent', border: 'none', boxShadow: 'none', fontSize: '1.1rem' }}
            placeholder={humanPlayerId ? dict.typeAction : "Mundo rolando... (Você é um mero observador)"}
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            disabled={isProcessing || !humanPlayerId}
          />
          {!humanPlayerId ? (
            <button 
              className={isAutoPlaying ? "btn-secondary" : "btn-gold"} 
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            >
              {isAutoPlaying ? "Pausar Auto-Play" : "Iniciar Auto-Play"}
            </button>
          ) : (
            <>
              <button className="btn-secondary" onClick={handleGeneratePartial} disabled={isProcessing} style={{ marginRight: '10px' }}>
                Gerar Narrativa Agora
              </button>
              <button className="btn-secondary" onClick={handleSend} disabled={isProcessing || (!humanPlayerId && !inputText && false)}>
                {isProcessing ? dict.processing : dict.send}
              </button>
            </>
          )}
        </div>
      </div>

      <div style={{ width: '320px', display: 'flex', flexDirection: 'column' }}>
        <WorldState characters={characters} dict={dict} />
      </div>

    </div>
  );
};

export default PlayMode;
