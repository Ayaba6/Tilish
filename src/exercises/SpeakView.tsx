import React, { useEffect, useState } from 'react';
import { Mic, Square } from 'lucide-react';
import type { SpeakExercise } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle, SpeakerButton, SpeechBubble } from '../components/ui';
import { listen, pauseSpeaking, stopListening, VoiceError } from '../native/voice';
import { bestSpeechMatch, speechWords } from '../engine/speechMatch';
import { SPEAK_SKIP } from '../engine/exercises';
import { getAccent, speak } from '../utils/speech';

const MESSAGES: Record<VoiceError['reason'], string> = {
  denied: 'Autorise le micro pour jouer à l’oral (paramètres du téléphone ou du navigateur).',
  unavailable: 'La reconnaissance vocale n’est pas disponible sur cet appareil.',
  nothing: 'Je n’ai rien entendu. Appuie sur le micro et parle bien fort !',
};

/** Parle ! : dire la phrase à voix haute */
export const SpeakView: React.FC<ExerciseProps<SpeakExercise>> = ({ ex, value, onChange, status }) => {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    speak(ex.npc ? ex.npc.line : ex.text);
  }, [ex.key, ex.npc, ex.text]);

  const words = ex.text.split(/\s+/);
  const heard = value && value !== SPEAK_SKIP ? bestSpeechMatch(ex.text, value.split('\n')) : null;
  // Correspondance mot affiché → mot normalisé (pour colorer les mots entendus)
  const okByWord = (() => {
    if (!heard) return null;
    let k = 0;
    return words.map((w) => {
      const n = speechWords(w).length;
      const ok = heard.ok.slice(k, k + n).every(Boolean) && n > 0;
      k += n;
      return ok;
    });
  })();

  const record = async () => {
    if (listening) {
      stopListening();
      return;
    }
    setError(null);
    setListening(true);
    try {
      const alternatives = await listen(getAccent());
      onChange(alternatives.join('\n'));
    } catch (e) {
      setError(MESSAGES[e instanceof VoiceError ? e.reason : 'nothing']);
    } finally {
      setListening(false);
    }
  };

  const skip = () => {
    pauseSpeaking();
    onChange(SPEAK_SKIP);
  };

  return (
    <div>
      <ExerciseTitle badge="🎤 Parle !">{ex.npc ? `Réponds à ${ex.npc.character} à voix haute` : 'Dis cette phrase à voix haute'}</ExerciseTitle>

      {ex.npc && (
        <SpeechBubble emoji={ex.npc.emoji}>
          <div className="flex items-start gap-2">
            <span className="flex-1 text-lg">{ex.npc.line}</span>
            <SpeakerButton text={ex.npc.line} />
          </div>
        </SpeechBubble>
      )}

      <div className="rounded-2xl border-2 border-slate-200 p-4 mb-6">
        <div className="flex items-start gap-3">
          <SpeakerButton text={ex.text} withSlow />
          <div className="flex-1">
            <p className="text-xl font-black leading-snug">
              {words.map((w, i) => (
                <span
                  key={i}
                  className={okByWord ? (okByWord[i] ? 'text-emerald-600' : 'text-slate-300') : 'text-slate-800'}
                >
                  {w}{' '}
                </span>
              ))}
            </p>
            {!ex.npc && <p className="text-sm font-semibold text-slate-400 mt-1">{ex.fr}</p>}
          </div>
        </div>
      </div>

      {value === SPEAK_SKIP ? (
        <p className="text-center font-bold text-slate-500">
          D’accord ! Pas d’exercice oral pendant 15 minutes. Appuie sur « Vérifier » pour continuer.
        </p>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={record}
            disabled={status !== 'idle'}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-white border-b-[6px] cursor-pointer transition
              ${listening ? 'bg-rose-500 border-rose-700 animate-pulse' : 'bg-sky-500 border-sky-700 active:translate-y-1 active:border-b-2'}
              disabled:opacity-50`}
            title={listening ? 'Arrêter' : 'Parler'}
          >
            {listening ? <Square className="w-10 h-10 fill-white" /> : <Mic className="w-12 h-12" />}
          </button>
          <p className="text-sm font-bold text-slate-500 text-center min-h-5">
            {listening
              ? 'Je t’écoute…'
              : error ?? (heard ? `On a entendu : « ${heard.heard} »` : 'Appuie sur le micro et parle')}
          </p>
          {status === 'idle' && (
            <button onClick={skip} className="text-xs font-bold text-slate-400 underline cursor-pointer">
              Je ne peux pas parler maintenant
            </button>
          )}
        </div>
      )}
    </div>
  );
};
