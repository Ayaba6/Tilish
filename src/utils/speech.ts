let defaultAccent = 'en-US';

/** Change l'accent utilisé par défaut (en-GB à Londres, en-AU à Sydney…). */
export function setAccent(lang: string): void {
  defaultAccent = lang;
}

/**
 * Prononce un texte en anglais avec la synthèse vocale du navigateur.
 */
export function speak(text: string, options: { slow?: boolean; lang?: string } = {}): void {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const lang = options.lang ?? defaultAccent;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = options.slow ? 0.6 : 0.9;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-') === lang);
  if (voice) utterance.voice = voice;

  window.speechSynthesis.speak(utterance);
}
