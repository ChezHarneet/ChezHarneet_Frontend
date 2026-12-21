/*
 * Original TCF Canada style writing subjects (Expression écrite), written for
 * Chez Harneet. Word limits follow the official exam:
 *   Tâche 1: 60–120 words · Tâche 2: 120–150 words · Tâche 3: 120–180 words.
 */

export type WritingTaskKey = "t1" | "t2" | "t3";

export type WritingSubject = {
  id: string;
  task: WritingTaskKey;
  title: string;
  prompt: string;
  /** Task 3 only: the two short opinions to compare. */
  documents?: Array<{ label: string; text: string }>;
  model: string | null;
  source: "bank" | "admin";
};

export const WRITING_BANK: WritingSubject[] = [
  /* ----------------------------- Tâche 1 ----------------------------- */
  {
    id: "t1-nouveau-logement",
    task: "t1",
    title: "Nouveau logement",
    source: "bank",
    prompt:
      "Vous venez d'emménager dans une nouvelle ville. Vous écrivez un message à votre ami(e) pour lui décrire votre nouveau logement et votre quartier.",
    model:
      "Salut Léa,\n\nJ'espère que tu vas bien ! Ça y est, je suis installée à Montréal depuis une semaine. Mon appartement est petit mais très lumineux : il y a une chambre, un salon avec un grand balcon et une cuisine moderne. Ce que je préfère, c'est la vue sur le parc.\n\nLe quartier est calme et très vivant à la fois. Il y a une boulangerie au coin de la rue, un marché le samedi et une station de métro à cinq minutes à pied.\n\nTu dois absolument venir me voir ! Tu es libre le mois prochain ?\n\nGros bisous,\nHarneet",
  },
  {
    id: "t1-invitation-repas",
    task: "t1",
    title: "Invitation à un repas",
    source: "bank",
    prompt:
      "Vous organisez un repas chez vous samedi prochain. Vous écrivez un message à vos collègues pour les inviter. Précisez la date, l'heure, l'adresse et ce qu'ils peuvent apporter.",
    model:
      "Bonjour à tous,\n\nPour fêter la fin de notre gros projet, je vous invite à un repas chez moi samedi prochain, le 14 mars, à partir de 19 heures. J'habite au 25, rue Saint-Denis, au deuxième étage.\n\nJe prépare un plat indien et le dessert. Si vous voulez, vous pouvez apporter une boisson ou une petite entrée à partager. Vos conjoints sont bien sûr les bienvenus !\n\nMerci de me répondre avant jeudi pour que je puisse prévoir assez de nourriture.\n\nAu plaisir de vous voir,\nHarneet",
  },
  {
    id: "t1-conseils-francais",
    task: "t1",
    title: "Conseils pour apprendre le français",
    source: "bank",
    prompt:
      "Votre voisin(e) veut apprendre le français et vous demande des conseils. Vous lui répondez par message : racontez comment vous avez appris et donnez-lui deux conseils.",
    model:
      "Bonjour Marc,\n\nQuelle bonne idée d'apprendre le français ! Moi, j'ai commencé il y a trois ans. Au début, je suivais un cours en ligne deux fois par semaine, puis j'ai rejoint un club de conversation le samedi matin. C'est là que j'ai vraiment fait des progrès.\n\nJe te donne deux conseils. D'abord, écoute du français tous les jours, même dix minutes : la radio ou des podcasts, par exemple. Ensuite, n'aie pas peur de faire des erreurs et parle le plus possible.\n\nSi tu veux, on peut pratiquer ensemble autour d'un café !\n\nÀ bientôt,\nHarneet",
  },
  {
    id: "t1-absence-cours",
    task: "t1",
    title: "Absence au cours",
    source: "bank",
    prompt:
      "Vous ne pouvez pas aller à votre cours de sport demain. Vous écrivez un message à votre professeur(e) pour vous excuser, expliquer pourquoi et proposer une autre date.",
    model:
      "Bonjour Madame Tremblay,\n\nJe suis désolée, mais je ne pourrai pas venir au cours de natation demain soir. Mon responsable m'a demandé de remplacer une collègue malade et je vais finir le travail très tard.\n\nEst-ce que je pourrais rattraper ce cours la semaine prochaine ? Je suis disponible mardi ou jeudi après 18 heures. Si ce n'est pas possible, je peux aussi venir samedi matin.\n\nMerci beaucoup pour votre compréhension et bonne soirée.\n\nCordialement,\nHarneet Kaur",
  },

  /* ----------------------------- Tâche 2 ----------------------------- */
  {
    id: "t2-benevolat",
    task: "t2",
    title: "Une expérience de bénévolat",
    source: "bank",
    prompt:
      "Vous avez participé à une activité bénévole dans votre ville. Vous écrivez un article sur le blog de votre quartier pour raconter cette expérience et donner envie aux lecteurs de participer.",
    model:
      "Une journée qui m'a changée\n\nLe mois dernier, j'ai passé un samedi à la banque alimentaire de notre quartier, et je n'oublierai jamais cette expérience.\n\nLe matin, nous avons trié des centaines de produits donnés par les habitants : des pâtes, des conserves, des fruits. L'après-midi, nous avons préparé des paniers pour une soixantaine de familles. J'étais fatiguée, mais l'ambiance était formidable : les bénévoles venaient de partout et tout le monde riait en travaillant.\n\nCe qui m'a le plus touchée, c'est le sourire d'une maman qui m'a remerciée en partant. J'ai compris qu'une seule journée peut vraiment aider quelqu'un.\n\nAlors, si vous avez quelques heures libres, n'hésitez pas ! L'organisme cherche toujours des bénévoles, et vous rencontrerez des gens merveilleux. Vous ne le regretterez pas.",
  },
  {
    id: "t2-voyage",
    task: "t2",
    title: "Un voyage inoubliable",
    source: "bank",
    prompt:
      "Vous avez fait un voyage qui vous a beaucoup marqué(e). Vous racontez ce voyage sur un forum de voyageurs : où vous êtes allé(e), avec qui, ce qui s'est passé et pourquoi vous le recommandez.",
    model:
      "Cinq jours magiques en Gaspésie\n\nL'été dernier, je suis partie en Gaspésie avec deux amies, et c'est mon plus beau voyage au Québec.\n\nNous avons loué une voiture à Québec et nous avons suivi la route qui longe le fleuve. Chaque jour, nous nous arrêtions dans un petit village pour manger des fruits de mer. Le meilleur moment, c'était à Percé : nous avons pris le bateau jusqu'à l'île Bonaventure et nous avons vu des milliers de fous de Bassan. Le seul problème, c'est qu'il a plu pendant deux jours, mais cela ne nous a pas empêchées de nous amuser.\n\nJe recommande vraiment ce voyage aux amoureux de la nature. Les paysages sont spectaculaires et les gens sont très accueillants. Mon conseil : réservez vos hébergements à l'avance, car tout est complet en juillet !",
  },
  {
    id: "t2-restaurant",
    task: "t2",
    title: "Avis sur un restaurant",
    source: "bank",
    prompt:
      "Un nouveau restaurant a ouvert dans votre quartier. Vous écrivez un commentaire sur un site d'avis : décrivez le lieu, le repas et le service, puis donnez votre avis.",
    model:
      "Une belle surprise près de chez moi\n\nVendredi soir, j'ai essayé « Chez Nour », le nouveau restaurant libanais de la rue Centrale, avec ma sœur.\n\nLa salle est petite mais chaleureuse, avec des lampes colorées et une musique douce. Nous avons commandé un assortiment de mezzés pour commencer : le houmous était délicieux et le pain sortait du four. Ensuite, j'ai choisi des brochettes de poulet, tendres et bien épicées. Le seul point négatif, c'est le dessert, un peu trop sucré à mon goût.\n\nLe service était rapide et très aimable. Le serveur nous a expliqué chaque plat et nous a même offert un thé à la menthe.\n\nPour environ trente dollars par personne, le rapport qualité-prix est excellent. Je recommande ce restaurant et j'y retournerai sans hésiter. Pensez à réserver le week-end !",
  },
  {
    id: "t2-premier-jour",
    task: "t2",
    title: "Mon premier jour de travail",
    source: "bank",
    prompt:
      "Le journal de votre ville cherche des témoignages sur le premier jour dans un nouvel emploi. Vous racontez votre premier jour de travail et ce que vous en avez retenu.",
    model:
      "Mon premier jour au laboratoire\n\nJe me souviens très bien de mon premier jour comme technicienne dans un laboratoire alimentaire. J'étais si stressée que je suis arrivée trente minutes en avance !\n\nMa responsable m'a accueillie avec un café et m'a présenté toute l'équipe. Ensuite, j'ai suivi une formation sur les règles de sécurité et j'ai observé une collègue qui analysait des échantillons. L'après-midi, on m'a confié ma première tâche : vérifier les étiquettes de plusieurs produits. J'ai fait une petite erreur, mais ma collègue m'a aidée avec beaucoup de patience.\n\nDe cette journée, j'ai retenu une leçon importante : il ne faut jamais avoir peur de poser des questions. Personne ne s'attend à ce qu'un nouvel employé sache tout. Aujourd'hui, c'est moi qui accueille les nouveaux, et je leur dis la même chose.",
  },

  /* ----------------------------- Tâche 3 ----------------------------- */
  {
    id: "t3-teletravail",
    task: "t3",
    title: "Le télétravail",
    source: "bank",
    prompt:
      "Faut-il généraliser le télétravail ? Lisez les deux opinions. Présentez d'abord les deux points de vue (40 à 60 mots environ), puis donnez votre opinion avec des arguments (80 à 120 mots environ).",
    documents: [
      {
        label: "Document 1 · Sophie, comptable",
        text: "Depuis que je travaille chez moi trois jours par semaine, je gagne deux heures par jour. Je suis moins fatiguée, je me concentre mieux et je passe plus de temps avec mes enfants. Pour moi, le télétravail devrait être un droit pour tous.",
      },
      {
        label: "Document 2 · Karim, chef d'équipe",
        text: "Le télétravail isole les employés. Les nouveaux apprennent moins vite, car ils ne peuvent pas observer leurs collègues. Et sans les discussions à la machine à café, l'équipe perd son esprit et sa créativité.",
      },
    ],
    model:
      "Le premier document présente le télétravail comme une vraie amélioration : on gagne du temps de transport, on se concentre mieux et on profite davantage de sa famille. Le second, au contraire, souligne ses dangers : l'isolement des employés, un apprentissage plus difficile pour les nouveaux et la perte de l'esprit d'équipe.\n\nÀ mon avis, il ne faut ni généraliser le télétravail ni l'interdire, mais trouver un équilibre. D'une part, travailler à la maison deux ou trois jours par semaine réduit le stress et la pollution liée aux transports. D'autre part, je pense que les rencontres en personne restent indispensables. Par exemple, quand j'ai commencé mon dernier emploi, j'ai beaucoup appris simplement en écoutant mes collègues au bureau. C'est pourquoi le modèle hybride me semble la meilleure solution : il offre de la liberté aux employés tout en préservant les liens humains.",
  },
  {
    id: "t3-reseaux-sociaux",
    task: "t3",
    title: "Les réseaux sociaux et les adolescents",
    source: "bank",
    prompt:
      "Faut-il interdire les réseaux sociaux aux moins de 16 ans ? Lisez les deux opinions. Présentez d'abord les deux points de vue (40 à 60 mots environ), puis donnez votre opinion avec des arguments (80 à 120 mots environ).",
    documents: [
      {
        label: "Document 1 · Julie, enseignante",
        text: "Mes élèves passent des heures sur leur téléphone. Ils dorment mal, ils se comparent sans cesse aux autres et certains sont victimes de moqueries en ligne. Une interdiction avant 16 ans protégerait leur santé.",
      },
      {
        label: "Document 2 · Thomas, père de famille",
        text: "Interdire ne sert à rien : les jeunes trouveront toujours un moyen de se connecter. Les réseaux sociaux leur permettent aussi de garder contact avec leurs amis et de découvrir le monde. Il vaut mieux leur apprendre à bien les utiliser.",
      },
    ],
    model:
      "Selon le premier document, les réseaux sociaux nuisent aux adolescents : ils perturbent leur sommeil, favorisent la comparaison et exposent au harcèlement. C'est pourquoi l'auteure souhaite les interdire avant 16 ans. Le second auteur pense plutôt qu'une interdiction serait inutile et qu'il est préférable d'éduquer les jeunes à un usage responsable.\n\nPersonnellement, je partage plutôt l'avis du second document. En effet, une interdiction serait très difficile à contrôler, et les adolescents la contourneraient facilement. De plus, ces plateformes ont des aspects positifs : elles permettent de rester en contact avec sa famille à l'étranger ou d'apprendre de nouvelles choses. Cependant, je reconnais que les risques sont réels. Il faudrait donc que l'école et les parents expliquent les dangers aux jeunes et fixent des limites claires, par exemple pas de téléphone dans la chambre le soir. L'éducation me semble plus efficace que l'interdiction.",
  },
  {
    id: "t3-voitures-centre-ville",
    task: "t3",
    title: "Les voitures en centre-ville",
    source: "bank",
    prompt:
      "Faut-il interdire les voitures dans le centre-ville ? Lisez les deux opinions. Présentez d'abord les deux points de vue (40 à 60 mots environ), puis donnez votre opinion avec des arguments (80 à 120 mots environ).",
    documents: [
      {
        label: "Document 1 · Amélie, cycliste",
        text: "Un centre-ville sans voitures, c'est moins de bruit, moins de pollution et plus de sécurité pour les piétons et les vélos. Les villes qui l'ont fait sont devenues plus agréables et les habitants y sont plus heureux.",
      },
      {
        label: "Document 2 · Paul, commerçant",
        text: "Si les voitures disparaissent, mes clients ne viendront plus. Les personnes âgées, les familles avec de jeunes enfants et les gens qui habitent loin ont besoin de leur voiture. Les transports en commun ne sont pas suffisants.",
      },
    ],
    model:
      "Le premier document défend un centre-ville sans voitures, car il serait plus calme, moins pollué et plus sûr pour les piétons et les cyclistes. Le second exprime l'inquiétude d'un commerçant : sans voitures, il risque de perdre des clients, et certaines personnes, comme les personnes âgées, dépendent de leur véhicule.\n\nPour ma part, je suis favorable à cette mesure, à condition qu'elle soit bien préparée. Tout d'abord, la pollution et le bruit sont de vrais problèmes de santé dans les grandes villes. Ensuite, les rues piétonnes attirent souvent plus de promeneurs, et donc plus de clients pour les commerces. Néanmoins, les inquiétudes du commerçant sont légitimes. La ville devrait donc d'abord améliorer les transports en commun, créer des parkings à l'entrée du centre et autoriser les livraisons et les véhicules des personnes handicapées. Ainsi, tout le monde pourrait en profiter.",
  },
  {
    id: "t3-application-langue",
    task: "t3",
    title: "Apprendre une langue avec une application",
    source: "bank",
    prompt:
      "Peut-on apprendre une langue seulement avec une application ? Lisez les deux opinions. Présentez d'abord les deux points de vue (40 à 60 mots environ), puis donnez votre opinion avec des arguments (80 à 120 mots environ).",
    documents: [
      {
        label: "Document 1 · Ravi, étudiant",
        text: "J'apprends l'espagnol avec une application depuis un an. C'est gratuit, je peux pratiquer dans le bus et les petits jeux me motivent chaque jour. Je n'ai pas besoin d'un professeur.",
      },
      {
        label: "Document 2 · Claire, professeure de langues",
        text: "Une application aide à mémoriser du vocabulaire, mais elle ne remplace pas une vraie conversation. Pour parler couramment, il faut quelqu'un qui corrige vos erreurs et qui vous pousse à vous exprimer.",
      },
    ],
    model:
      "D'après le premier document, une application suffit pour apprendre une langue : elle est gratuite, pratique et motivante grâce aux jeux. La seconde auteure reconnaît son utilité pour le vocabulaire, mais elle affirme qu'un professeur reste nécessaire pour corriger les erreurs et apprendre à parler.\n\nJe suis plutôt d'accord avec la professeure. Bien sûr, les applications sont un excellent outil pour commencer et pour réviser un peu chaque jour. Moi-même, j'en utilise une pour apprendre de nouveaux mots. Toutefois, une application ne peut pas vraiment évaluer notre prononciation ni nous apprendre à réagir dans une vraie discussion. Par exemple, beaucoup de mes élèves connaissent des centaines de mots, mais ils bloquent quand ils doivent répondre à une question à l'oral. À mon avis, la meilleure méthode consiste donc à combiner les deux : l'application pour la pratique quotidienne et un cours pour communiquer.",
  },
];
