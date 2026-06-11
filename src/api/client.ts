const API_BASE = 'http://localhost:8080';

// ===== CAMPAIGN =====

export interface CreateCampaignPayload {
  name: string;
  ollamaModel: string;
  masterSheet: string;
  narratorSheet: string;
  worldDescription?: string;
  initialDay?: number;
  initialHour?: number;
  initialWeather?: string;
}

export const createCampaign = async (payload: CreateCampaignPayload) => {
  const res = await fetch(`${API_BASE}/campaigns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Falha ao criar campanha');
  return res.json();
};

export const getCampaign = async (campaignId: string) => {
  const res = await fetch(`${API_BASE}/campaigns/${campaignId}`);
  if (!res.ok) throw new Error('Campanha não encontrada');
  return res.json();
};

// ===== CHARACTERS =====

export interface IdentityPayload { name: string; background: string; }
export interface PersonalityPayload { traits: string[]; }
export interface GoalsPayload { shortTerm: string; longTerm: string; }
export interface BeliefsPayload { coreBeliefs: string[]; }
export interface ValuesPayload { coreValues: string[]; }
export interface SecretsPayload { hiddenSecrets: string[]; }
export interface FearsPayload { knownFears: string[]; }
export interface RelationshipsPayload { connections: Record<string, string>; }

export interface CharacterProfilePayload {
  name: string;
  markdownSheet: string;
}

export interface AddCharacterPayload {
  profile: CharacterProfilePayload;
  role: 'HERO' | 'VILLAIN' | 'NPC' | 'GAME_MASTER';
  controlledBy: 'HUMAN' | 'AI';
}

export const addCharacter = async (campaignId: string, payload: AddCharacterPayload) => {
  const res = await fetch(`${API_BASE}/campaigns/${campaignId}/characters`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Falha ao adicionar personagem');
  return res.json();
};

export const listCharacters = async (campaignId: string) => {
  const res = await fetch(`${API_BASE}/campaigns/${campaignId}/characters`);
  if (!res.ok) throw new Error('Falha ao listar personagens');
  return res.json();
};

// ===== TURNS =====

export const advanceTurn = async (campaignId: string, intents: any[]) => {
  const res = await fetch(`${API_BASE}/campaigns/${campaignId}/turns/advance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ intents })
  });
  if (!res.ok) throw new Error('Falha ao avançar turno');
  return res.json();
};

// ===== NARRATIVE =====

export interface ChatMessagePayload {
  type: string;
  characterId: string | null;
  characterName: string;
  text: string;
}

export const getNarrative = async (campaignId: string): Promise<ChatMessagePayload[]> => {
  const res = await fetch(`${API_BASE}/campaigns/${campaignId}/narrative`);
  if (!res.ok) throw new Error('Falha ao buscar narrativa');
  return res.json();
};

export const generatePartialNarrative = async (campaignId: string): Promise<{narrative: string}> => {
  const res = await fetch(`${API_BASE}/campaigns/${campaignId}/narrative/partial`, {
    method: 'POST'
  });
  if (!res.ok) throw new Error('Falha ao gerar narrativa parcial');
  return res.json();
};

// ===== MODELS =====

export const getModels = async (): Promise<string[]> => {
  const res = await fetch(`${API_BASE}/models`);
  if (!res.ok) throw new Error('Falha ao buscar modelos do Ollama');
  return res.json();
};
