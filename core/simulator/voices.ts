/** The model that records the Voice Lab clips. Live calls use `LIVE_MODEL`, which accepts the same voices. */
export const VOICE_LAB_MODEL = 'gpt-live-1.2';

/**
 * Built-in GPT-Live voices that our Azure deployment accepts, checked against gpt-live-1.2 on 2026-12-22.
 *
 * `growing`: listed in OpenAI's GPT-Live voice table, which gains voices over time.
 * `standard`: the ten Realtime API voices. GPT-Live accepts them, but the table omits them.
 * OpenAI publishes no policy on retraining or freezing either set.
 * https://developers.openai.com/api/docs/guides/live-conversations#voice-options
 */
export const liveVoices = [
  { id: 'gleam', label: 'Gleam', set: 'growing', language: 'English', accent: 'North American', presentation: 'feminine', source: 'natural' },
  { id: 'meridian', label: 'Meridian', set: 'growing', language: 'English', accent: 'North American', presentation: 'masculine', source: 'natural' },
  { id: 'delta', label: 'Delta', set: 'growing', language: 'English', accent: 'Southern U.S.', presentation: 'feminine', source: 'generated' },
  { id: 'cinder', label: 'Cinder', set: 'growing', language: 'English', accent: 'Southern U.S.', presentation: 'masculine', source: 'generated' },
  { id: 'halo', label: 'Halo', set: 'growing', language: 'English', accent: 'British', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'vesper', label: 'Vesper', set: 'growing', language: 'English', accent: 'British', presentation: 'masculine', source: 'natural' },
  { id: 'willow', label: 'Willow', set: 'growing', language: 'English', accent: 'Irish', presentation: 'feminine', source: 'natural' },
  { id: 'stone', label: 'Stone', set: 'growing', language: 'English', accent: 'Irish', presentation: 'masculine', source: 'natural' },
  { id: 'pearl', label: 'Pearl', set: 'growing', language: 'English', accent: 'Australian', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'quartz', label: 'Quartz', set: 'growing', language: 'English', accent: 'Australian', presentation: 'feminine', source: 'generated' },
  { id: 'ripple', label: 'Ripple', set: 'growing', language: 'English', accent: 'Australian', presentation: 'masculine', source: 'natural' },
  { id: 'beacon', label: 'Beacon', set: 'growing', language: 'English', accent: 'Filipino', presentation: 'masculine', source: 'generated' },
  { id: 'calandria', label: 'Calandria', set: 'growing', language: 'Spanish', accent: 'Argentine', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'compas', label: 'Compás', set: 'growing', language: 'Spanish', accent: 'Argentine', presentation: 'masculine', source: 'natural', isNew: true },
  { id: 'hornero', label: 'Hornero', set: 'growing', language: 'Spanish', accent: 'Argentine', presentation: 'masculine', source: 'natural', isNew: true },
  { id: 'luciernaga', label: 'Luciérnaga', set: 'growing', language: 'Spanish', accent: 'Mexican', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'destello', label: 'Destello', set: 'growing', language: 'Spanish', accent: 'Mexican', presentation: 'masculine', source: 'natural', isNew: true },
  { id: 'bossa', label: 'Bossa', set: 'growing', language: 'Portuguese', accent: 'Brazilian', presentation: 'feminine', source: 'natural' },
  { id: 'tempo', label: 'Tempo', set: 'growing', language: 'Portuguese', accent: 'Brazilian', presentation: 'masculine', source: 'natural' },
  { id: 'nuri', label: 'Nuri', set: 'growing', language: 'German', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'juni', label: 'Juni', set: 'growing', language: 'German', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'flitz', label: 'Flitz', set: 'growing', language: 'German', presentation: 'masculine', source: 'natural', isNew: true },
  { id: 'brise', label: 'Brise', set: 'growing', language: 'French', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'sillage', label: 'Sillage', set: 'growing', language: 'French', presentation: 'masculine', source: 'natural', isNew: true },
  { id: 'nira', label: 'Nira', set: 'growing', language: 'Hindi', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'harema', label: 'Harema', set: 'growing', language: 'Japanese', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'shida', label: 'Shida', set: 'growing', language: 'Japanese', presentation: 'masculine', source: 'natural', isNew: true },
  { id: 'noeul', label: 'Noeul', set: 'growing', language: 'Korean', presentation: 'feminine', source: 'natural', isNew: true },
  { id: 'marin', label: 'Marin', set: 'standard' },
  { id: 'cedar', label: 'Cedar', set: 'standard' },
  { id: 'alloy', label: 'Alloy', set: 'standard' },
  { id: 'ash', label: 'Ash', set: 'standard' },
  { id: 'ballad', label: 'Ballad', set: 'standard' },
  { id: 'coral', label: 'Coral', set: 'standard' },
  { id: 'echo', label: 'Echo', set: 'standard' },
  { id: 'sage', label: 'Sage', set: 'standard' },
  { id: 'shimmer', label: 'Shimmer', set: 'standard' },
  { id: 'verse', label: 'Verse', set: 'standard' },
] as const satisfies readonly VoiceEntry[];

/** Released by OpenAI on December 18, 2026. Our Azure deployment rejected each one as invalid on December 22. */
export const unavailableVoices = [
  { id: 'aabha', label: 'Aabha', language: 'English', accent: 'Indian', presentation: 'feminine' },
  { id: 'senda', label: 'Senda', language: 'Spanish', accent: 'Spain', presentation: 'feminine' },
  { id: 'lino', label: 'Lino', language: 'Spanish', accent: 'Spain', presentation: 'masculine' },
  { id: 'yomna', label: 'Yomna', language: 'Arabic', accent: 'Egyptian', presentation: 'feminine' },
  { id: 'nader', label: 'Nader', language: 'Arabic', accent: 'Egyptian', presentation: 'masculine' },
  { id: 'bailin', label: 'Bailin', language: 'Mandarin Chinese', presentation: 'feminine' },
  { id: 'tanyang', label: 'Tanyang', language: 'Mandarin Chinese', presentation: 'masculine' },
  { id: 'sandeul', label: 'Sandeul', language: 'Korean', presentation: 'masculine' },
  { id: 'yaz', label: 'Yaz', language: 'Turkish', presentation: 'feminine' },
  { id: 'orkun', label: 'Orkun', language: 'Turkish', presentation: 'masculine' },
] as const satisfies readonly VoiceTraits[];

type VoiceTraits = { id: string; label: string; language?: string; accent?: string; presentation?: 'feminine' | 'masculine' };
/** `isNew` marks voices added since the first version of this list in September 2026. */
export type VoiceEntry = VoiceTraits & { set: 'growing' | 'standard'; source?: 'natural' | 'generated'; isNew?: boolean };

export type LiveVoice = typeof liveVoices[number]['id'];
export const isLiveVoice = (value: string): value is LiveVoice => liveVoices.some(voice => voice.id === value);

/** For example "British English · feminine", or an empty string when OpenAI publishes no details. */
export const voiceTraits = ({ language, accent, presentation }: VoiceTraits) =>
  [[accent, language].filter(Boolean).join(' '), presentation].filter(Boolean).join(' · ');
