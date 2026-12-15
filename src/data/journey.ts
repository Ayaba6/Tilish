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
  {
    id: 'dublin',
    name: 'Dublin',
    country: 'Irlande',
    flag: '🇮🇪',
    cefr: 'A2',
    accent: 'en-IE',
    color: '#16a34a',
    colorDark: '#166534',
    intro: 'Bienvenue à Dublin : musique, famille et légendes irlandaises !',
    lessons: [
      {
        id: 'dub-1',
        title: 'La famille',
        emoji: '👪',
        words: [
          w('mother', 'Mother', 'Mère', '👩'),
          w('father', 'Father', 'Père', '👨'),
          w('brother', 'Brother', 'Frère', '🧒'),
          w('sister', 'Sister', 'Sœur', '👧'),
          w('baby', 'Baby', 'Bébé', '👶'),
          w('grandmother', 'Grandmother', 'Grand-mère', '👵'),
        ],
        sentences: [
          s('My sister is ten years old.', 'Ma sœur a dix ans.', 'sister'),
          s('I love my family.', 'J’aime ma famille.', 'family'),
          s('This is my father.', 'Voici mon père.'),
        ],
      },
      {
        id: 'dub-2',
        title: 'La musique',
        emoji: '🎵',
        words: [
          w('guitar', 'Guitar', 'Guitare', '🎸'),
          w('piano', 'Piano', 'Piano', '🎹'),
          w('drum', 'Drum', 'Tambour', '🥁'),
          w('violin', 'Violin', 'Violon', '🎻'),
          w('song', 'Song', 'Chanson', '🎶'),
          w('dance', 'Dance', 'Danse', '💃'),
        ],
        sentences: [
          s('He plays the guitar.', 'Il joue de la guitare.', 'guitar'),
          s('We listen to a song.', 'Nous écoutons une chanson.', 'song'),
          s('Can you play the piano?', 'Sais-tu jouer du piano ?'),
        ],
      },
      {
        id: 'dub-3',
        title: 'Le temps libre',
        emoji: '⚽',
        words: [
          w('football', 'Football', 'Football', '⚽'),
          w('film', 'Film', 'Film', '🎬'),
          w('game', 'Game', 'Jeu', '🎲'),
          w('park', 'Park', 'Parc', '🏞️'),
          w('bike', 'Bike', 'Vélo', '🚲'),
          w('camera', 'Camera', 'Appareil photo', '📷'),
        ],
        sentences: [
          s('I go to the park on Sunday.', 'Je vais au parc le dimanche.', 'park'),
          s('Do you want to watch a film?', 'Tu veux regarder un film ?', 'film'),
          s('My bike is red.', 'Mon vélo est rouge.'),
        ],
      },
    ],
    boss: {
      id: 'dub-boss',
      character: 'Siobhan',
      emoji: '🎻',
      situation: 'Une soirée de musique au pub',
      turns: [
        {
          npc: 'Hi there! Do you like Irish music?',
          npcFr: 'Salut ! Tu aimes la musique irlandaise ?',
          replies: ['Yes, I love it!', 'My bike is a sister.', 'Ten pounds, please.'],
        },
        {
          npc: 'Can you play an instrument?',
          npcFr: 'Tu sais jouer d’un instrument ?',
          replies: ['Yes, I play the guitar.', 'I am a park.', 'Where is the hotel?'],
        },
        {
          npc: 'Who are you here with?',
          npcFr: 'Tu es venu(e) avec qui ?',
          replies: ['With my brother and my sister.', 'With a cold rain.', 'It is very cheap.'],
        },
        {
          npc: 'Come and dance with us!',
          npcFr: 'Viens danser avec nous !',
          replies: ['Great idea, let’s go!', 'No, I am a piano.', 'How much is the film?'],
        },
      ],
    },
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Canada',
    flag: '🇨🇦',
    cefr: 'A2',
    accent: 'en-CA',
    color: '#0d9488',
    colorDark: '#115e59',
    intro: 'Direction Toronto : neige, lacs et premier petit boulot !',
    lessons: [
      {
        id: 'tor-1',
        title: 'L’hiver',
        emoji: '❄️',
        words: [
          w('snowman', 'Snowman', 'Bonhomme de neige', '⛄'),
          w('ice', 'Ice', 'Glace', '🧊'),
          w('scarf', 'Scarf', 'Écharpe', '🧣'),
          w('gloves', 'Gloves', 'Gants', '🧤'),
          w('coat', 'Coat', 'Manteau', '🧥'),
          w('winter', 'Winter', 'Hiver', '🌨️'),
        ],
        sentences: [
          s('Put on your gloves.', 'Mets tes gants.', 'gloves'),
          s('It is very cold in winter.', 'Il fait très froid en hiver.', 'winter'),
          s('I like my new scarf.', 'J’aime ma nouvelle écharpe.'),
        ],
      },
      {
        id: 'tor-2',
        title: 'Les moments de la journée',
        emoji: '🕗',
        words: [
          w('morning', 'Morning', 'Matin', '🌅'),
          w('afternoon', 'Afternoon', 'Après-midi', '🌤️'),
          w('evening', 'Evening', 'Soir', '🌆'),
          w('night', 'Night', 'Nuit', '🌙'),
          w('today', 'Today', 'Aujourd’hui', '📅'),
          w('tomorrow', 'Tomorrow', 'Demain', '⏭️'),
        ],
        sentences: [
          s('I wake up in the morning.', 'Je me réveille le matin.', 'morning'),
          s('See you tomorrow!', 'À demain !', 'tomorrow'),
          s('We go to bed at night.', 'Nous allons au lit la nuit.'),
        ],
      },
      {
        id: 'tor-3',
        title: 'Au travail',
        emoji: '💼',
        words: [
          w('office', 'Office', 'Bureau', '🏢'),
          w('computer', 'Computer', 'Ordinateur', '💻'),
          w('phone', 'Phone', 'Téléphone', '📱'),
          w('meeting', 'Meeting', 'Réunion', '👥'),
          w('email', 'Email', 'E-mail', '📧'),
          w('boss', 'Boss', 'Patron', '👔'),
        ],
        sentences: [
          s('My office is on the fifth floor.', 'Mon bureau est au cinquième étage.', 'office'),
          s('Can I use your phone?', 'Je peux utiliser ton téléphone ?', 'phone'),
          s('The meeting starts at nine.', 'La réunion commence à neuf heures.'),
        ],
      },
    ],
    boss: {
      id: 'tor-boss',
      character: 'Mr. Tremblay',
      emoji: '👔',
      situation: 'Un entretien pour un petit boulot',
      turns: [
        {
          npc: 'Good morning! Please, have a seat.',
          npcFr: 'Bonjour ! Asseyez-vous, je vous prie.',
          replies: ['Thank you, good morning!', 'I am a snowman.', 'Turn left at the scarf.'],
        },
        {
          npc: 'Can you work in the evening?',
          npcFr: 'Pouvez-vous travailler le soir ?',
          replies: ['Yes, I can work in the evening.', 'No, my gloves are blue.', 'The ice is hot.'],
        },
        {
          npc: 'Do you have a phone number?',
          npcFr: 'Avez-vous un numéro de téléphone ?',
          replies: ['Yes, here is my number.', 'Yes, it is winter.', 'I eat my computer.'],
        },
        {
          npc: 'Great! You can start tomorrow.',
          npcFr: 'Parfait ! Vous pouvez commencer demain.',
          replies: ['Thank you so much! See you tomorrow.', 'Goodbye, office.', 'I am tomorrow.'],
        },
      ],
    },
  },
  {
    id: 'sanfrancisco',
    name: 'San Francisco',
    country: 'États-Unis',
    flag: '🇺🇸',
    cefr: 'B1',
    accent: 'en-US',
    color: '#7c3aed',
    colorDark: '#5b21b6',
    intro: 'San Francisco : collines, start-up et Golden Gate !',
    lessons: [
      {
        id: 'sf-1',
        title: 'La santé',
        emoji: '🏥',
        words: [
          w('doctor', 'Doctor', 'Médecin', '🩺'),
          w('headache', 'Headache', 'Mal de tête', '🤕'),
          w('medicine', 'Medicine', 'Médicament', '💊'),
          w('fever', 'Fever', 'Fièvre', '🌡️'),
          w('tired', 'Tired', 'Fatigué', '😩'),
          w('hospital', 'Hospital', 'Hôpital', '🏥'),
        ],
        sentences: [
          s('I have a terrible headache.', 'J’ai un terrible mal de tête.', 'headache'),
          s('You should see a doctor.', 'Tu devrais voir un médecin.', 'doctor'),
          s('Take this medicine twice a day.', 'Prends ce médicament deux fois par jour.'),
        ],
      },
      {
        id: 'sf-2',
        title: 'Les émotions',
        emoji: '💬',
        words: [
          w('happy', 'Happy', 'Heureux', '😄'),
          w('sad', 'Sad', 'Triste', '😢'),
          w('angry', 'Angry', 'En colère', '😠'),
          w('scared', 'Scared', 'Effrayé', '😨'),
          w('proud', 'Proud', 'Fier', '🏅'),
          w('surprised', 'Surprised', 'Surpris', '😮'),
        ],
        sentences: [
          s('I am proud of you.', 'Je suis fier de toi.', 'proud'),
          s('Why are you so angry?', 'Pourquoi es-tu si en colère ?', 'angry'),
          s('She was surprised by the news.', 'Elle a été surprise par la nouvelle.'),
        ],
      },
      {
        id: 'sf-3',
        title: 'La technologie',
        emoji: '🤖',
        words: [
          w('robot', 'Robot', 'Robot', '🤖'),
          w('screen', 'Screen', 'Écran', '🖥️'),
          w('password', 'Password', 'Mot de passe', '🔐'),
          w('battery', 'Battery', 'Batterie', '🔋'),
          w('internet', 'Internet', 'Internet', '🌐'),
          w('app', 'App', 'Application', '📲'),
        ],
        sentences: [
          s('My battery is almost dead.', 'Ma batterie est presque vide.', 'battery'),
          s('I forgot my password again.', 'J’ai encore oublié mon mot de passe.', 'password'),
          s('This app helps me learn English.', 'Cette appli m’aide à apprendre l’anglais.'),
        ],
      },
    ],
    boss: {
      id: 'sf-boss',
      character: 'Dr. Chen',
      emoji: '🩺',
      situation: 'Chez le médecin',
      turns: [
        {
          npc: 'Hello, what seems to be the problem?',
          npcFr: 'Bonjour, quel est le problème ?',
          replies: ['I have a headache and a fever.', 'My battery is proud.', 'I like these shoes.'],
        },
        {
          npc: 'How long have you felt like this?',
          npcFr: 'Depuis combien de temps vous sentez-vous ainsi ?',
          replies: ['Since yesterday morning.', 'With my brother.', 'It is a robot.'],
        },
        {
          npc: 'Are you taking any medicine?',
          npcFr: 'Prenez-vous des médicaments ?',
          replies: ['No, not yet.', 'Yes, my password.', 'Turn right at the screen.'],
        },
        {
          npc: 'Rest and drink a lot of water.',
          npcFr: 'Reposez-vous et buvez beaucoup d’eau.',
          replies: ['Okay, thank you, doctor!', 'I am surprised to be a bus.', 'How much is the internet?'],
        },
      ],
    },
  },
  {
    id: 'capetown',
    name: 'Le Cap',
    country: 'Afrique du Sud',
    flag: '🇿🇦',
    cefr: 'B1',
    accent: 'en-ZA',
    color: '#db2777',
    colorDark: '#9d174d',
    intro: 'Le Cap : safari, océan et montagnes pour finir ton voyage en beauté !',
    lessons: [
      {
        id: 'cpt-1',
        title: 'Le safari',
        emoji: '🦁',
        words: [
          w('lion', 'Lion', 'Lion', '🦁'),
          w('elephant', 'Elephant', 'Éléphant', '🐘'),
          w('giraffe', 'Giraffe', 'Girafe', '🦒'),
          w('zebra', 'Zebra', 'Zèbre', '🦓'),
          w('penguin', 'Penguin', 'Manchot', '🐧'),
          w('monkey', 'Monkey', 'Singe', '🐒'),
        ],
        sentences: [
          s('Look at that huge elephant!', 'Regarde cet énorme éléphant !', 'elephant'),
          s('Penguins live on this beach.', 'Des manchots vivent sur cette plage.', 'live'),
          s('The giraffe is taller than the zebra.', 'La girafe est plus grande que le zèbre.'),
        ],
      },
      {
        id: 'cpt-2',
        title: 'La nature',
        emoji: '🌍',
        words: [
          w('mountain', 'Mountain', 'Montagne', '⛰️'),
          w('ocean', 'Ocean', 'Océan', '🐋'),
          w('river', 'River', 'Rivière', '🛶'),
          w('forest', 'Forest', 'Forêt', '🌲'),
          w('island', 'Island', 'Île', '🏝️'),
          w('sunset', 'Sunset', 'Coucher de soleil', '🌇'),
        ],
        sentences: [
          s('We climbed the mountain yesterday.', 'Nous avons escaladé la montagne hier.', 'climbed'),
          s('The sunset over the ocean is amazing.', 'Le coucher de soleil sur l’océan est magnifique.', 'amazing'),
          s('There is a small island near the coast.', 'Il y a une petite île près de la côte.'),
        ],
      },
      {
        id: 'cpt-3',
        title: 'Raconter son voyage',
        emoji: '✍️',
        words: [
          w('went', 'I went', 'Je suis allé(e)', '🚶'),
          w('saw', 'I saw', 'J’ai vu', '👀'),
          w('ate', 'I ate', 'J’ai mangé', '🍴'),
          w('bought', 'I bought', 'J’ai acheté', '🛍️'),
          w('took', 'I took', 'J’ai pris', '📸'),
          w('met', 'I met', 'J’ai rencontré', '🤝'),
        ],
        sentences: [
          s('I saw a lion in the park.', 'J’ai vu un lion dans le parc.', 'saw'),
          s('We bought souvenirs for our friends.', 'Nous avons acheté des souvenirs pour nos amis.', 'bought'),
          s('Last year I went to London.', 'L’année dernière, je suis allé(e) à Londres.'),
        ],
      },
    ],
    boss: {
      id: 'cpt-boss',
      character: 'Thabo',
      emoji: '🧔',
      situation: 'Raconter ton tour du monde',
      turns: [
        {
          npc: 'Welcome to Cape Town! Where did you start your trip?',
          npcFr: 'Bienvenue au Cap ! Où as-tu commencé ton voyage ?',
          replies: ['I started in London.', 'I am a giraffe.', 'Yes, my battery.'],
        },
        {
          npc: 'What was your favourite city?',
          npcFr: 'Quelle a été ta ville préférée ?',
          replies: ['I loved Sydney, the beaches were amazing!', 'It costs ten dollars.', 'My office is a penguin.'],
        },
        {
          npc: 'What did you learn during your trip?',
          npcFr: 'Qu’as-tu appris pendant ton voyage ?',
          replies: ['I learned a lot of English!', 'I ate my password.', 'Turn left at the ocean.'],
        },
        {
          npc: 'Congratulations, traveller! Where will you go next?',
          npcFr: 'Félicitations, voyageur ! Où iras-tu ensuite ?',
          replies: ['Maybe New Zealand! Who knows?', 'I am yesterday.', 'No, thank you, zebra.'],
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
