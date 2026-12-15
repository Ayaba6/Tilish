/**
 * Le guide de survie : des phrases toutes prêtes pour le voyage.
 * Les urgences sont toujours disponibles ; les autres rubriques se débloquent en arrivant dans la ville.
 */

export interface GuidePhrase {
  en: string;
  fr: string;
}

export interface GuideSection {
  id: string;
  title: string;
  emoji: string;
  /** Ville qui débloque la rubrique (absent = toujours disponible) */
  cityId?: string;
  phrases: GuidePhrase[];
}

const p = (en: string, fr: string): GuidePhrase => ({ en, fr });

export const GUIDE: GuideSection[] = [
  {
    id: 'emergency',
    title: 'Urgences',
    emoji: '🆘',
    phrases: [
      p('Help!', 'Au secours !'),
      p('Please call the police.', 'Appelez la police, s’il vous plaît.'),
      p('I need a doctor.', 'J’ai besoin d’un médecin.'),
      p('Call an ambulance!', 'Appelez une ambulance !'),
      p('I’m lost.', 'Je suis perdu(e).'),
      p('I lost my passport.', 'J’ai perdu mon passeport.'),
      p('Someone stole my bag.', 'On m’a volé mon sac.'),
      p('Where is the nearest hospital?', 'Où est l’hôpital le plus proche ?'),
      p('I don’t understand.', 'Je ne comprends pas.'),
      p('Can you speak more slowly, please?', 'Pouvez-vous parler plus lentement, s’il vous plaît ?'),
      p('Do you speak French?', 'Parlez-vous français ?'),
    ],
  },
  {
    id: 'airport',
    title: 'À l’aéroport',
    emoji: '✈️',
    cityId: 'london',
    phrases: [
      p('Here is my passport.', 'Voici mon passeport.'),
      p('I’m here on holiday.', 'Je suis ici en vacances.'),
      p('I’m staying for two weeks.', 'Je reste deux semaines.'),
      p('Where is the baggage claim?', 'Où est la récupération des bagages ?'),
      p('My suitcase is missing.', 'Ma valise a disparu.'),
      p('Which gate is it?', 'C’est quelle porte d’embarquement ?'),
      p('Is the flight delayed?', 'Le vol est-il retardé ?'),
      p('Where can I change money?', 'Où puis-je changer de l’argent ?'),
    ],
  },
  {
    id: 'transport',
    title: 'Taxi et transports',
    emoji: '🚕',
    cityId: 'london',
    phrases: [
      p('To this address, please.', 'À cette adresse, s’il vous plaît.'),
      p('How much is it to the city centre?', 'Combien ça coûte jusqu’au centre-ville ?'),
      p('A single ticket, please.', 'Un aller simple, s’il vous plaît.'),
      p('A return ticket, please.', 'Un aller-retour, s’il vous plaît.'),
      p('Does this bus go to the station?', 'Ce bus va-t-il à la gare ?'),
      p('Where do I get off?', 'Où dois-je descendre ?'),
      p('Can you stop here, please?', 'Pouvez-vous vous arrêter ici, s’il vous plaît ?'),
    ],
  },
  {
    id: 'restaurant',
    title: 'Restaurant et café',
    emoji: '🍔',
    cityId: 'newyork',
    phrases: [
      p('A table for two, please.', 'Une table pour deux, s’il vous plaît.'),
      p('Can I see the menu, please?', 'Je peux voir la carte, s’il vous plaît ?'),
      p('I would like the chicken, please.', 'Je voudrais le poulet, s’il vous plaît.'),
      p('I’m vegetarian.', 'Je suis végétarien(ne).'),
      p('I’m allergic to nuts.', 'Je suis allergique aux fruits à coque.'),
      p('Can I have some water, please?', 'Je peux avoir de l’eau, s’il vous plaît ?'),
      p('Can I have the bill, please?', 'L’addition, s’il vous plaît.'),
      p('To take away, please.', 'À emporter, s’il vous plaît.'),
    ],
  },
  {
    id: 'shopping',
    title: 'Dans les magasins',
    emoji: '🛍️',
    cityId: 'newyork',
    phrases: [
      p('How much is this?', 'Combien ça coûte ?'),
      p('Can I pay by card?', 'Je peux payer par carte ?'),
      p('Do you have a smaller size?', 'Vous avez une taille plus petite ?'),
      p('Can I try it on?', 'Je peux l’essayer ?'),
      p('I’m just looking, thank you.', 'Je regarde seulement, merci.'),
      p('I’ll take it.', 'Je le prends.'),
    ],
  },
  {
    id: 'directions',
    title: 'Demander son chemin',
    emoji: '🧭',
    cityId: 'newyork',
    phrases: [
      p('Excuse me, where is the subway?', 'Excusez-moi, où est le métro ?'),
      p('Is it far from here?', 'C’est loin d’ici ?'),
      p('Can you show me on the map?', 'Pouvez-vous me montrer sur la carte ?'),
      p('Go straight on, then turn left.', 'Allez tout droit, puis tournez à gauche.'),
      p('It’s on the right.', 'C’est sur la droite.'),
      p('It’s next to the bank.', 'C’est à côté de la banque.'),
    ],
  },
  {
    id: 'hotel',
    title: 'À l’hôtel',
    emoji: '🏨',
    cityId: 'sydney',
    phrases: [
      p('I have a reservation.', 'J’ai une réservation.'),
      p('My name is…', 'Je m’appelle…'),
      p('What time is breakfast?', 'À quelle heure est le petit-déjeuner ?'),
      p('What’s the Wi-Fi password?', 'Quel est le mot de passe du Wi-Fi ?'),
      p('The shower doesn’t work.', 'La douche ne marche pas.'),
      p('Can I leave my luggage here?', 'Je peux laisser mes bagages ici ?'),
      p('What time is check-out?', 'À quelle heure faut-il libérer la chambre ?'),
    ],
  },
  {
    id: 'beach',
    title: 'Plage et activités',
    emoji: '🏖️',
    cityId: 'sydney',
    phrases: [
      p('Is it safe to swim here?', 'On peut se baigner sans danger ici ?'),
      p('Can I rent a surfboard?', 'Je peux louer une planche de surf ?'),
      p('How much is it per hour?', 'Combien ça coûte de l’heure ?'),
      p('What time does it open?', 'À quelle heure ça ouvre ?'),
      p('Can you take a photo of us?', 'Pouvez-vous nous prendre en photo ?'),
    ],
  },
  {
    id: 'smalltalk',
    title: 'Faire connaissance',
    emoji: '💬',
    cityId: 'dublin',
    phrases: [
      p('Where are you from?', 'D’où viens-tu ?'),
      p('I’m from France.', 'Je viens de France.'),
      p('What do you do?', 'Qu’est-ce que tu fais dans la vie ?'),
      p('Nice to meet you!', 'Enchanté(e) !'),
      p('Can I have your number?', 'Je peux avoir ton numéro ?'),
      p('Do you want to grab a drink?', 'Tu veux aller boire un verre ?'),
      p('It was great to meet you.', 'J’ai été ravi(e) de te rencontrer.'),
    ],
  },
  {
    id: 'phone',
    title: 'Téléphone et internet',
    emoji: '📱',
    cityId: 'toronto',
    phrases: [
      p('Where can I buy a SIM card?', 'Où puis-je acheter une carte SIM ?'),
      p('Is there Wi-Fi here?', 'Il y a du Wi-Fi ici ?'),
      p('Can I charge my phone?', 'Je peux recharger mon téléphone ?'),
      p('My battery is dead.', 'Ma batterie est vide.'),
      p('Can you send me the address?', 'Tu peux m’envoyer l’adresse ?'),
    ],
  },
  {
    id: 'work',
    title: 'Au travail',
    emoji: '💼',
    cityId: 'toronto',
    phrases: [
      p('Nice to meet you, I’m the new intern.', 'Enchanté(e), je suis le/la nouveau/nouvelle stagiaire.'),
      p('Could you repeat that, please?', 'Pourriez-vous répéter, s’il vous plaît ?'),
      p('I’ll send you an email.', 'Je vous enverrai un e-mail.'),
      p('When is the deadline?', 'Quelle est la date limite ?'),
      p('Sorry, I’m running late.', 'Désolé(e), je suis en retard.'),
    ],
  },
  {
    id: 'pharmacy',
    title: 'Pharmacie et médecin',
    emoji: '💊',
    cityId: 'sanfrancisco',
    phrases: [
      p('I don’t feel well.', 'Je ne me sens pas bien.'),
      p('I have a headache.', 'J’ai mal à la tête.'),
      p('I have a fever.', 'J’ai de la fièvre.'),
      p('It hurts here.', 'J’ai mal ici.'),
      p('Do I need a prescription?', 'Faut-il une ordonnance ?'),
      p('I have travel insurance.', 'J’ai une assurance voyage.'),
    ],
  },
  {
    id: 'excursion',
    title: 'Excursions et nature',
    emoji: '📸',
    cityId: 'capetown',
    phrases: [
      p('How long is the tour?', 'Combien de temps dure la visite ?'),
      p('What time do we leave?', 'À quelle heure part-on ?'),
      p('Is lunch included?', 'Le déjeuner est-il compris ?'),
      p('Can we see the animals up close?', 'Peut-on voir les animaux de près ?'),
      p('What a beautiful view!', 'Quelle belle vue !'),
      p('Thank you for everything!', 'Merci pour tout !'),
    ],
  },
];
