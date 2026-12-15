/**
 * Prononce un texte en anglais à l'aide de la Web Speech API du navigateur.
 */
export function speakWord(text: string, lang: string = 'en-US'): void {
  if (!('speechSynthesis' in window)) {
    console.warn("La synthèse vocale n'est pas supportée par ce navigateur.");
    return;
  }

  // Annule la parole en cours pour éviter les chevauchements
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9; // Vitesse légèrement réduite pour une meilleure clarté

  window.speechSynthesis.speak(utterance);
}