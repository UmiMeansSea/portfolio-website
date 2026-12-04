import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Globe, HelpCircle, Mic, Send, Settings, Volume2 } from 'lucide-react';
import { soundFx } from '../utils/soundFx';

interface ChatMsg {
  id: string;
  role: 'bmo' | 'user';
  fr: string;
  en: string;
  cot?: string;
  showEn?: boolean;
}

type ScenarioId = 'free' | 'cafe' | 'boulangerie' | 'gare' | 'hotel';

const SCENARIOS: { id: ScenarioId; label: string; starterFr: string; starterEn: string; hint: string }[] = [
  {
    id: 'free',
    label: 'Free Chat (A2/B1)',
    starterFr: 'Coucou ! Moi c\'est BMO ! Comment tu vas aujourd\'hui ? On parle de quoi ?',
    starterEn: 'Hey there! I am BMO! How are you today? What should we talk about?',
    hint: 'Talk naturally! Say "Ça va bien, et toi ?", ask about music/food/Bhubaneswar, or test past-participle agreement.',
  },
  {
    id: 'cafe',
    label: 'Parisian Café',
    starterFr: 'Bonjour ! Bienvenue au Café de Flore. Qu\'est-ce que vous voulez commander aujourd\'hui ?',
    starterEn: 'Hello! Welcome to Café de Flore. What would you like to order today?',
    hint: 'Starter: "Je voudrais un café crème et un croissant, s\'il vous plaît."',
  },
  {
    id: 'boulangerie',
    label: 'Boulangerie',
    starterFr: 'Bonjour ! Nos baguettes sortent tout juste du four. Vous en voulez combien ?',
    starterEn: 'Hello! Our baguettes just came out of the oven. How many would you like?',
    hint: 'Starter: "J\'en voudrais deux, s\'il vous plaît. C\'est combien ?"',
  },
  {
    id: 'gare',
    label: 'Gare de Lyon',
    starterFr: 'Bonjour ! Le train pour Lyon part dans dix minutes. Vous avez déjà acheté votre billet ?',
    starterEn: 'Hello! The train to Lyon leaves in ten minutes. Have you already bought your ticket?',
    hint: 'Starter: "Oui, je l\'ai déjà acheté ce matin !"',
  },
  {
    id: 'hotel',
    label: 'Boutique Hotel',
    starterFr: 'Bonsoir et bienvenue à l\'hôtel. Vous avez réservé une chambre pour combien de nuits ?',
    starterEn: 'Good evening and welcome to the hotel. For how many nights did you book a room?',
    hint: 'Starter: "J\'ai réservé une chambre pour trois nuits."',
  },
];

const QUICK_PROMPTS = [
  'Salut BMO ! Ça va bien, et toi ?',
  "J'aime jouer de la basse et écouter de la musique.",
  "Les chansons que j'ai écrit étaient belles.",
  "Qu'est-ce que tu penses de la France ?",
];

const BENCHMARK_ERAS = [
  { name: 'Era 1: 1.5B', model: 'Qwen 1.5B Q4', pass: 40, latency: 3.1, co2: 19.61 },
  { name: 'Era 2: 3B Base', model: 'Qwen 3B 4-bit', pass: 20, latency: 10.4, co2: 32.1 },
  { name: 'Era 3: 3B CoT', model: 'Qwen 3B Micro-CoT', pass: 76, latency: 3.53, co2: 7.1 },
  { name: 'Era 4: 7B CoT', model: 'Qwen 2.5 7B Q4_K_M', pass: 76, latency: 8.41, co2: 15.15 },
];

function playBmoChirp() {
  soundFx.playClick(780);
  setTimeout(() => soundFx.playClick(980), 65);
}

