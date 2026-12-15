import { TextToSpeech, QueueStrategy } from '@capacitor-community/text-to-speech';
import { isNative } from '../native/platform';

let defaultAccent = 'en-US';

/** Change l'accent utilisé par défaut (en-GB à Londres, en-AU à Sydney…). */
export function setAccent(lang: string): void {
  defaultAccent = lang;
}

export const getAccent = (): string => defaultAccent;

/**
 * Prononce un texte en anglais.
 * - Dans l'appli : voix native du téléphone (fiable sur Android, contrairement à la WebView)
 * - Sur le web : synthèse vocale du navigateur
 */
export function speak(text: string, options: { slow?: boolean; lang?: string } = {}): void {
  const lang = options.lang ?? defaultAccent;

  if (isNative) {
    TextToSpeech.speak({
      text,
      lang,
      rate: options.slow ? 0.6 : 0.9,
      queueStrategy: QueueStrategy.Flush,
    }).catch(() => {
      // accent indisponible sur ce téléphone : on retente en anglais américain
      if (lang !== 'en-US') TextToSpeech.speak({ text, lang: 'en-US', rate: options.slow ? 0.6 : 0.9 }).catch(() => {});
    });
    return;
  }

  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = options.slow ? 0.6 : 0.9;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-') === lang);
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}
