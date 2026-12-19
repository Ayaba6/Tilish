/**
 * Carnets de voyage : ce qu'un touriste doit savoir sur chaque étape
 * (histoire, sites à visiter, infos pratiques, cuisine, savoir-vivre, anecdotes).
 * Les informations pratiques (prix, horaires…) peuvent changer : elles restent générales.
 */

export interface CarnetItem {
  emoji: string;
  name: string;
  desc: string;
}

export interface Carnet {
  cityId: string;
  country: string;
  /** Une phrase d'accroche */
  tagline: string;
  history: string[];
  sites: CarnetItem[];
  practical: CarnetItem[];
  food: CarnetItem[];
  etiquette: string[];
  facts: string[];
  /** Expressions locales (en anglais, avec la traduction) */
  slang: { en: string; fr: string }[];
}

export const CARNETS: Record<string, Carnet> = {
  london: {
    cityId: 'london',
    country: 'Royaume-Uni',
    tagline: 'Une capitale de 2 000 ans, entre traditions royales et quartiers branchés.',
    history: [
      'Vers l’an 47, les Romains fondent Londinium au bord de la Tamise. La ville devient vite un grand port.',
      'En 1666, le Grand Incendie détruit une grande partie de la ville, qui est reconstruite en pierre.',
      'Au XIXe siècle, Londres est la capitale du plus grand empire du monde et la plus grande ville de la planète.',
      'Pendant la Seconde Guerre mondiale, elle résiste aux bombardements du « Blitz ». Aujourd’hui, on y parle plus de 300 langues.',
    ],
    sites: [
      { emoji: '🕰️', name: 'Big Ben et le Parlement', desc: 'La célèbre tour de l’horloge, au bord de la Tamise.' },
      { emoji: '🏰', name: 'La Tour de Londres', desc: 'Forteresse millénaire où sont gardés les joyaux de la Couronne.' },
      { emoji: '🌉', name: 'Tower Bridge', desc: 'Le pont qui se lève pour laisser passer les bateaux.' },
      { emoji: '💂', name: 'Buckingham Palace', desc: 'La résidence du roi et la relève de la garde.' },
      { emoji: '🏛️', name: 'British Museum', desc: 'Un des plus grands musées du monde… et il est gratuit !' },
      { emoji: '🎡', name: 'London Eye', desc: 'La grande roue qui offre une vue sur toute la ville.' },
    ],
    practical: [
      { emoji: '💷', name: 'Monnaie', desc: 'La livre sterling (£). La carte bancaire sans contact est acceptée presque partout.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type G (trois fiches carrées), 230 V : prévois un adaptateur.' },
      { emoji: '🚗', name: 'Circulation', desc: 'On roule à gauche : regarde à droite avant de traverser !' },
      { emoji: '🚇', name: 'Transports', desc: 'Le métro (« the Tube ») : paie directement avec ta carte sans contact.' },
      { emoji: '💁', name: 'Pourboire', desc: '10 à 12,5 % au restaurant, souvent déjà inclus (« service charge »).' },
      { emoji: '🚨', name: 'Urgences', desc: '999 ou 112.' },
    ],
    food: [
      { emoji: '🐟', name: 'Fish and chips', desc: 'Poisson pané et frites, à manger avec du vinaigre.' },
      { emoji: '🍳', name: 'Full English breakfast', desc: 'Œufs, bacon, saucisses, haricots, champignons et toast.' },
      { emoji: '🫖', name: 'Afternoon tea', desc: 'Thé, scones, crème et petits sandwichs vers 16 h.' },
      { emoji: '🥩', name: 'Sunday roast', desc: 'Le rôti du dimanche avec ses légumes et le Yorkshire pudding.' },
    ],
    etiquette: [
      'On fait la queue (« queue ») sans jamais doubler.',
      'Dis souvent « please », « thank you » et « sorry ».',
      'Dans les escalators du métro, on reste à droite pour laisser passer.',
      'Au pub, on commande et on paie directement au bar.',
    ],
    facts: [
      'Le métro de Londres, ouvert en 1863, est le plus ancien du monde.',
      'Les chauffeurs de taxis noirs apprennent par cœur 25 000 rues : c’est « The Knowledge ».',
      'La plupart des grands musées de la ville sont gratuits.',
    ],
    slang: [
      { en: 'Cheers!', fr: 'Merci ! / Santé !' },
      { en: 'Mate', fr: 'Pote, l’ami' },
      { en: 'Brilliant!', fr: 'Génial !' },
    ],
  },

  newyork: {
    cityId: 'newyork',
    country: 'États-Unis',
    tagline: 'La ville qui ne dort jamais, porte d’entrée des immigrants vers l’Amérique.',
    history: [
      'Avant l’arrivée des Européens, les Lenapes vivent sur l’île de Manhattan.',
      'En 1624, les Néerlandais fondent La Nouvelle-Amsterdam. Les Anglais la prennent en 1664 et la renomment New York.',
      'En 1886, la France offre la statue de la Liberté. Entre 1892 et 1954, environ 12 millions d’immigrants arrivent par Ellis Island.',
      'Au XXe siècle, les gratte-ciel font de New York le symbole de la ville moderne.',
    ],
    sites: [
      { emoji: '🗽', name: 'La statue de la Liberté', desc: 'En bateau, avec un arrêt au musée de l’immigration d’Ellis Island.' },
      { emoji: '🌳', name: 'Central Park', desc: 'Un immense parc au cœur de Manhattan, idéal à vélo.' },
      { emoji: '🌃', name: 'Times Square', desc: 'Les écrans géants et l’agitation, surtout le soir.' },
      { emoji: '🏙️', name: 'Empire State Building', desc: 'La vue la plus célèbre sur les gratte-ciel.' },
      { emoji: '🌉', name: 'Brooklyn Bridge', desc: 'À traverser à pied pour une vue superbe sur Manhattan.' },
      { emoji: '🖼️', name: 'Le Metropolitan Museum', desc: '5 000 ans d’art du monde entier.' },
    ],
    practical: [
      { emoji: '💵', name: 'Monnaie', desc: 'Le dollar américain ($). Les taxes sont ajoutées au prix à la caisse.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type A/B, 120 V : adaptateur indispensable.' },
      { emoji: '💁', name: 'Pourboire', desc: 'Obligatoire dans les faits : 18 à 20 % au restaurant, 15 à 20 % en taxi.' },
      { emoji: '🚇', name: 'Transports', desc: 'Le métro (« subway ») roule 24 h/24. On paie avec sa carte sans contact.' },
      { emoji: '🛂', name: 'Entrée', desc: 'Les Européens doivent remplir l’autorisation ESTA en ligne avant le départ.' },
      { emoji: '🚨', name: 'Urgences', desc: '911.' },
    ],
    food: [
      { emoji: '🍕', name: 'La part de pizza', desc: 'Grande, fine et pliée en deux, à manger dans la rue.' },
      { emoji: '🥯', name: 'Le bagel', desc: 'Au fromage frais et au saumon pour le petit-déjeuner.' },
      { emoji: '🌭', name: 'Le hot-dog', desc: 'Vendu à tous les coins de rue.' },
      { emoji: '🍰', name: 'Le cheesecake', desc: 'Le gâteau au fromage façon New York, dense et crémeux.' },
    ],
    etiquette: [
      '« How are you? » est une simple salutation : réponds « Good, thanks! ».',
      'Sur le trottoir, on marche vite et on ne s’arrête pas au milieu.',
      'Le pourboire fait partie du salaire des serveurs : ne l’oublie pas.',
      'On ne traverse pas au milieu de la rue : la police peut verbaliser.',
    ],
    facts: [
      'Plus de 800 langues sont parlées à New York.',
      'Son surnom, « The Big Apple », viendrait des courses de chevaux des années 1920.',
      'Central Park est plus grand que la principauté de Monaco.',
    ],
    slang: [
      { en: 'What’s up?', fr: 'Quoi de neuf ?' },
      { en: 'Awesome!', fr: 'Génial !' },
      { en: 'No worries', fr: 'Pas de souci' },
    ],
  },

  sydney: {
    cityId: 'sydney',
    country: 'Australie',
    tagline: 'Plages, surf et soleil, au bout du monde.',
    history: [
      'Les peuples aborigènes vivent en Australie depuis plus de 60 000 ans : une des plus anciennes cultures du monde. Sydney est sur les terres des Gadigal.',
      'En 1788, la « First Fleet » britannique arrive avec des bagnards : Sydney devient la première colonie européenne d’Australie.',
      'L’Australie devient un pays indépendant au sein du Commonwealth en 1901.',
      'L’Opéra ouvre en 1973, et Sydney accueille les Jeux olympiques en 2000.',
    ],
    sites: [
      { emoji: '🎭', name: 'L’Opéra de Sydney', desc: 'Ses toits en forme de voiles sont classés à l’UNESCO.' },
      { emoji: '🌉', name: 'Harbour Bridge', desc: 'On peut grimper au sommet de l’arche !' },
      { emoji: '🏄', name: 'Bondi Beach', desc: 'La plage mythique des surfeurs.' },
      { emoji: '🚶', name: 'Bondi to Coogee', desc: 'Une balade de 6 km le long des falaises et des plages.' },
      { emoji: '🐨', name: 'Taronga Zoo', desc: 'Koalas et kangourous, avec vue sur la baie.' },
      { emoji: '⛰️', name: 'Les Blue Mountains', desc: 'Forêts d’eucalyptus et falaises, à 2 h de la ville.' },
    ],
    practical: [
      { emoji: '💵', name: 'Monnaie', desc: 'Le dollar australien (AUD). Le paiement sans contact est roi.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type I (fiches en V), 230 V : adaptateur nécessaire.' },
      { emoji: '🚗', name: 'Circulation', desc: 'On roule à gauche.' },
      { emoji: '☀️', name: 'Saisons', desc: 'Inversées : l’été va de décembre à février.' },
      { emoji: '💁', name: 'Pourboire', desc: 'Pas obligatoire : 10 % si le service était excellent.' },
      { emoji: '🚨', name: 'Urgences', desc: '000.' },
    ],
    food: [
      { emoji: '🥧', name: 'La meat pie', desc: 'Une tourte à la viande, le snack national.' },
      { emoji: '🍞', name: 'Le Vegemite', desc: 'Une pâte salée sur du pain grillé : on adore ou on déteste !' },
      { emoji: '🍖', name: 'Le barbecue', desc: 'Des barbecues gratuits sont installés dans les parcs.' },
      { emoji: '☕', name: 'Le flat white', desc: 'Un café au lait velouté, la fierté des cafés australiens.' },
    ],
    etiquette: [
      'À la plage, baigne-toi entre les drapeaux rouges et jaunes, surveillés par les sauveteurs.',
      'Le soleil est très fort : crème solaire, chapeau et lunettes.',
      'Les Australiens sont décontractés : on se tutoie vite et on t’appelle « mate ».',
      'Respecte les sites sacrés aborigènes et leurs règles.',
    ],
    facts: [
      'Un koala dort jusqu’à 20 heures par jour.',
      'L’Australie compte plus de 10 000 plages.',
      'Le soir du Nouvel An, Sydney est l’une des premières grandes villes à fêter la nouvelle année.',
    ],
    slang: [
      { en: 'G’day!', fr: 'Bonjour !' },
      { en: 'Arvo', fr: 'L’après-midi' },
      { en: 'Brekkie', fr: 'Le petit-déjeuner' },
    ],
  },

  dublin: {
    cityId: 'dublin',
    country: 'Irlande',
    tagline: 'Pubs chaleureux, musique et grands écrivains.',
    history: [
      'Les Vikings fondent Dublin vers 841. Son nom vient de l’irlandais « Dubh Linn », le « bassin noir ».',
      'Pendant des siècles, l’Irlande est dominée par l’Angleterre.',
      'En 1916, l’Insurrection de Pâques lance la lutte pour l’indépendance, obtenue en 1922. L’Irlande devient une république en 1949.',
      'L’irlandais (le gaélique) est la première langue officielle, avec l’anglais.',
    ],
    sites: [
      { emoji: '📜', name: 'Trinity College', desc: 'Sa bibliothèque magnifique et le Livre de Kells, un manuscrit de l’an 800.' },
      { emoji: '🎻', name: 'Temple Bar', desc: 'Le quartier des pubs et de la musique live.' },
      { emoji: '🍺', name: 'Guinness Storehouse', desc: 'L’histoire de la célèbre bière, avec vue sur la ville.' },
      { emoji: '🏰', name: 'Dublin Castle', desc: 'Le château, siège du pouvoir pendant 700 ans.' },
      { emoji: '⛓️', name: 'Kilmainham Gaol', desc: 'L’ancienne prison, au cœur de l’histoire de l’indépendance.' },
      { emoji: '🌊', name: 'Les falaises de Moher', desc: 'Des falaises spectaculaires, à 3 h à l’ouest.' },
    ],
    practical: [
      { emoji: '💶', name: 'Monnaie', desc: 'L’euro (€), comme en France.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type G (comme au Royaume-Uni), 230 V.' },
      { emoji: '🚗', name: 'Circulation', desc: 'On roule à gauche.' },
      { emoji: '🌦️', name: 'Météo', desc: 'Il peut pleuvoir à tout moment : prends un imperméable.' },
      { emoji: '💁', name: 'Pourboire', desc: 'Environ 10 % au restaurant, rien au pub.' },
      { emoji: '🚨', name: 'Urgences', desc: '112 ou 999.' },
    ],
    food: [
      { emoji: '🍲', name: 'L’Irish stew', desc: 'Un ragoût d’agneau, de pommes de terre et de carottes.' },
      { emoji: '🍞', name: 'Le soda bread', desc: 'Un pain sans levure, à manger avec du beurre.' },
      { emoji: '🍳', name: 'Le full Irish breakfast', desc: 'Avec du « black pudding » et du « white pudding ».' },
      { emoji: '🥔', name: 'Le boxty', desc: 'Une galette de pommes de terre.' },
    ],
    etiquette: [
      'Au pub, entre amis, chacun paie une tournée (« a round ») à son tour.',
      'Les Irlandais aiment discuter : n’hésite pas à engager la conversation.',
      'Ne confonds jamais l’Irlande et l’Angleterre !',
      'Le 17 mars, c’est la Saint-Patrick : toute la ville s’habille en vert.',
    ],
    facts: [
      'La harpe est le symbole national de l’Irlande : elle figure sur les pièces d’euro irlandaises.',
      'Trois Prix Nobel de littérature viennent de Dublin : Yeats, Shaw et Beckett.',
      'Il y a plus de 750 pubs à Dublin.',
    ],
    slang: [
      { en: 'What’s the craic?', fr: 'Quoi de neuf ? (craic = l’ambiance, le fun)' },
      { en: 'Grand', fr: 'Très bien, ça va' },
      { en: 'Sláinte!', fr: 'Santé ! (en irlandais)' },
    ],
  },

  toronto: {
    cityId: 'toronto',
    country: 'Canada',
    tagline: 'La grande ville multiculturelle du Canada, au bord du lac Ontario.',
    history: [
      'Les peuples autochtones (Wendats, Haudenosaunee, Mississaugas) vivent ici depuis des milliers d’années. « Toronto » viendrait d’un mot mohawk : « là où les arbres sont dans l’eau ».',
      'En 1793, les Britanniques fondent la ville de York, renommée Toronto en 1834.',
      'Le Canada naît en 1867. C’est un pays bilingue : anglais et français (au Québec surtout).',
      'Aujourd’hui, près de la moitié des habitants de Toronto sont nés à l’étranger.',
    ],
    sites: [
      { emoji: '🗼', name: 'La CN Tower', desc: '553 m de haut, avec un plancher de verre et une promenade dans le vide.' },
      { emoji: '💦', name: 'Les chutes du Niagara', desc: 'Les célèbres chutes, à 1 h 30 de route.' },
      { emoji: '🏭', name: 'Distillery District', desc: 'Un quartier piéton en briques rouges, plein de boutiques.' },
      { emoji: '🧺', name: 'St. Lawrence Market', desc: 'Le grand marché couvert, pour goûter les spécialités.' },
      { emoji: '🏝️', name: 'Les îles de Toronto', desc: 'À 15 min en ferry : plages et vue sur les gratte-ciel.' },
      { emoji: '🏒', name: 'Hockey Hall of Fame', desc: 'Le musée du sport national.' },
    ],
    practical: [
      { emoji: '💵', name: 'Monnaie', desc: 'Le dollar canadien (CAD). Les taxes sont ajoutées à la caisse.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type A/B, 120 V : adaptateur nécessaire.' },
      { emoji: '💁', name: 'Pourboire', desc: '15 à 20 % au restaurant et en taxi.' },
      { emoji: '❄️', name: 'Hiver', desc: 'Il peut faire -15 °C. Le PATH, 30 km de galeries souterraines, permet de rester au chaud.' },
      { emoji: '🛂', name: 'Entrée', desc: 'Les Européens doivent demander une AVE (autorisation de voyage) en ligne.' },
      { emoji: '🚨', name: 'Urgences', desc: '911.' },
    ],
    food: [
      { emoji: '🍟', name: 'La poutine', desc: 'Frites, fromage en grains et sauce brune, venue du Québec.' },
      { emoji: '🥪', name: 'Le peameal bacon sandwich', desc: 'Le sandwich au bacon de Toronto.' },
      { emoji: '🥧', name: 'La butter tart', desc: 'Une petite tarte au beurre et au sucre.' },
      { emoji: '🍁', name: 'Le sirop d’érable', desc: 'Sur des pancakes, bien sûr !' },
    ],
    etiquette: [
      'Les Canadiens sont très polis : « sorry » et « thank you » à toutes les sauces.',
      'On fait la queue patiemment pour le bus.',
      'Beaucoup de Canadiens parlent français : tu peux tenter un « Bonjour » !',
      'Le hockey est une passion : parle des Maple Leafs pour te faire des amis.',
    ],
    facts: [
      'Le Canada est le deuxième plus grand pays du monde.',
      'Il compte environ un cinquième des lacs d’eau douce du monde.',
      'La feuille d’érable est sur le drapeau depuis 1965.',
    ],
    slang: [
      { en: '…, eh?', fr: '…, hein ?' },
      { en: 'Double-double', fr: 'Un café avec deux crèmes et deux sucres' },
      { en: 'Toque', fr: 'Un bonnet' },
    ],
  },

  sanfrancisco: {
    cityId: 'sanfrancisco',
    country: 'États-Unis',
    tagline: 'Collines, tramways et brouillard, aux portes de la Silicon Valley.',
    history: [
      'Les Ohlones habitent la région depuis des milliers d’années.',
      'En 1776, les Espagnols y fondent une mission et un fort. La région devient mexicaine, puis américaine en 1848.',
      'La ruée vers l’or de 1849 transforme un petit village en grande ville. En 1906, un terrible séisme suivi d’incendies la détruit en grande partie.',
      'Le Golden Gate Bridge ouvre en 1937. Aujourd’hui, la Silicon Valley voisine est le cœur mondial de la tech.',
    ],
    sites: [
      { emoji: '🌉', name: 'Golden Gate Bridge', desc: 'Le pont rouge le plus célèbre du monde, à traverser à vélo.' },
      { emoji: '⛓️', name: 'Alcatraz', desc: 'L’ancienne prison sur une île : réserve longtemps à l’avance.' },
      { emoji: '🚋', name: 'Les cable cars', desc: 'Les tramways historiques qui grimpent les collines.' },
      { emoji: '🦭', name: 'Pier 39', desc: 'Des centaines d’otaries qui se prélassent sur les pontons.' },
      { emoji: '🏮', name: 'Chinatown', desc: 'L’un des plus anciens quartiers chinois d’Amérique du Nord.' },
      { emoji: '🌺', name: 'Lombard Street', desc: 'La rue la plus sinueuse, entre les fleurs.' },
    ],
    practical: [
      { emoji: '💵', name: 'Monnaie', desc: 'Le dollar américain ($). Taxes ajoutées à la caisse.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type A/B, 120 V : adaptateur indispensable.' },
      { emoji: '💁', name: 'Pourboire', desc: '18 à 20 % au restaurant.' },
      { emoji: '🧥', name: 'Météo', desc: 'Même en été, le brouillard rend les soirées fraîches : habille-toi en couches.' },
      { emoji: '🛂', name: 'Entrée', desc: 'Autorisation ESTA à faire en ligne avant le départ.' },
      { emoji: '🚨', name: 'Urgences', desc: '911.' },
    ],
    food: [
      { emoji: '🍞', name: 'Le pain au levain', desc: 'Le « sourdough », spécialité depuis la ruée vers l’or.' },
      { emoji: '🥣', name: 'La clam chowder', desc: 'Une soupe de palourdes servie dans un pain creusé.' },
      { emoji: '🌯', name: 'Le Mission burrito', desc: 'Un énorme burrito, né dans le quartier de Mission.' },
      { emoji: '🍫', name: 'Le chocolat Ghirardelli', desc: 'Une chocolaterie historique de la ville.' },
    ],
    etiquette: [
      'Les habitants disent « SF » ou « the City », jamais « Frisco ».',
      'Dans le cable car, on peut voyager debout sur le marchepied : accroche-toi bien !',
      'La ville est très ouverte et tolérante : c’est un symbole des droits LGBT.',
      'Ne laisse rien de visible dans une voiture garée.',
    ],
    facts: [
      'Les habitants ont surnommé le brouillard « Karl ».',
      'Les cable cars sont un monument historique… qui roule !',
      'Le jean Levi’s a été créé à San Francisco pour les chercheurs d’or.',
    ],
    slang: [
      { en: 'Hella', fr: 'Très (« hella cool » = trop cool)' },
      { en: 'The Bay', fr: 'La baie de San Francisco' },
      { en: 'Startup', fr: 'Une jeune entreprise innovante' },
    ],
  },

  capetown: {
    cityId: 'capetown',
    country: 'Afrique du Sud',
    tagline: 'Entre montagne et océan, la « nation arc-en-ciel ».',
    history: [
      'Les peuples khoïkhoï et san vivent dans la région depuis des millénaires.',
      'En 1652, les Néerlandais y installent une escale de ravitaillement pour leurs navires. Les Britanniques prennent la colonie au début du XIXe siècle.',
      'De 1948 à 1994, l’apartheid impose une séparation raciale très dure.',
      'Nelson Mandela passe 18 de ses 27 années de prison sur Robben Island. Libéré en 1990, il devient président en 1994.',
    ],
    sites: [
      { emoji: '⛰️', name: 'Table Mountain', desc: 'La montagne plate qui domine la ville : en téléphérique ou à pied.' },
      { emoji: '🏝️', name: 'Robben Island', desc: 'L’île-prison de Mandela, visitée avec d’anciens prisonniers.' },
      { emoji: '🐧', name: 'Boulders Beach', desc: 'Une plage où vivent des centaines de manchots.' },
      { emoji: '🧭', name: 'Le cap de Bonne-Espérance', desc: 'Falaises sauvages au bout de la péninsule.' },
      { emoji: '🏘️', name: 'Bo-Kaap', desc: 'Un quartier aux maisons de toutes les couleurs.' },
      { emoji: '🍇', name: 'Les Winelands', desc: 'Vignobles et paysages à une heure de la ville.' },
    ],
    practical: [
      { emoji: '💵', name: 'Monnaie', desc: 'Le rand (ZAR). La carte bancaire est largement acceptée.' },
      { emoji: '🔌', name: 'Prises', desc: 'Type M (grosses fiches rondes) ou C, 230 V : adaptateur nécessaire.' },
      { emoji: '🚗', name: 'Circulation', desc: 'On roule à gauche.' },
      { emoji: '🛡️', name: 'Sécurité', desc: 'Évite de marcher seul la nuit et de montrer tes objets de valeur. Prends un taxi ou un VTC.' },
      { emoji: '💁', name: 'Pourboire', desc: '10 à 15 % au restaurant. On donne aussi quelques rands aux gardiens de parking.' },
      { emoji: '🚨', name: 'Urgences', desc: '112 depuis un portable, 10111 (police).' },
    ],
    food: [
      { emoji: '🍖', name: 'Le braai', desc: 'Le barbecue sud-africain, un vrai moment de partage.' },
      { emoji: '🥘', name: 'Le bobotie', desc: 'Viande hachée épicée et gratinée aux œufs, d’origine malaise.' },
      { emoji: '🥓', name: 'Le biltong', desc: 'De la viande séchée et épicée, à grignoter.' },
      { emoji: '🍩', name: 'Le koeksister', desc: 'Un beignet tressé trempé dans du sirop.' },
    ],
    etiquette: [
      'Salue toujours avant de demander quelque chose : « Hi, how are you? ».',
      '« Now now » veut dire « bientôt »… et « just now », « plus tard » !',
      'Respecte la diversité : le pays a 12 langues officielles.',
      'Ne nourris pas les babouins sur la péninsule du Cap.',
    ],
    facts: [
      'Table Mountain fait partie des 7 merveilles naturelles du monde.',
      'L’expression « nation arc-en-ciel » vient de l’archevêque Desmond Tutu.',
      'C’est près du Cap que se rencontrent presque l’océan Atlantique et l’océan Indien.',
    ],
    slang: [
      { en: 'Howzit!', fr: 'Salut, ça va ?' },
      { en: 'Lekker', fr: 'Super, délicieux' },
      { en: 'Shame', fr: 'Oh, c’est mignon ! / Le pauvre !' },
    ],
  },
};