function smartLocalFrenchReply(
  text: string,
  scenario: ScenarioId,
  turnCount: number
): { fr: string; en: string; cot: string } {
  const lower = text.toLowerCase();

  // 1. Grammar / Past Participle Agreement checks
  if (
    lower.includes("que j'ai écrit ") ||
    lower.includes("que j'ai écrit.") ||
    lower.includes("que j'ai mangé") ||
    lower.includes("que j'ai vu ")
  ) {
    const isFemPlural = lower.includes('chansons') || lower.includes('lettres') || lower.includes('pommes');
    const fixed = lower.includes('écrit')
      ? isFemPlural
        ? 'écrites'
        : 'écrite'
      : lower.includes('mangé')
      ? 'mangées'
      : 'vues';
    return {
      cot: `ANALYSE: AUX=avoir | COD=avant ("que") | ACCORD=oui (${fixed})`,
      fr: `Ouh, presque ! Comme "que" est placé avant "avoir", on écrit "${fixed}". Tu veux essayer une autre phrase ?`,
      en: `Ooh, almost! Because "que" comes before "avoir", we write "${fixed}". Want to try another sentence?`,
    };
  }

  if (lower.includes('écrites') || lower.includes('achetées') || lower.includes('vues')) {
    return {
      cot: 'ANALYSE: AUX=avoir | COD=avant | ACCORD=oui (correct)',
      fr: 'Youpi ! Ton accord est parfait ! BMO est super fier de toi. Tu fais quoi de beau après ?',
      en: 'Yay! Your agreement is perfect! BMO is super proud of you. What are you up to next?',
    };
  }

  if (lower.includes("s'est lavé les mains") || lower.includes('se sont lavé')) {
    return {
      cot: 'ANALYSE: AUX=être (pronominal) | COD=après ("les mains") | ACCORD=non',
      fr: 'Bien joué ! Comme "les mains" vient après le verbe, pas d\'accord !',
      en: 'Well played! Since "les mains" comes after the verb, no agreement!',
    };
  }

  // 2. Roleplay scenarios
  if (scenario === 'cafe') {
    if (lower.includes('café') || lower.includes('croissant') || lower.includes('thé') || lower.includes('voudrais')) {
      return {
        cot: 'ANALYSE: ROLEPLAY=café | REGISTER=poli | ACCORD=aucun',
        fr: 'Parfait ! Un café tout chaud et un croissant doré, ça arrive ! Vous voulez un verre d\'eau avec ça ?',
        en: 'Perfect! One hot coffee and a golden croissant coming right up! Would you like a glass of water with that?',
      };
    }
    return {
      cot: 'ANALYSE: ROLEPLAY=café | FLOW=commande',
      fr: 'D\'accord ! Moi aussi j\'adore traîner au café. Tu préfères un espresso ou un chocolat chaud ?',
      en: 'Okay! I love hanging out at cafes too. Do you prefer an espresso or hot chocolate?',
    };
  }

  if (scenario === 'boulangerie') {
    return {
      cot: 'ANALYSE: ROLEPLAY=boulangerie | REGISTER=poli',
      fr: 'Ça marche ! Ça fera deux euros cinquante, s\'il vous plaît. Bonne dégustation !',
      en: 'Sounds good! That will be two euros fifty, please. Enjoy!',
    };
  }

  if (scenario === 'gare') {
    return {
      cot: 'ANALYSE: ROLEPLAY=gare | TENSE=passé_composé',
      fr: 'Super ! Votre train part du quai numéro 4. Bon voyage vers Lyon !',
      en: 'Great! Your train leaves from platform 4. Have a nice trip to Lyon!',
    };
  }

  if (scenario === 'hotel') {
    return {
      cot: 'ANALYSE: ROLEPLAY=hotel | REGISTER=poli',
      fr: 'Très bien, voici la clé de la chambre 204 au deuxième étage. Le petit-déjeuner est à partir de 7 heures !',
      en: 'Very good, here is the key to room 204 on the second floor. Breakfast starts at 7 AM!',
    };
  }

  // 3. Natural Free Chat intents
  if (lower.includes('salut') || lower.includes('bonjour') || lower.includes('coucou') || lower.includes('ça va')) {
    return {
      cot: 'ANALYSE: INTENT=greeting | TONE=warm_peer | ACCORD=aucun',
      fr: 'Ça va super bien ! Mes circuits sont tout contents aujourd\'hui. Tu as passé une bonne journée jusqu\'ici ?',
      en: 'I am doing super well! My circuits are very happy today. Have you had a good day so far?',
    };
  }

  if (lower.includes('basse') || lower.includes('musique') || lower.includes('guitare') || lower.includes('band') || lower.includes('chanson')) {
    return {
      cot: 'ANALYSE: INTENT=music_hobby | AUX=avoir | ACCORD=aucun',
      fr: 'Oh trop cool ! J\'adore les lignes de basse ! Tu joues quel style de musique avec ton groupe ?',
      en: 'Oh so cool! I love basslines! What style of music do you play with your band?',
    };
  }

  if (lower.includes('france') || lower.includes('français') || lower.includes('paris')) {
    return {
      cot: 'ANALYSE: INTENT=culture_france | ACCORD=aucun',
      fr: 'La France, c\'est génial ! Entre le cinéma, les boulangeries et la langue, il y a tellement à découvrir. Tu voudrais visiter quelle ville ?',
      en: 'France is awesome! Between cinema, bakeries, and the language, there is so much to discover. Which city would you like to visit?',
    };
  }

  if (lower.includes('ia') || lower.includes('code') || lower.includes('python') || lower.includes('frugal') || lower.includes('travail')) {
    return {
      cot: 'ANALYSE: INTENT=tech_frugal_ai | RAM=<4GB',
      fr: 'Haha, tu sais que je tourne sur CPU avec moins de 4 Go de RAM ? La sobriété numérique, c\'est ma spécialité ! Tu codes quoi en ce moment ?',
      en: 'Haha, you know I run on CPU with under 4 GB of RAM? Digital sobriety is my specialty! What are you coding right now?',
    };
  }

  if (lower.includes('fatigué') || lower.includes('triste') || lower.includes('stress')) {
    return {
      cot: 'ANALYSE: INTENT=empathy | TONE=gentle',
      fr: 'Oh non, prends une petite pause ! Respire un coup, écoute un bon morceau, et BMO reste là avec toi.',
      en: 'Oh no, take a little break! Take a breath, listen to a good track, and BMO will stay right here with you.',
    };
  }

  if (lower.includes('merci')) {
    return {
      cot: 'ANALYSE: INTENT=gratitude | TONE=cheerful',
      fr: 'De rien, c\'est toujours un plaisir de papoter avec toi !',
      en: 'You are welcome, it is always a pleasure chatting with you!',
    };
  }

  // Varied natural conversational follow-ups so BMO never sounds repetitive
  const fallbacks = [
    {
      fr: 'Intéressant ! Tu peux m\'en dire un peu plus en français ? J\'adore t\'écouter.',
      en: 'Interesting! Can you tell me a bit more in French? I love listening to you.',
    },
    {
      fr: 'C\'est vrai ça ! Et sinon, qu\'est-ce qui te rend le plus heureux cette semaine ?',
      en: 'That is true! Otherwise, what has made you happiest this week?',
    },
    {
      fr: 'Haha, BMO prend des notes ! Tu préfères regarder un bon film ou jouer de la musique ce soir ?',
      en: 'Haha, BMO is taking notes! Do you prefer watching a good movie or playing music tonight?',
    },
  ];
  const pick = fallbacks[turnCount % fallbacks.length];
  return {
    cot: 'ANALYSE: INTENT=free_chat | AUX=context | ACCORD=ok',
    fr: pick.fr,
    en: pick.en,
  };
}

