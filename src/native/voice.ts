import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { isNative } from './platform';

/**
 * Reconnaissance vocale pour l'exercice « Parle ! ».
 * - Dans l'appli Android : reconnaissance vocale du téléphone
 * - Sur le web : API du navigateur (Chrome, Edge, Safari)
 */

interface WebRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type WebRecognitionCtor = new () => WebRecognition;

const WebSpeech = (): WebRecognitionCtor | undefined => {
  const w = window as unknown as { SpeechRecognition?: WebRecognitionCtor; webkitSpeechRecognition?: WebRecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

const OFF_KEY = 'tilish-speak-off-until';
const OFF_MS = 15 * 60 * 1000;

/** Le joueur peut-il faire des exercices oraux maintenant ? */
export function canSpeak(): boolean {
  if (Number(localStorage.getItem(OFF_KEY) ?? 0) > Date.now()) return false;
  return isNative || !!WebSpeech();
}

/** « Je ne peux pas parler maintenant » : plus d'exercices oraux pendant 15 minutes. */
export function pauseSpeaking(): void {
  localStorage.setItem(OFF_KEY, String(Date.now() + OFF_MS));
}

export class VoiceError extends Error {
  reason: 'denied' | 'unavailable' | 'nothing';
  constructor(reason: 'denied' | 'unavailable' | 'nothing') {
    super(reason);
    this.reason = reason;
  }
}

let current: WebRecognition | null = null;

/** Écoute le joueur et renvoie ce qui a été compris (plusieurs propositions possibles). */
export async function listen(lang: string): Promise<string[]> {
  if (isNative) {
    const { available } = await SpeechRecognition.available();
    if (!available) throw new VoiceError('unavailable');
    let perm = await SpeechRecognition.checkPermissions();
    if (perm.speechRecognition !== 'granted') perm = await SpeechRecognition.requestPermissions();
    if (perm.speechRecognition !== 'granted') throw new VoiceError('denied');
    try {
      const { matches } = await SpeechRecognition.start({ language: lang, maxResults: 5, popup: false, partialResults: false });
      if (!matches?.length) throw new VoiceError('nothing');
      return matches;
    } catch (e) {
      if (e instanceof VoiceError) throw e;
      throw new VoiceError('nothing');
    }
  }

  const Ctor = WebSpeech();
  if (!Ctor) throw new VoiceError('unavailable');
  return new Promise((resolve, reject) => {
    const rec = new Ctor();
    current = rec;
    rec.lang = lang;
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 5;
    let done = false;
    rec.onresult = (e) => {
      done = true;
      const first = e.results[0];
      resolve(Array.from({ length: first.length }, (_, i) => first[i].transcript));
    };
    rec.onerror = (e) => {
      done = true;
      reject(new VoiceError(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'denied' : 'nothing'));
    };
    rec.onend = () => {
      current = null;
      if (!done) reject(new VoiceError('nothing'));
    };
    rec.start();
  });
}

/** Arrête l'écoute en cours (le résultat arrive quand même). */
export function stopListening(): void {
  if (isNative) SpeechRecognition.stop().catch(() => {});
  else current?.stop();
}
