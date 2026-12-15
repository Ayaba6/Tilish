import type { City, PathNode, Sentence, Word } from '../types';

const w = (id: string, en: string, fr: string, emoji: string): Word => ({ id, en, fr, emoji });
const s = (en: string, fr: string, blank?: string): Sentence => ({ en, fr, blank });

/**
 * Le voyage : chaque ville est une étape avec ses leçons, puis un défi (dialogue) pour obtenir le tampon.
 * Pour ajouter une ville, il suffit d'ajouter un objet à cette liste.
 */
export const CITIES: City[] = [
  {
    id: 'london',
    name: 'Londres',
    country: 'Royaume-Uni',
    flag: '🇬🇧',
    cefr: 'A1',
    accent: 'en-GB',
    color: '#e11d48',
    colorDark: '#9f1239',
    intro: 'Tu viens d’atterrir à Londres. Ton aventure commence ici !',
    lessons: [
      {
        id: 'lon-1',
        title: 'Dire bonjour',
        emoji: '👋',
        words: [
          w('hello', 'Hello', 'Bonjour', '👋'),
          w('goodbye', 'Goodbye', 'Au revoir', '🚶'),
          w('please', 'Please', 'S’il te plaît', '🙏'),
          w('thanks', 'Thank you', 'Merci', '💐'),
          w('yes', 'Yes', 'Oui', '✅'),
          w('no', 'No', 'Non', '❌'),
        ],
        sentences: [
          s('Hello, I am Tom.', 'Bonjour, je suis Tom.', 'Hello'),
          s('Thank you very much.', 'Merci beaucoup.', 'much'),
          s('Yes, please.', 'Oui, s’il te plaît.'),
        ],
      },
      {
        id: 'lon-2',
        title: 'Me présenter',
        emoji: '🙋',
        words: [
          w('name', 'Name', 'Nom', '📛'),
          w('friend', 'Friend', 'Ami', '🤝'),
          w('man', 'Man', 'Homme', '👨'),
          w('woman', 'Woman', 'Femme', '👩'),
          w('boy', 'Boy', 'Garçon', '👦'),
          w('girl', 'Girl', 'Fille', '👧'),
        ],
        sentences: [
          s('My name is Anna.', 'Je m’appelle Anna.', 'name'),
          s('He is my friend.', 'C’est mon ami.', 'friend'),
          s('I am a girl.', 'Je suis une fille.'),
        ],
      },
      {
        id: 'lon-3',
        title: 'À l’aéroport',
        emoji: '🛫',
        words: [
          w('plane', 'Plane', 'Avion', '✈️'),
          w('suitcase', 'Suitcase', 'Valise', '🧳'),
          w('ticket', 'Ticket', 'Billet', '🎫'),
          w('passport', 'Passport', 'Passeport', '🛂'),
          w('taxi', 'Taxi', 'Taxi', '🚕'),
          w('map', 'Map', 'Carte', '🗺️'),
        ],
        sentences: [
          s('Where is my suitcase?', 'Où est ma valise ?', 'suitcase'),
          s('I have a ticket.', 'J’ai un billet.', 'ticket'),
          s('The taxi is here.', 'Le taxi est ici.'),
        ],
      },
      {
        id: 'lon-4',
        title: 'Les nombres',
        emoji: '🔢',
        words: [
          w('one', 'One', 'Un', '1️⃣'),
          w('two', 'Two', 'Deux', '2️⃣'),
          w('three', 'Three', 'Trois', '3️⃣'),
          w('four', 'Four', 'Quatre', '4️⃣'),
          w('five', 'Five', 'Cinq', '5️⃣'),
          w('ten', 'Ten', 'Dix', '🔟'),
        ],
        sentences: [
          s('I have two bags.', 'J’ai deux sacs.', 'two'),
          s('We are five friends.', 'Nous sommes cinq amis.', 'five'),
          s('Ten pounds, please.', 'Dix livres, s’il vous plaît.'),
        ],
      },
    ],
    boss: {
      id: 'lon-boss',
      character: 'Mr. Brown',
      emoji: '👮‍♂️',
      situation: 'Le contrôle des passeports',
      turns: [
        {
          npc: 'Hello! Your passport, please.',
          npcFr: 'Bonjour ! Votre passeport, s’il vous plaît.',
          replies: ['Here you are.', 'I am a taxi.', 'Goodbye, ten.'],
        },
        {
          npc: 'What is your name?',
          npcFr: 'Comment vous appelez-vous ?',
          replies: ['My name is {name}.', 'I have a suitcase.', 'Yes, please.'],
        },
        {
          npc: 'Why are you in London?',
          npcFr: 'Pourquoi êtes-vous à Londres ?',
          replies: ['To learn English!', 'Ten tickets.', 'No, thank you.'],
        },
        {
          npc: 'Welcome to London! Goodbye.',
          npcFr: 'Bienvenue à Londres ! Au revoir.',
          replies: ['Thank you! Goodbye.', 'Where is my name?', 'I am five.'],
        },
      ],
    },
  },
  {
    id: 'newyork',
    name: 'New York',
    country: 'États-Unis',
    flag: '🇺🇸',
    cefr: 'A1',
    accent: 'en-US',
    color: '#2563eb',
    colorDark: '#1e40af',
    intro: 'Direction New York, la ville qui ne dort jamais !',
    lessons: [
      {
        id: 'ny-1',
        title: 'Au café',
        emoji: '☕',
        words: [
          w('coffee', 'Coffee', 'Café', '☕'),
          w('tea', 'Tea', 'Thé', '🍵'),
          w('water', 'Water', 'Eau', '💧'),
          w('bread', 'Bread', 'Pain', '🍞'),
          w('cake', 'Cake', 'Gâteau', '🍰'),
          w('milk', 'Milk', 'Lait', '🥛'),
        ],
        sentences: [
          s('A coffee, please.', 'Un café, s’il vous plaît.', 'coffee'),
          s('I would like some water.', 'Je voudrais de l’eau.', 'water'),
          s('The cake is good.', 'Le gâteau est bon.'),
        ],
      },
      {
        id: 'ny-2',
        title: 'Dans la rue',
        emoji: '🚦',
        words: [
          w('street', 'Street', 'Rue', '🛣️'),
          w('bus', 'Bus', 'Bus', '🚌'),
          w('bank', 'Bank', 'Banque', '🏦'),
          w('hotel', 'Hotel', 'Hôtel', '🏨'),
          w('left', 'Left', 'Gauche', '⬅️'),
          w('right', 'Right', 'Droite', '➡️'),
        ],
        sentences: [
          s('Where is the hotel?', 'Où est l’hôtel ?', 'hotel'),
          s('Turn left at the bank.', 'Tournez à gauche à la banque.', 'left'),
          s('The bus is on the right.', 'Le bus est à droite.'),
        ],
      },
      {
        id: 'ny-3',
        title: 'Shopping',
        emoji: '🛍️',
        words: [
          w('shirt', 'Shirt', 'Chemise', '👕'),
          w('shoes', 'Shoes', 'Chaussures', '👟'),
          w('cap', 'Cap', 'Casquette', '🧢'),
          w('money', 'Money', 'Argent', '💵'),
          w('shop', 'Shop', 'Magasin', '🏬'),
          w('cheap', 'Cheap', 'Pas cher', '🏷️'),
        ],
        sentences: [
          s('I like these shoes.', 'J’aime ces chaussures.', 'shoes'),
          s('This shop is cheap.', 'Ce magasin n’est pas cher.', 'cheap'),
          s('How much is it?', 'C’est combien ?'),
        ],
      },
    ],
    boss: {
      id: 'ny-boss',
      character: 'Jenny',
      emoji: '👩‍🍳',
      situation: 'Commander au diner',
      turns: [
        {
          npc: 'Hi! What would you like?',
          npcFr: 'Salut ! Qu’est-ce que vous voulez ?',
          replies: ['A coffee, please.', 'Turn left.', 'I am a bank.'],
        },
        {
          npc: 'Do you want milk?',
          npcFr: 'Vous voulez du lait ?',
          replies: ['Yes, please.', 'Where is the hotel?', 'Ten shoes.'],
        },
        {
          npc: 'Anything else?',
          npcFr: 'Autre chose ?',
          replies: ['A cake, please.', 'My name is street.', 'Goodbye, bus.'],
        },
        {
          npc: 'That’s eight dollars.',
          npcFr: 'Ça fait huit dollars.',
          replies: ['Here you are. Thank you!', 'I like left.', 'No, I am a coffee.'],
        },
      ],
    },
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australie',
    flag: '🇦🇺',
    cefr: 'A2',
    accent: 'en-AU',
    color: '#f59e0b',
    colorDark: '#b45309',
    intro: 'Cap sur Sydney : soleil, plage et kangourous !',
    lessons: [
      {
        id: 'syd-1',
        title: 'À la plage',
        emoji: '🏖️',
        words: [
          w('beach', 'Beach', 'Plage', '🏖️'),
          w('sun', 'Sun', 'Soleil', '☀️'),
          w('sea', 'Sea', 'Mer', '🌊'),
          w('shark', 'Shark', 'Requin', '🦈'),
          w('kangaroo', 'Kangaroo', 'Kangourou', '🦘'),
          w('hot', 'Hot', 'Chaud', '🔥'),
        ],
        sentences: [
          s('The sea is beautiful today.', 'La mer est belle aujourd’hui.', 'beautiful'),
          s('It is very hot.', 'Il fait très chaud.', 'hot'),
          s('I can see a kangaroo!', 'Je vois un kangourou !'),
        ],
      },
      {
        id: 'syd-2',
        title: 'Les activités',
        emoji: '🏄',
        words: [
          w('swim', 'To swim', 'Nager', '🏊'),
          w('run', 'To run', 'Courir', '🏃'),
          w('eat', 'To eat', 'Manger', '🍽️'),
          w('sleep', 'To sleep', 'Dormir', '😴'),
          w('read', 'To read', 'Lire', '📖'),
          w('sing', 'To sing', 'Chanter', '🎤'),
        ],
        sentences: [
          s('I like to swim in the sea.', 'J’aime nager dans la mer.', 'swim'),
          s('We eat at the restaurant.', 'Nous mangeons au restaurant.', 'eat'),
          s('She sings every day.', 'Elle chante tous les jours.'),
        ],
      },
      {
        id: 'syd-3',
        title: 'La météo',
        emoji: '🌦️',
        words: [
          w('rain', 'Rain', 'Pluie', '🌧️'),
          w('wind', 'Wind', 'Vent', '🌬️'),
          w('cloud', 'Cloud', 'Nuage', '☁️'),
          w('cold', 'Cold', 'Froid', '🥶'),
          w('weather', 'Weather', 'Météo', '🌦️'),
          w('storm', 'Storm', 'Orage', '⛈️'),
        ],
        sentences: [
          s('What is the weather like?', 'Quel temps fait-il ?', 'weather'),
          s('It is raining today.', 'Il pleut aujourd’hui.', 'raining'),
          s('Tomorrow will be cold.', 'Demain, il fera froid.'),
        ],
      },
    ],
    boss: {
      id: 'syd-boss',
      character: 'Liam',
      emoji: '🏄',
      situation: 'Réserver un cours de surf',
      turns: [
        {
          npc: 'G’day! Do you want to learn to surf?',
          npcFr: 'Salut ! Tu veux apprendre le surf ?',
          replies: ['Yes! I love the sea.', 'No, I am a cloud.', 'Where is the bank?'],
        },
        {
          npc: 'Can you swim?',
          npcFr: 'Tu sais nager ?',
          replies: ['Yes, I can swim.', 'I eat the rain.', 'Ten coffees, please.'],
        },
        {
          npc: 'The weather is perfect today!',
          npcFr: 'Il fait un temps parfait aujourd’hui !',
          replies: ['Great! It is sunny and hot.', 'It is my passport.', 'Turn right, please.'],
        },
        {
          npc: 'See you tomorrow at nine!',
          npcFr: 'À demain à neuf heures !',
          replies: ['See you tomorrow! Thank you.', 'I am a kangaroo.', 'How much is it?'],
        },
      ],
    },
  },
];

export const PATH: PathNode[] = CITIES.flatMap((city) => [
  ...city.lessons.map((lesson, i) => ({
    id: lesson.id,
    type: 'lesson' as const,
    city,
    lesson,
    indexInCity: i,
  })),
  { id: city.boss.id, type: 'boss' as const, city, boss: city.boss, indexInCity: city.lessons.length },
]).map((node, index) => ({ ...node, index }));

export const cityWords = (city: City): Word[] => city.lessons.flatMap((l) => l.words);
export const ALL_WORDS: Word[] = CITIES.flatMap(cityWords);
export const WORDS_BY_ID: Record<string, Word> = Object.fromEntries(ALL_WORDS.map((x) => [x.id, x]));
