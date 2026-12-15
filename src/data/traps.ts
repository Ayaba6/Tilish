import type { Trap } from '../types';

/**
 * Les pièges des francophones : faux amis et erreurs typiques, avec une explication en français.
 * Chaque ville a les siens (ils apparaissent dans ses leçons et dans le mode « Pièges » de la révision).
 */

const ff = (id: string, en: string, real: string, trap: string, tip: string): Trap => ({
  kind: 'falsefriend', id, en, real, trap, tip,
});
const mk = (id: string, fr: string, right: string, wrong: string, tip: string): Trap => ({
  kind: 'mistake', id, fr, right, wrong, tip,
});

export const TRAPS_BY_CITY: Record<string, Trap[]> = {
  london: [
    ff('library', 'Library', 'Bibliothèque', 'Librairie', 'Une librairie se dit « bookshop ».'),
    ff('journey', 'Journey', 'Trajet, voyage', 'Journée', 'Une journée se dit « a day ».'),
    ff('coin', 'Coin', 'Pièce de monnaie', 'Coin (d’une rue)', 'Le coin de la rue se dit « the corner ».'),
    ff('location', 'Location', 'Emplacement, lieu', 'Location (d’un appartement)', 'Louer se dit « to rent ».'),
    mk('age', 'J’ai 20 ans.', 'I am 20 years old.', 'I have 20 years.', 'En anglais, on « est » son âge : I am… years old.'),
    mk('agree', 'Je suis d’accord.', 'I agree.', 'I am agree.', '« Agree » est un verbe : pas besoin de « am ».'),
    mk('call', 'Je m’appelle Tom.', 'My name is Tom.', 'I call me Tom.', 'On dit « My name is… » ou « I’m… ».'),
  ],
  newyork: [
    ff('actually', 'Actually', 'En fait', 'Actuellement', 'Actuellement se dit « currently » ou « at the moment ».'),
    ff('eventually', 'Eventually', 'Finalement, au bout du compte', 'Éventuellement', 'Éventuellement se dit « possibly » ou « maybe ».'),
    ff('store', 'Store', 'Magasin', 'Store (de fenêtre)', 'Un store de fenêtre se dit « a blind ».'),
    ff('large', 'Large', 'Grand', 'Large', 'Large (en largeur) se dit « wide ».'),
    mk('hungry', 'J’ai faim.', 'I am hungry.', 'I have hunger.', 'Faim, soif, froid, chaud : en anglais on « est » (hungry, thirsty, cold, hot).'),
    mk('depends', 'Ça dépend du prix.', 'It depends on the price.', 'It depends of the price.', 'Après « depend », on utilise « on ».'),
    mk('howmuch', 'Combien ça coûte ?', 'How much is it?', 'How much it costs?', 'Dans une question, on inverse : « How much is it? » ou « How much does it cost? ».'),
  ],
  sydney: [
    ff('sensible', 'Sensible', 'Raisonnable', 'Sensible', 'Sensible (émotif) se dit « sensitive ».'),
    ff('sympathetic', 'Sympathetic', 'Compatissant', 'Sympathique', 'Sympa se dit « nice » ou « friendly ».'),
    ff('deception', 'Deception', 'Tromperie', 'Déception', 'Une déception se dit « a disappointment ».'),
    ff('rest', 'To rest', 'Se reposer', 'Rester', 'Rester se dit « to stay ».'),
    mk('cold', 'J’ai froid.', 'I am cold.', 'I have cold.', 'On « est » froid : I am cold. (« I have a cold » = j’ai un rhume !)'),
    mk('raining', 'Il pleut en ce moment.', 'It is raining now.', 'It rains now.', 'Pour une action en cours, on utilise « be + -ing ».'),
    mk('beach', 'Je suis allé à la plage hier.', 'I went to the beach yesterday.', 'I have been to the beach yesterday.', 'Avec un moment passé précis (yesterday, last week), on utilise le prétérit.'),
  ],
  dublin: [
    ff('parents', 'Parents', 'Le père et la mère', 'La famille (cousins, oncles…)', 'La famille au sens large se dit « relatives ».'),
    ff('attend', 'To attend', 'Assister à', 'Attendre', 'Attendre se dit « to wait (for) ».'),
    ff('assist', 'To assist', 'Aider', 'Assister à', 'Assister à un concert se dit « to attend a concert ».'),
    ff('lecture', 'Lecture', 'Cours magistral, conférence', 'Lecture', 'La lecture se dit « reading ».'),
    mk('older', 'Ma sœur est plus âgée que moi.', 'My sister is older than me.', 'My sister is more old than me.', 'Pour un adjectif court, on ajoute « -er » : older, taller, bigger.'),
    mk('likeplaying', 'J’aime jouer au football.', 'I like playing football.', 'I like play football.', 'Après « like », on met le verbe en « -ing » (ou « to play »).'),
    mk('people', 'Les gens sont sympas.', 'People are nice.', 'People is nice.', '« People » est toujours au pluriel : people are.'),
  ],
  toronto: [
    ff('demand', 'To demand', 'Exiger', 'Demander', 'Demander se dit « to ask ».'),
    ff('achieve', 'To achieve', 'Réussir, accomplir', 'Achever', 'Achever (finir) se dit « to finish ».'),
    ff('agenda', 'Agenda', 'Ordre du jour', 'Agenda', 'Un agenda se dit « a diary » ou « a planner ».'),
    ff('delay', 'Delay', 'Retard', 'Délai', 'Un délai se dit « a deadline » ou « a time limit ».'),
    mk('since', 'Je travaille ici depuis deux ans.', 'I have worked here for two years.', 'I work here since two years.', 'Pour une durée qui continue : « have + participe » et « for » (durée).'),
    mk('explain', 'Peux-tu m’expliquer ?', 'Can you explain it to me?', 'Can you explain me?', 'On explique quelque chose « à » quelqu’un : explain it to me.'),
    mk('mistake', 'J’ai fait une erreur.', 'I made a mistake.', 'I did a mistake.', 'On dit « make a mistake », pas « do ».'),
  ],
  sanfrancisco: [
    ff('physician', 'Physician', 'Médecin', 'Physicien', 'Un physicien se dit « a physicist ».'),
    ff('injury', 'Injury', 'Blessure', 'Injure', 'Une injure se dit « an insult ».'),
    ff('excited', 'Excited', 'Impatient, enthousiaste', 'Excité', '« I’m so excited! » = j’ai tellement hâte !'),
    ff('preservative', 'Preservative', 'Conservateur (alimentaire)', 'Préservatif', 'Attention à celui-là ! Un préservatif se dit « a condom ».'),
    mk('headache', 'J’ai mal à la tête.', 'I have a headache.', 'I have pain at the head.', 'On utilise « -ache » : headache, toothache, stomachache.'),
    mk('interested', 'Je m’intéresse à la technologie.', 'I am interested in technology.', 'I am interesting in technology.', '« Interested » = intéressé ; « interesting » = intéressant.'),
    mk('bored', 'Je m’ennuie.', 'I am bored.', 'I am boring.', '« I’m boring » veut dire « je suis ennuyeux » !'),
  ],
  capetown: [
    ff('cave', 'Cave', 'Grotte', 'Cave', 'Une cave se dit « a cellar » ou « a basement ».'),
    ff('rude', 'Rude', 'Impoli', 'Rude', 'Rude (difficile) se dit « tough » ou « harsh ».'),
    ff('gentle', 'Gentle', 'Doux', 'Gentil', 'Gentil se dit « kind » ou « nice ».'),
    ff('pretend', 'To pretend', 'Faire semblant', 'Prétendre', 'Prétendre (affirmer) se dit « to claim ».'),
    mk('saw', 'J’ai vu un lion hier.', 'I saw a lion yesterday.', 'I have seen a lion yesterday.', 'Avec « yesterday », on utilise le prétérit : I saw.'),
    mk('didntgo', 'Je ne suis pas allé à la plage.', 'I didn’t go to the beach.', 'I didn’t went to the beach.', 'Après « didn’t », le verbe reste à la base : didn’t go.'),
    mk('during', 'Nous sommes restés trois jours.', 'We stayed for three days.', 'We stayed during three days.', 'Pour une durée chiffrée, on utilise « for ».'),
  ],
};

export const ALL_TRAPS: Trap[] = Object.values(TRAPS_BY_CITY).flat();
export const trapStatId = (trap: Trap) => `trap:${trap.id}`;