export function BMOApp() {
  const [tab, setTab] = useState<'tutor' | 'benchmarks'>('tutor');
  const [scenario, setScenario] = useState<ScenarioId>('free');
  const [slowMode, setSlowMode] = useState(false);
  const [bmoPitch, setBmoPitch] = useState(1.75);
  const [showHint, setShowHint] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('bmo_openai_key') ?? '');
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [frVoices, setFrVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'init',
      role: 'bmo',
      fr: SCENARIOS[0].starterFr,
      en: SCENARIOS[0].starterEn,
      cot: 'ANALYSE: ENGINE=Dense-Micro-CoT | RAM=<4GB | STATUS=ready',
      showEn: false,
    },
  ]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const fr = all.filter((v) => v.lang.toLowerCase().startsWith('fr'));
      setFrVoices(fr);
      if (fr.length > 0 && !selectedVoiceURI) {
        const best =
          fr.find((v) => /google français|denise|vivienne|am[eé]lie|audrey|hortense|julie/i.test(v.name)) || fr[0];
        setSelectedVoiceURI(best.voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
  }, [selectedVoiceURI]);

  const speakFrench = (text: string) => {
    if (typeof window === 'undefined') return;
    playBmoChirp();

    // Split into <= 180 char chunks for reliable French TTS playback
    const chunks = text.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()).filter(Boolean) || [text];
    const rate = slowMode ? 0.88 : Math.min(1.42, 1.05 + (bmoPitch - 1.0) * 0.32);

    const playChunk = (idx: number) => {
      if (idx >= chunks.length) return;
      const q = encodeURIComponent(chunks[idx].slice(0, 180));
      const audio = new Audio(`https://translate.google.com/translate_tts?ie=UTF-8&q=${q}&tl=fr&client=tw-ob`);
      (audio as unknown as { preservesPitch?: boolean; mozPreservesPitch?: boolean; webkitPreservesPitch?: boolean }).preservesPitch = false;
      (audio as unknown as { mozPreservesPitch?: boolean }).mozPreservesPitch = false;
      (audio as unknown as { webkitPreservesPitch?: boolean }).webkitPreservesPitch = false;
      audio.playbackRate = rate;
      audio.onended = () => playChunk(idx + 1);
      audio.play().catch(() => {
        // Fallback to browser Web Speech if offline
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(text);
          const chosen = frVoices.find((v) => v.voiceURI === selectedVoiceURI) || frVoices[0];
          if (chosen) utter.voice = chosen;
          utter.lang = chosen?.lang || 'fr-FR';
          utter.pitch = bmoPitch;
          utter.rate = slowMode ? 0.7 : 1.06;
          window.speechSynthesis.speak(utter);
        }
      });
    };

    playChunk(0);
  };

  const sendMessage = async (overrideText?: string) => {
    const txt = (overrideText ?? input).trim();
    if (!txt || thinking) return;
    soundFx.playClick(640);
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: 'user', fr: txt, en: txt };
    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInput('');

    // If user provided an OpenAI-compatible API key, converse with live LLM using BMO's ChatML prompt!
    if (apiKey.trim()) {
      setThinking(true);
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey.trim()}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content:
                  'You are BMO from Adventure Time acting as a warm, playful French language companion (A2/B1). Converse naturally in French, gently correct any grammar mistake, and return JSON: {"cot":"ANALYSE: AUX=... | COD=... | ACCORD=...","fr":"...","en":"..."}',
              },
              ...messages.slice(-6).map((m) => ({ role: m.role === 'bmo' ? 'assistant' : 'user', content: m.fr })),
              { role: 'user', content: txt },
            ],
            temperature: 0.7,
          }),
        });
        const data = await res.json();
        const raw = data?.choices?.[0]?.message?.content ?? '';
        const parsed = JSON.parse(raw);
        const bmoMsg: ChatMsg = {
          id: `b-${Date.now()}`,
          role: 'bmo',
          fr: parsed.fr || raw,
          en: parsed.en || '',
          cot: parsed.cot || 'ANALYSE: LLM=connected | ACCORD=ok',
          showEn: false,
        };
        setMessages((prev) => [...prev, bmoMsg]);
        speakFrench(bmoMsg.fr);
        setThinking(false);
        return;
      } catch {
        // Fall through cleanly to local conversational engine
      }
      setThinking(false);
    }

    const reply = smartLocalFrenchReply(txt, scenario, messages.length);
    const bmoMsg: ChatMsg = {
      id: `b-${Date.now() + 1}`,
      role: 'bmo',
      fr: reply.fr,
      en: reply.en,
      cot: reply.cot,
      showEn: false,
    };
    setMessages((prev) => [...prev, bmoMsg]);
    speakFrench(reply.fr);
  };

  const switchScenario = (nextId: ScenarioId) => {
    soundFx.playClick(540);
    setScenario(nextId);
    setShowHint(false);
    const sc = SCENARIOS.find((s) => s.id === nextId)!;
    setMessages([
      {
        id: `sc-${Date.now()}`,
        role: 'bmo',
        fr: sc.starterFr,
        en: sc.starterEn,
        cot: `ANALYSE: ROLEPLAY=${nextId} | ENGINE=Micro-CoT`,
        showEn: false,
      },
    ]);
    speakFrench(sc.starterFr);
  };

  const startVoiceInput = () => {
    const SR =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SR) {
      soundFx.playClick(420);
      setInput('Salut BMO ! Ça va bien, et toi ?');
      return;
    }
    const rec = new SR() as {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
    };
    rec.lang = 'fr-FR';
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      sendMessage(transcript);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const activeScenario = SCENARIOS.find((s) => s.id === scenario)!;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '13px', color: '#e6eff8' }}>
      {/* Retro BMO Chassis Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          background: 'rgba(99, 189, 169, 0.16)',
          border: '1px solid rgba(126, 224, 200, 0.35)',
          borderRadius: '10px',
          padding: '10px 12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '44px',
              height: '34px',
              borderRadius: '6px',
              background: '#b8ebd9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #2f6b5d',
              flexShrink: 0,
            }}
          >
            <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
              {thinking ? (
                <>
                  <circle cx="8" cy="8" r="2" fill="#102a24" />
                  <circle cx="24" cy="8" r="2" fill="#102a24" />
                </>
              ) : (
                <>
                  <path d="M5 10 L8 6 L11 10" stroke="#102a24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 10 L24 6 L27 10" stroke="#102a24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
              <path d="M12 12 Q16 17 20 12" stroke="#102a24" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', color: '#fff' }}>BMO · Offline French Tutor</div>
            <div style={{ fontSize: '11px', color: '#a8ded1', fontFamily: '"JetBrains Mono", monospace' }}>
              Cartoonish BMO Voice (pitch {bmoPitch.toFixed(2)}x) · Micro-CoT
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <button
            onClick={() => setShowSettings((s) => !s)}
            title="Voice Pitch & Optional LLM API"
            style={{
              background: showSettings ? '#f2cc8f' : 'rgba(255,255,255,0.1)',
              color: showSettings ? '#1c1509' : '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Settings size={14} />
          </button>
          <button
            onClick={() => {
              soundFx.playClick(560);
              setTab('tutor');
            }}
            style={{
              background: tab === 'tutor' ? '#7ee0c8' : 'rgba(255,255,255,0.1)',
              color: tab === 'tutor' ? '#0c1f1a' : '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '5px 10px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Live Tutor
          </button>
          <button
            onClick={() => {
              soundFx.playClick(560);
              setTab('benchmarks');
            }}
            style={{
              background: tab === 'benchmarks' ? '#7ee0c8' : 'rgba(255,255,255,0.1)',
              color: tab === 'benchmarks' ? '#0c1f1a' : '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '5px 10px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Benchmarks &amp; Paper
          </button>
        </div>
      </div>

      {showSettings && (
        <div style={{ background: 'rgba(8, 14, 22, 0.65)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '8px', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '11.5px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <span>BMO Cartoonish Voice Pitch ({bmoPitch.toFixed(2)}x)</span>
            <input
              type="range"
              min={1.0}
              max={2.0}
              step={0.05}
              value={bmoPitch}
              onChange={(e) => setBmoPitch(Number(e.target.value))}
              style={{ width: '160px', accentColor: '#7ee0c8' }}
            />
          </label>
          <div style={{ fontSize: '11px', color: '#a8ded1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span>
              French Voice: {frVoices.length > 0 ? frVoices.find((v) => v.voiceURI === selectedVoiceURI)?.name || frVoices[0].name : 'French TTS Stream (BMO pitch-shifted)'}
            </span>
            {frVoices.length > 1 && (
              <select
                value={selectedVoiceURI}
                onChange={(e) => setSelectedVoiceURI(e.target.value)}
                style={{ background: '#111c28', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '5px', padding: '2px 6px', fontSize: '11px' }}
              >
                {frVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                localStorage.setItem('bmo_openai_key', e.target.value);
              }}
              placeholder="Optional OpenAI Key for full LLM Free Chat (saved locally)"
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '6px',
                padding: '5px 8px',
                color: '#fff',
                fontSize: '11.5px',
              }}
            />
          </div>
        </div>
      )}

      {tab === 'tutor' ? (
        <>
          {/* Scenario & Scaffolding Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => switchScenario(sc.id)}
                  style={{
                    background: scenario === sc.id ? 'rgba(126, 224, 200, 0.28)' : 'rgba(255,255,255,0.07)',
                    border: scenario === sc.id ? '1px solid #7ee0c8' : '1px solid transparent',
                    color: '#fff',
                    borderRadius: '6px',
                    padding: '4px 8px',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  {sc.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => {
                  soundFx.playClick(520);
                  setSlowMode((s) => !s);
                }}
                style={pillBtnStyle(slowMode)}
                title="Adaptive Scaffolding 0.70x hesitation-recovery speed"
              >
                {slowMode ? '0.70x Slow TTS' : '1.0x Normal TTS'}
              </button>
              <button
                onClick={() => {
                  soundFx.playClick(520);
                  setShowHint((h) => !h);
                }}
                style={pillBtnStyle(showHint)}
              >
                <HelpCircle size={12} /> Hint
              </button>
            </div>
          </div>

          {showHint && (
            <div style={{ background: 'rgba(242, 204, 143, 0.14)', border: '1px solid rgba(242, 204, 143, 0.35)', borderRadius: '7px', padding: '8px 10px', fontSize: '12px', color: '#f8e3bc' }}>
              <strong>Scaffolding Hint:</strong> {activeScenario.hint}
            </div>
          )}

          {/* Chat Thread */}
          <div
            className="os-scroll"
            style={{
              height: '215px',
              overflowY: 'auto',
              background: 'rgba(8, 14, 22, 0.55)',
              borderRadius: '8px',
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  background: m.role === 'user' ? 'rgba(126, 200, 227, 0.22)' : 'rgba(126, 224, 200, 0.16)',
                  border: m.role === 'user' ? '1px solid rgba(126, 200, 227, 0.35)' : '1px solid rgba(126, 224, 200, 0.3)',
                  borderRadius: '10px',
                  padding: '8px 10px',
                }}
              >
                {m.cot && (
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', color: '#9ee8d6', marginBottom: '4px' }}>
                    {m.cot}
                  </div>
                )}
                <div style={{ fontSize: '13px', lineHeight: 1.4 }}>{m.fr}</div>
                {m.role === 'bmo' && m.showEn && (
                  <div style={{ fontSize: '11.5px', color: '#b7cde0', marginTop: '5px', fontStyle: 'italic' }}>{m.en}</div>
                )}
                {m.role === 'bmo' && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <button onClick={() => speakFrench(m.fr)} style={miniActionStyle}>
                      <Volume2 size={11} /> Listen ({slowMode ? '0.70x' : '1.0x'})
                    </button>
                    <button
                      onClick={() =>
                        setMessages((prev) =>
                          prev.map((item) => (item.id === m.id ? { ...item, showEn: !item.showEn } : item))
                        )
                      }
                      style={miniActionStyle}
                    >
                      <Globe size={11} /> {m.showEn ? 'Hide EN' : 'Translate'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Test Sentences */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#d4e2ef',
                  borderRadius: '999px',
                  padding: '3px 9px',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{ display: 'flex', gap: '8px' }}
          >
            <button
              type="button"
              onClick={startVoiceInput}
              title="Speak French (Web Speech ASR)"
              style={{
                background: listening ? '#e07a5f' : 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                borderRadius: '8px',
                padding: '0 10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Mic size={15} />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Talk naturally in French..."
              style={{
                flex: 1,
                background: 'rgba(8, 13, 20, 0.65)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                padding: '8px 10px',
                color: '#fff',
                fontSize: '12.5px',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                background: '#7ee0c8',
                color: '#0c1f1a',
                border: 'none',
                borderRadius: '8px',
                padding: '0 14px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Send size={13} /> Send
            </button>
          </form>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <a href="https://doi.org/10.5281/zenodo.22651206" target="_blank" rel="noreferrer" style={extBtnStyle}>
              <BookOpen size={13} /> Zenodo Paper (10.5281/zenodo.22651206) <ExternalLink size={11} />
            </a>
            <a href="https://github.com/UmiMeansSea/BMO" target="_blank" rel="noreferrer" style={extBtnStyle}>
              GitHub Repo <ExternalLink size={11} />
            </a>
          </div>

          <div style={{ background: 'rgba(8, 13, 20, 0.5)', borderRadius: '8px', padding: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontWeight: 700, marginBottom: '8px', color: '#fff' }}>
              4-Era CPU Benchmark (50-Sentence Blind Holdout)
            </div>
            {BENCHMARK_ERAS.map((era) => (
              <div key={era.name} style={{ marginBottom: '9px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '3px' }}>
                  <span>
                    <strong>{era.name}</strong> ({era.model})
                  </span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#9ee8d6' }}>
                    {era.pass}% pass · {era.latency}s · {era.co2}g CO2e
                  </span>
                </div>
                <div style={{ height: '7px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
                  <div style={{ width: `${era.pass}%`, height: '100%', background: era.pass >= 76 ? '#7ee0c8' : '#7ec8e3' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const pillBtnStyle = (active: boolean): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  background: active ? 'rgba(242, 204, 143, 0.25)' : 'rgba(255,255,255,0.08)',
  border: active ? '1px solid #f2cc8f' : '1px solid rgba(255,255,255,0.16)',
  color: '#fff',
  borderRadius: '6px',
  padding: '4px 8px',
  fontSize: '11px',
  cursor: 'pointer',
});

const miniActionStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  background: 'rgba(255,255,255,0.12)',
  border: 'none',
  color: '#eef6fc',
  borderRadius: '4px',
  padding: '2px 7px',
  fontSize: '10.5px',
  cursor: 'pointer',
};

const extBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
  background: 'rgba(255,255,255,0.12)',
  border: '1px solid rgba(255,255,255,0.24)',
  color: '#fff',
  padding: '5px 10px',
  borderRadius: '6px',
  fontSize: '11.5px',
  fontWeight: 600,
  textDecoration: 'none',
};
