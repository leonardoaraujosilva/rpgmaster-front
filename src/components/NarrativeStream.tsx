import React, { useEffect, useState, useRef } from 'react';
import { getNarrative, type ChatMessagePayload } from '../api/client';

const NarrativeStream: React.FC<{ campaignId: string, dict: any }> = ({ campaignId, dict }) => {
    const [narrative, setNarrative] = useState<ChatMessagePayload[]>([]);
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    const fetchNarrative = async () => {
        try {
            const data = await getNarrative(campaignId);
            setNarrative(data);
        } catch (error) {
            console.error('Failed to fetch narrative', error);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchNarrative().finally(() => setLoading(false));

        const handleRefresh = () => fetchNarrative();
        window.addEventListener('refresh-narrative', handleRefresh);
        
        const interval = setInterval(fetchNarrative, 5000);

        return () => {
            window.removeEventListener('refresh-narrative', handleRefresh);
            clearInterval(interval);
        };
    }, [campaignId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [narrative]);

    const renderMessage = (msg: ChatMessagePayload, idx: number) => {
        if (msg.type === 'HERO') {
            return (
                <div key={idx} style={{ alignSelf: 'flex-start', maxWidth: '75%', marginBottom: '10px' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '4px', marginLeft: '10px' }}>{msg.characterName}</div>
                    <div style={{ background: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.3)', padding: '12px 18px', borderRadius: '15px 15px 15px 0', color: '#e0e0e0' }}>
                        {msg.text}
                    </div>
                </div>
            );
        } else if (msg.type === 'VILLAIN' || msg.type === 'NPC') {
            return (
                <div key={idx} style={{ alignSelf: 'flex-end', maxWidth: '75%', marginBottom: '10px' }}>
                    <div style={{ fontSize: '0.8rem', color: '#e74c3c', marginBottom: '4px', marginRight: '10px', textAlign: 'right' }}>{msg.characterName}</div>
                    <div style={{ background: 'rgba(231, 76, 60, 0.1)', border: '1px solid rgba(231, 76, 60, 0.3)', padding: '12px 18px', borderRadius: '15px 15px 0 15px', color: '#e0e0e0' }}>
                        {msg.text}
                    </div>
                </div>
            );
        } else {
            return (
                <div key={idx} style={{ alignSelf: 'center', width: '90%', margin: '20px 0' }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', borderTop: '1px solid rgba(255, 215, 0, 0.2)', borderBottom: '1px solid rgba(255, 215, 0, 0.2)', padding: '20px', borderRadius: '8px', color: '#fff', fontStyle: 'italic', lineHeight: '1.6', textAlign: 'justify' }}>
                        {msg.text}
                    </div>
                </div>
            );
        }
    };

    return (
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)' }}>
                Crônica de Eventos
            </h2>

            {narrative.length === 0 && !loading && (
                <div style={{ textAlign: 'center', color: 'var(--text-dim)', fontStyle: 'italic', marginTop: '40px' }}>
                    {dict.awaitFirst}
                </div>
            )}

            {narrative.map((msg, idx) => renderMessage(msg, idx))}
            
            {loading && (
                <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }} className="loading-pulse"></div>
                </div>
            )}
            <div ref={bottomRef} />
        </div>
    );
};

export default NarrativeStream;