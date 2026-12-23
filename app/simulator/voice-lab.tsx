import { useRef, useState } from 'react';
import { liveVoices, unavailableVoices, voiceTraits, type VoiceEntry } from '../../core/simulator/voices';
import type { Catalog } from '../../core/simulator/types';
import { clientProfiles } from './client-profiles';
import './simulator.css';

const voices: readonly VoiceEntry[] = liveVoices;
const voiceGroups = [
  { label: 'Growing set: English', voices: voices.filter(voice => voice.set === 'growing' && voice.language === 'English') },
  { label: 'Growing set: other languages', voices: voices.filter(voice => voice.set === 'growing' && voice.language !== 'English') },
  { label: 'Older standard set', voices: voices.filter(voice => voice.set === 'standard') },
];
const voiceSets = {
  growing: { label: 'Growing set', note: 'Part of the GPT-Live voice list that OpenAI keeps adding to.' },
  standard: { label: 'Older standard set', note: 'Carried over from the Realtime API. It still works, but OpenAI leaves it out of the GPT-Live voice list and publishes no accent or style details.' },
};
const optionLabel = (voice: Parameters<typeof voiceTraits>[0]) => [voice.label, voiceTraits(voice)].filter(Boolean).join(' — ');

export function VoiceLabContent({ clients, defaultVoices }: { clients: Catalog['clients']; defaultVoices: Record<string, string> }) {
  const [clientId, setClientId] = useState(clients[0]!.id);
  const [voice, setVoice] = useState(defaultVoices[clientId]!);
  const [audioError, setAudioError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const client = clients.find(item => item.id === clientId)!;
  const profile = clientProfiles[clientId]!;
  const chosenVoice = voices.find(item => item.id === voice)!;
  const currentVoice = voices.find(item => item.id === defaultVoices[clientId])!;
  const stopAudio = () => { audio.current?.pause(); if (audio.current) audio.current.currentTime = 0; setAudioError(false); };
  const chooseClient = (id: string) => { if (id === clientId) return; stopAudio(); setClientId(id); };
  const chooseVoice = (id: string) => { if (id === voice) return; stopAudio(); setVoice(id); };

  return <section className="sim-voice-lab">
    <header className="sim-heading"><span className="eyebrow">VOICE LAB</span><h1>Find the right voice for each client</h1><p>Choose a character and a voice, then play a short sample while you look at the portrait. No call or microphone needed.</p></header>
    <div className="sim-voice-lab-grid">
      <section className="sim-panel"><header className="sim-section-heading"><h2>Choose a client</h2><span>{clients.length} characters</span></header>
        <div className="sim-voice-lab-clients" role="group" aria-label="Choose a client">{clients.map(item => <button key={item.id} className={`sim-voice-lab-client ${item.id === clientId ? 'selected' : ''}`} aria-pressed={item.id === clientId} onClick={() => chooseClient(item.id)}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>{item.style}</small></span></button>)}</div>
      </section>
      <section className="sim-panel sim-voice-lab-choice"><header className="sim-section-heading"><h2>Hear the difference</h2><span>{voices.length} voices · GPT-Live 1.2</span></header>
        <div className="sim-voice-lab-person"><img src={client.image} alt="" /><div><span className="eyebrow">YOU'RE HEARING</span><h3>{client.name}</h3><p>{client.description}</p></div></div>
        <label className="sim-voice-lab-select">GPT-Live voice<select value={voice} onChange={event => chooseVoice(event.target.value)}>
          {voiceGroups.map(group => <optgroup key={group.label} label={group.label}>{group.voices.map(option => <option key={option.id} value={option.id}>{optionLabel(option)}{option.isNew ? ' (new)' : ''}</option>)}</optgroup>)}
          <optgroup label="Not on Azure yet">{unavailableVoices.map(option => <option key={option.id} disabled>{optionLabel(option)}</option>)}</optgroup>
        </select></label>
        <div className="sim-voice-lab-description">
          <p><strong>{chosenVoice.label}</strong><span className={`sim-voice-lab-set ${chosenVoice.set}`}>{voiceSets[chosenVoice.set].label}</span>{chosenVoice.isNew && <span className="sim-voice-lab-set new">New</span>}</p>
          {chosenVoice.source && <p>{voiceTraits(chosenVoice)} · {chosenVoice.source} voice</p>}
          <p>{voiceSets[chosenVoice.set].note}</p>
        </div>
        <p className="sim-voice-lab-default">{voice === currentVoice.id ? `This is ${client.name}’s current simulator voice.` : `The simulator currently uses ${currentVoice.label} for ${client.name}.`} {voice !== currentVoice.id && <button className="quiet-button" onClick={() => { chooseVoice(currentVoice.id); requestAnimationFrame(() => audio.current?.focus()); }}>Hear current voice</button>}</p>
        <div className="sim-voice-lab-sample"><h3>Sample line</h3><audio key={`${clientId}-${voice}`} ref={audio} controls preload="metadata" tabIndex={0} src={`/simulator/voice-lab/${clientId}/${voice}.mp3`} aria-label={`${client.name} speaking with the ${chosenVoice.label} voice`} onError={() => setAudioError(true)} />{audioError && <p role="alert" className="sim-notice error">This sample could not be played. Try another voice or reload the page.</p>}<blockquote>{profile.sample}</blockquote><small>AI-generated voice sample. The recording may differ slightly from the written line.</small></div>
        <div className="sim-voice-lab-profile"><h3>Personality</h3><div className="sim-voice-lab-traits">{profile.traits.map(trait => <span key={trait}>{trait}</span>)}</div><p><strong>Background</strong> {profile.background}</p><p><strong>Speaking style</strong> {profile.pace}</p></div>
        <p className="sim-voice-lab-source"><a href="https://developers.openai.com/api/docs/guides/live-conversations#voice-options" target="_blank" rel="noreferrer">OpenAI’s GPT-Live voice list</a></p>
      </section>
    </div>
  </section>;
}
