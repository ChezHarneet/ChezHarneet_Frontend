import type { ReadingQuestion } from "./reading-section";

/*
 * Compréhension écrite, Test 3. Original texts written for Chez Harneet.
 * [[...]] marks the line that proves the answer. answer: 0 = A, 1 = B, 2 = C, 3 = D.
 * Order follows the exam: 1-4 A1, 5-10 A2, 11-19 B1, 20-29 B2, 30-35 C1, 36-39 C2.
 */
const questions: ReadingQuestion[] = [
  {
    "text": "Bonjour Tom,\nJe suis déjà partie au travail. [[Tes clés sont sur la table de la cuisine.]] Ferme bien la porte, s'il te plaît.\nBonne journée !\nMaman",
    "textEn": "Hello Tom,\nI have already left for work. [[Your keys are on the kitchen table.]] Please close the door properly.\nHave a good day!\nMum",
    "question": "Où sont les clés de Tom ?",
    "questionEn": "Where are Tom's keys?",
    "options": [
      "Dans son sac",
      "Au travail de sa mère",
      "Dans la cuisine",
      "Sous la porte d'entrée"
    ],
    "optionsEn": [
      "In his bag",
      "At his mother's work",
      "In the kitchen",
      "Under the front door"
    ],
    "answer": 2,
    "why": "The note says \"sur la table de la cuisine\". So the keys are in the kitchen.",
    "whyNot": "A: no bag is mentioned. B: his mother is at work, but the keys are at home. D: Tom must close the door, the keys are not under it.",
    "vocab": [
      [
        "déjà",
        "already"
      ],
      [
        "partir",
        "to leave"
      ],
      [
        "les clés",
        "the keys"
      ],
      [
        "la cuisine",
        "the kitchen"
      ],
      [
        "fermer",
        "to close"
      ],
      [
        "la porte",
        "the door"
      ],
      [
        "bonne journée",
        "have a good day"
      ]
    ]
  },
  {
    "text": "SALLE D'EXAMEN\n[[Éteignez votre téléphone avant d'entrer.]]\nMettez votre sac au fond de la salle.\nGardez seulement un stylo et une pièce d'identité.",
    "textEn": "EXAM ROOM\n[[Turn off your phone before entering.]]\nPut your bag at the back of the room.\nKeep only a pen and a piece of ID.",
    "question": "Qu'est-ce qu'il faut faire avant d'entrer ?",
    "questionEn": "What must you do before entering?",
    "options": [
      "Éteindre son téléphone",
      "Laisser son sac à l'entrée",
      "Montrer son stylo",
      "Appeler le professeur au téléphone"
    ],
    "optionsEn": [
      "Turn off your phone",
      "Leave your bag at the entrance",
      "Show your pen",
      "Call the teacher on the phone"
    ],
    "answer": 0,
    "why": "\"Éteignez votre téléphone\" is an order: turn off your phone.",
    "whyNot": "B: the bag goes at the back of the room, not at the entrance. C: you keep the pen, you do not show it. D: you do not call anyone.",
    "vocab": [
      [
        "éteindre",
        "to turn off"
      ],
      [
        "avant de",
        "before"
      ],
      [
        "entrer",
        "to enter"
      ],
      [
        "un sac",
        "a bag"
      ],
      [
        "au fond de",
        "at the back of"
      ],
      [
        "garder",
        "to keep"
      ],
      [
        "un stylo",
        "a pen"
      ],
      [
        "une pièce d'identité",
        "a piece of ID"
      ]
    ]
  },
  {
    "text": "Coucou Léo,\nJe suis au supermarché. [[Est-ce qu'il y a encore du lait à la maison ?]] Réponds-moi vite, je suis presque à la caisse !\nInès",
    "textEn": "Hi Léo,\nI am at the supermarket. [[Is there still some milk at home?]] Answer me quickly, I am almost at the checkout!\nInès",
    "question": "Pourquoi Inès écrit-elle à Léo ?",
    "questionEn": "Why does Inès write to Léo?",
    "options": [
      "Pour lui donner rendez-vous au magasin",
      "Pour l'inviter à manger",
      "Pour lui dire merci",
      "Pour lui poser une question"
    ],
    "optionsEn": [
      "To arrange to meet him at the store",
      "To invite him to eat",
      "To say thank you",
      "To ask him a question"
    ],
    "answer": 3,
    "why": "She asks \"Est-ce qu'il y a encore du lait\" and wants a quick answer. So she is asking a question.",
    "whyNot": "A: Inès is at the supermarket, but she does not ask Léo to come. B and C: no invitation and no thank you.",
    "vocab": [
      [
        "le supermarché",
        "the supermarket"
      ],
      [
        "encore",
        "still"
      ],
      [
        "le lait",
        "the milk"
      ],
      [
        "à la maison",
        "at home"
      ],
      [
        "répondre",
        "to answer"
      ],
      [
        "presque",
        "almost"
      ],
      [
        "la caisse",
        "the checkout"
      ]
    ]
  },
  {
    "text": "[[À LOUER]]\nGrande chambre claire, près du métro. 650 $ par mois, internet compris. Libre le 1er juin.\nAppelez Rosa au 555-0178.",
    "textEn": "[[FOR RENT]]\nLarge bright room, near the metro. $650 per month, internet included. Available June 1.\nCall Rosa at 555-0178.",
    "question": "Qu'est-ce que Rosa propose ?",
    "questionEn": "What is Rosa offering?",
    "options": [
      "Un abonnement internet",
      "Un logement",
      "Un travail",
      "Un voyage au mois de juin"
    ],
    "optionsEn": [
      "An internet plan",
      "A place to live",
      "A job",
      "A trip in June"
    ],
    "answer": 1,
    "why": "\"À louer\" means \"for rent\", and the text describes a room. A room to live in is \"un logement\".",
    "whyNot": "A: internet is only included in the price. C: no job is mentioned. D: June 1 is the day when the room is free.",
    "vocab": [
      [
        "à louer",
        "for rent"
      ],
      [
        "une chambre",
        "a bedroom, a room"
      ],
      [
        "clair",
        "bright"
      ],
      [
        "près de",
        "near"
      ],
      [
        "par mois",
        "per month"
      ],
      [
        "compris",
        "included"
      ],
      [
        "libre",
        "free, available"
      ],
      [
        "un logement",
        "a place to live"
      ]
    ]
  },
  {
    "text": "Bonjour Amir,\nJe travaille samedi matin et toi, tu travailles dimanche. Ma sœur se marie samedi ! [[Est-ce que tu peux prendre ma place samedi ? Moi, je viens dimanche à ta place.]]\nMerci de me répondre avant mercredi.\nClara",
    "textEn": "Hello Amir,\nI work on Saturday morning and you work on Sunday. My sister is getting married on Saturday! [[Can you take my place on Saturday? I'll come on Sunday instead of you.]]\nPlease answer me before Wednesday.\nClara",
    "question": "Que demande Clara à son collègue ?",
    "questionEn": "What does Clara ask her colleague?",
    "options": [
      "De venir au mariage de sa sœur",
      "De travailler avec elle",
      "De finir plus tôt samedi",
      "D'échanger leurs jours"
    ],
    "optionsEn": [
      "To come to her sister's wedding",
      "To work with her",
      "To finish earlier on Saturday",
      "To swap their days"
    ],
    "answer": 3,
    "why": "Amir works on Saturday and Clara works on Sunday: they change places. \"Échanger\" means to swap.",
    "whyNot": "A: the wedding is the reason, not an invitation. B: they work on different days. C: she does not want to work on Saturday at all.",
    "vocab": [
      [
        "samedi matin",
        "Saturday morning"
      ],
      [
        "se marier",
        "to get married"
      ],
      [
        "prendre la place de",
        "to take the place of"
      ],
      [
        "à ta place",
        "instead of you"
      ],
      [
        "avant",
        "before"
      ],
      [
        "échanger",
        "to swap"
      ],
      [
        "un collègue",
        "a colleague"
      ]
    ]
  },
  {
    "text": "HÔTEL BEAU RIVAGE\nChers clients,\n[[Le petit déjeuner est servi de 7 h à 10 h, au premier étage.]] Il est compris dans le prix de la chambre. Pour un repas dans votre chambre, appelez le 9.",
    "textEn": "BEAU RIVAGE HOTEL\nDear guests,\n[[Breakfast is served from 7 a.m. to 10 a.m., on the first floor.]] It is included in the price of the room. For a meal in your room, dial 9.",
    "question": "Que peut faire un client à 8 heures, au premier étage ?",
    "questionEn": "What can a guest do at 8 a.m. on the first floor?",
    "options": [
      "Payer sa chambre",
      "Manger",
      "Appeler la réception de l'hôtel",
      "Quitter l'hôtel"
    ],
    "optionsEn": [
      "Pay for the room",
      "Eat",
      "Call the hotel reception",
      "Leave the hotel"
    ],
    "answer": 1,
    "why": "8 a.m. is between 7 and 10, when breakfast is served on that floor. So the guest can eat.",
    "whyNot": "A: \"compris dans le prix\" gives the price, but you do not pay there. C: you call 9 from your room. D: leaving is not mentioned.",
    "vocab": [
      [
        "le petit déjeuner",
        "breakfast"
      ],
      [
        "servir",
        "to serve"
      ],
      [
        "le premier étage",
        "the first floor (one floor up)"
      ],
      [
        "compris",
        "included"
      ],
      [
        "le prix",
        "the price"
      ],
      [
        "un repas",
        "a meal"
      ],
      [
        "quitter",
        "to leave"
      ]
    ]
  },
  {
    "text": "Mesdames et messieurs,\n[[Le train pour Ottawa, départ 14 h 20, partira du quai 6 et non du quai 2.]] L'heure de départ ne change pas. Merci de garder votre billet avec vous.",
    "textEn": "Ladies and gentlemen,\n[[The train to Ottawa, leaving at 2:20 p.m., will leave from platform 6 and not from platform 2.]] The departure time does not change. Please keep your ticket with you.",
    "question": "Qu'est-ce que cette annonce signale ?",
    "questionEn": "What does this announcement say?",
    "options": [
      "Un changement de quai",
      "Un retard de vingt minutes",
      "Un train annulé",
      "Un nouveau prix pour les billets"
    ],
    "optionsEn": [
      "A change of platform",
      "A twenty-minute delay",
      "A cancelled train",
      "A new price for tickets"
    ],
    "answer": 0,
    "why": "\"Du quai 6 et non du quai 2\": the platform is different.",
    "whyNot": "B: \"L'heure de départ ne change pas\", so there is no delay. C: the train leaves. D: you only keep your ticket with you.",
    "vocab": [
      [
        "un départ",
        "a departure"
      ],
      [
        "le quai",
        "the platform"
      ],
      [
        "partir",
        "to leave"
      ],
      [
        "changer",
        "to change"
      ],
      [
        "garder",
        "to keep"
      ],
      [
        "un billet",
        "a ticket"
      ],
      [
        "un retard",
        "a delay"
      ],
      [
        "annulé",
        "cancelled"
      ]
    ]
  },
  {
    "text": "Chère Mina,\nNous sommes à Vancouver depuis lundi. L'hôtel est un peu vieux et les restaurants sont chers. [[Mais hier, nous avons fait du vélo au bord de la mer : c'était magnifique, mon meilleur souvenir !]] Demain, nous visitons un musée.\nBisous,\nOlivier",
    "textEn": "Dear Mina,\nWe have been in Vancouver since Monday. The hotel is a bit old and the restaurants are expensive. [[But yesterday we went cycling by the sea: it was wonderful, my best memory!]] Tomorrow we are visiting a museum.\nLove,\nOlivier",
    "question": "Qu'est-ce qu'Olivier a préféré ?",
    "questionEn": "What did Olivier like best?",
    "options": [
      "La visite du musée",
      "Son hôtel",
      "La promenade à vélo",
      "Les restaurants de la ville"
    ],
    "optionsEn": [
      "The visit to the museum",
      "His hotel",
      "The bike ride",
      "The restaurants of the city"
    ],
    "answer": 2,
    "why": "\"Mon meilleur souvenir\" shows what he liked best. He is talking about cycling by the sea.",
    "whyNot": "A: the museum is tomorrow. B: the hotel is old. D: the restaurants are expensive.",
    "vocab": [
      [
        "depuis lundi",
        "since Monday"
      ],
      [
        "vieux",
        "old"
      ],
      [
        "cher",
        "expensive"
      ],
      [
        "hier",
        "yesterday"
      ],
      [
        "faire du vélo",
        "to cycle"
      ],
      [
        "au bord de la mer",
        "by the sea"
      ],
      [
        "un souvenir",
        "a memory"
      ],
      [
        "demain",
        "tomorrow"
      ]
    ]
  },
  {
    "text": "PARC DES ÉRABLES\nLes chiens sont les bienvenus dans le parc.\n[[Ils doivent rester en laisse.]]\nRamassez leurs crottes : des sacs gratuits sont à l'entrée.\nL'aire de jeux est réservée aux enfants.",
    "textEn": "ÉRABLES PARK\nDogs are welcome in the park.\n[[They must stay on a leash.]]\nPick up after them: free bags are at the entrance.\nThe playground is for children only.",
    "question": "Que doit faire le propriétaire d'un chien ?",
    "questionEn": "What must a dog owner do?",
    "options": [
      "Acheter des sacs à l'entrée",
      "Tenir son chien",
      "Rester hors du parc",
      "Jouer avec lui dans l'aire de jeux"
    ],
    "optionsEn": [
      "Buy bags at the entrance",
      "Hold his dog",
      "Stay out of the park",
      "Play with it in the playground"
    ],
    "answer": 1,
    "why": "\"En laisse\" means on a leash: the owner must hold the dog.",
    "whyNot": "A: the bags are free. C: dogs are \"les bienvenus\" (welcome). D: the playground is only for children.",
    "vocab": [
      [
        "un chien",
        "a dog"
      ],
      [
        "bienvenu",
        "welcome"
      ],
      [
        "une laisse",
        "a leash"
      ],
      [
        "ramasser",
        "to pick up"
      ],
      [
        "les crottes",
        "droppings"
      ],
      [
        "gratuit",
        "free"
      ],
      [
        "une aire de jeux",
        "a playground"
      ],
      [
        "un propriétaire",
        "an owner"
      ]
    ]
  },
  {
    "text": "GYM TONUS\nVous voulez essayer notre salle de sport ?\n[[Votre première séance est gratuite !]]\nEnsuite, l'abonnement coûte 35 $ par mois. Apportez une serviette et des chaussures propres.",
    "textEn": "TONUS GYM\nWould you like to try our gym?\n[[Your first session is free!]]\nAfter that, membership costs $35 per month. Bring a towel and clean shoes.",
    "question": "Que propose la salle aux nouveaux clients ?",
    "questionEn": "What does the gym offer new customers?",
    "options": [
      "Une serviette en cadeau",
      "Un mois d'abonnement gratuit",
      "Des chaussures de sport",
      "Un essai sans payer"
    ],
    "optionsEn": [
      "A towel as a gift",
      "A free month of membership",
      "Sports shoes",
      "A trial without paying"
    ],
    "answer": 3,
    "why": "The first session is \"gratuite\". You try the gym and you do not pay: \"un essai sans payer\".",
    "whyNot": "A and C: you must bring your own towel and shoes. B: trap, only the first session is free, not the month.",
    "vocab": [
      [
        "essayer",
        "to try"
      ],
      [
        "une salle de sport",
        "a gym"
      ],
      [
        "une séance",
        "a session"
      ],
      [
        "gratuit",
        "free"
      ],
      [
        "un abonnement",
        "a membership"
      ],
      [
        "une serviette",
        "a towel"
      ],
      [
        "propre",
        "clean"
      ],
      [
        "un essai",
        "a trial"
      ]
    ]
  },
  {
    "text": "Madame,\nJe suis inscrite à votre cours de français du mardi soir et j'en suis très contente. Mais je viens de trouver un emploi et je termine désormais à 20 heures. [[Serait-il possible de rejoindre le groupe du samedi matin ?]] Je ne voudrais surtout pas arrêter avant l'examen.\nCordialement,\nGurpreet Gill",
    "textEn": "Dear Madam,\nI am registered in your Tuesday evening French class and I am very happy with it. But I have just found a job and I now finish at 8 p.m. [[Would it be possible to join the Saturday morning group?]] I really would not want to stop before the exam.\nRegards,\nGurpreet Gill",
    "question": "Pourquoi Gurpreet écrit-elle à l'école ?",
    "questionEn": "Why does Gurpreet write to the school?",
    "options": [
      "Pour changer de groupe",
      "Pour arrêter le cours",
      "Pour se plaindre du professeur",
      "Pour demander la date de l'examen"
    ],
    "optionsEn": [
      "To change groups",
      "To stop the class",
      "To complain about the teacher",
      "To ask for the date of the exam"
    ],
    "answer": 0,
    "why": "She asks to \"rejoindre le groupe du samedi matin\". She wants another group because of her new job.",
    "whyNot": "B: she does not want to stop. C: she is \"très contente\". D: she speaks of the exam, but does not ask the date.",
    "vocab": [
      [
        "être inscrit à",
        "to be registered in"
      ],
      [
        "content de",
        "happy with"
      ],
      [
        "venir de",
        "to have just"
      ],
      [
        "un emploi",
        "a job"
      ],
      [
        "désormais",
        "from now on"
      ],
      [
        "rejoindre",
        "to join"
      ],
      [
        "surtout pas",
        "certainly not"
      ],
      [
        "arrêter",
        "to stop"
      ]
    ]
  },
  {
    "text": "Devant la mairie de Rosemère, un réfrigérateur est installé sur le trottoir. Il est ouvert jour et nuit. [[Chacun peut y déposer la nourriture qu'il ne mangera pas ; chacun peut aussi se servir, sans rien demander à personne.]] « Au début, on craignait les vols, sourit une bénévole. Mais comment voler ce qui est donné ? »",
    "textEn": "In front of Rosemère town hall, a fridge stands on the sidewalk. It is open day and night. [[Anyone can leave food there that they will not eat; anyone can also help themselves, without asking anybody.]] \"At first we were afraid of theft,\" smiles a volunteer. \"But how can you steal what is given?\"",
    "question": "Quel est le principe de ce réfrigérateur ?",
    "questionEn": "What is the idea behind this fridge?",
    "options": [
      "Vendre des repas la nuit",
      "Garder les courses des habitants",
      "Partager la nourriture",
      "Nourrir les employés de la mairie"
    ],
    "optionsEn": [
      "To sell meals at night",
      "To store residents' shopping",
      "To share food",
      "To feed the town hall employees"
    ],
    "answer": 2,
    "why": "People leave food and other people take it. That is sharing (\"partager\").",
    "whyNot": "A: the food is given, not sold. B: people leave what they will not eat. D: it is for everyone, the town hall is only the place.",
    "vocab": [
      [
        "la mairie",
        "the town hall"
      ],
      [
        "un trottoir",
        "a sidewalk"
      ],
      [
        "déposer",
        "to leave, to put down"
      ],
      [
        "la nourriture",
        "food"
      ],
      [
        "se servir",
        "to help oneself"
      ],
      [
        "craindre",
        "to fear"
      ],
      [
        "un vol",
        "a theft"
      ],
      [
        "un bénévole",
        "a volunteer"
      ],
      [
        "partager",
        "to share"
      ]
    ]
  },
  {
    "text": "Bonjour Monsieur Diallo,\nMerci d'être venu à l'entretien. Nous avons choisi une personne plus expérimentée pour le poste de comptable. [[Votre profil nous a cependant beaucoup plu : un poste d'assistant se libère en mai et nous aimerions vous le proposer.]] Seriez-vous intéressé ?\nNathalie Roy, ressources humaines",
    "textEn": "Hello Mr. Diallo,\nThank you for coming to the interview. We have chosen a more experienced person for the accountant position. [[However, we liked your profile very much: an assistant position opens in May and we would like to offer it to you.]] Would you be interested?\nNathalie Roy, human resources",
    "question": "Que se passe-t-il pour M. Diallo ?",
    "questionEn": "What is happening with Mr. Diallo?",
    "options": [
      "Il est engagé comme comptable",
      "On lui offre un autre poste",
      "Il doit passer un deuxième entretien",
      "On lui demande plus d'informations sur son profil"
    ],
    "optionsEn": [
      "He is hired as an accountant",
      "He is offered another job",
      "He must have a second interview",
      "He is asked for more information about his profile"
    ],
    "answer": 1,
    "why": "He does not get the accountant job, but the company wants to give him \"un poste d'assistant\". That is another job.",
    "whyNot": "A: another person was chosen. C: no second interview is mentioned. D: the company already likes his profile.",
    "vocab": [
      [
        "un entretien",
        "an interview"
      ],
      [
        "expérimenté",
        "experienced"
      ],
      [
        "un poste",
        "a job, a position"
      ],
      [
        "un comptable",
        "an accountant"
      ],
      [
        "cependant",
        "however"
      ],
      [
        "plaire à",
        "to please"
      ],
      [
        "se libérer",
        "to become free"
      ],
      [
        "proposer",
        "to offer"
      ]
    ]
  },
  {
    "text": "Trois fois par semaine, le camion d'André s'arrête dans des villages où la dernière épicerie a fermé. Fruits, pain, journaux : on y trouve l'essentiel. « C'est un peu plus cher qu'en ville, reconnaît Odile, 81 ans. [[Mais André me demande de mes nouvelles. Certains jours, c'est la seule personne à qui je parle. »]]",
    "textEn": "Three times a week, André's truck stops in villages where the last grocery store has closed. Fruit, bread, newspapers: you find the basics there. \"It's a bit more expensive than in town,\" admits Odile, 81. [[\"But André asks how I am. Some days, he is the only person I talk to.\"]]",
    "question": "Pourquoi Odile apprécie-t-elle le camion d'André ?",
    "questionEn": "Why does Odile like André's truck?",
    "options": [
      "Ses prix sont plus bas",
      "Ses produits sont plus frais",
      "Il passe chaque jour de la semaine",
      "Il lui apporte un contact humain"
    ],
    "optionsEn": [
      "Its prices are lower",
      "Its products are fresher",
      "It comes every day of the week",
      "It brings her human contact"
    ],
    "answer": 3,
    "why": "André is sometimes \"la seule personne à qui je parle\". What she likes is talking with someone.",
    "whyNot": "A: it is \"un peu plus cher\". B: she does not say that. C: it comes three times a week.",
    "vocab": [
      [
        "un camion",
        "a truck"
      ],
      [
        "s'arrêter",
        "to stop"
      ],
      [
        "une épicerie",
        "a grocery store"
      ],
      [
        "fermer",
        "to close"
      ],
      [
        "l'essentiel",
        "the basics"
      ],
      [
        "reconnaître",
        "to admit"
      ],
      [
        "demander des nouvelles",
        "to ask how someone is"
      ],
      [
        "la seule personne",
        "the only person"
      ]
    ]
  },
  {
    "text": "Sur un grand terrain glacé, des voitures tournent sur elles-mêmes. Personne ne s'inquiète : c'est un cours. « Je viens du sud de l'Inde, je n'avais jamais conduit sur la neige », raconte Arjun. [[Le moniteur lui demande de freiner trop fort, exprès, puis lui montre comment reprendre le contrôle.]] À la fin de la journée, Arjun a mal au dos, mais il n'a plus peur.",
    "textEn": "On a large icy field, cars are spinning around. Nobody is worried: it is a class. \"I come from the south of India, I had never driven on snow,\" says Arjun. [[The instructor asks him to brake too hard, on purpose, then shows him how to regain control.]] At the end of the day Arjun's back hurts, but he is no longer afraid.",
    "question": "Qu'apprend-on dans ce cours ?",
    "questionEn": "What do people learn in this class?",
    "options": [
      "À réparer une voiture en panne",
      "À éviter de conduire l'hiver",
      "À maîtriser sa voiture sur la glace",
      "À devenir moniteur dans une école de conduite"
    ],
    "optionsEn": [
      "To repair a broken-down car",
      "To avoid driving in winter",
      "To control your car on ice",
      "To become an instructor in a driving school"
    ],
    "answer": 2,
    "why": "The field is \"glacé\" (icy) and the instructor shows \"comment reprendre le contrôle\". \"Maîtriser\" means to control.",
    "whyNot": "A: no car is repaired. B: the goal is to drive in winter without fear. D: Arjun is a student, not a future instructor.",
    "vocab": [
      [
        "un terrain",
        "a field"
      ],
      [
        "glacé",
        "icy"
      ],
      [
        "tourner sur soi-même",
        "to spin around"
      ],
      [
        "conduire",
        "to drive"
      ],
      [
        "un moniteur",
        "an instructor"
      ],
      [
        "freiner",
        "to brake"
      ],
      [
        "exprès",
        "on purpose"
      ],
      [
        "reprendre le contrôle",
        "to regain control"
      ],
      [
        "maîtriser",
        "to control, to master"
      ]
    ]
  },
  {
    "text": "Pour leur mariage, Jade et Simon avaient déjà tout : la vaisselle, les draps, même la machine à café. [[« Nous avons donc demandé à chaque invité d'écrire sa meilleure recette de famille »]], explique Jade. Ils en ont reçu cent douze. Certaines sont tachées de sauce, d'autres racontent la vie d'une grand-mère. Le couple en a fait un livre, offert à tous les invités.",
    "textEn": "For their wedding, Jade and Simon already had everything: dishes, sheets, even the coffee machine. [[\"So we asked each guest to write their best family recipe,\"]] explains Jade. They received one hundred and twelve. Some are stained with sauce, others tell the story of a grandmother's life. The couple made a book from them, given to all the guests.",
    "question": "Qu'est-ce que les mariés ont voulu recevoir ?",
    "questionEn": "What did the couple want to receive?",
    "options": [
      "Des recettes",
      "De la vaisselle",
      "De l'argent pour un voyage",
      "Des livres de cuisine anciens"
    ],
    "optionsEn": [
      "Recipes",
      "Dishes",
      "Money for a trip",
      "Old cookbooks"
    ],
    "answer": 0,
    "why": "They asked each guest \"d'écrire sa meilleure recette de famille\". So they wanted recipes.",
    "whyNot": "B: they already had dishes. C: money is not mentioned. D: trap, there is a book, but the couple made it after the wedding.",
    "vocab": [
      [
        "un mariage",
        "a wedding"
      ],
      [
        "la vaisselle",
        "dishes"
      ],
      [
        "les draps",
        "sheets"
      ],
      [
        "un invité",
        "a guest"
      ],
      [
        "une recette",
        "a recipe"
      ],
      [
        "recevoir",
        "to receive"
      ],
      [
        "taché",
        "stained"
      ],
      [
        "raconter",
        "to tell"
      ],
      [
        "offrir",
        "to give, to offer"
      ]
    ]
  },
  {
    "text": "« Je chante faux et alors ? » C'est le nom d'une chorale née à Sherbrooke. Pas de test à l'entrée, pas de solistes, et un concert par an devant des amis prévenus. [[« Ailleurs, on m'avait conseillé de bouger les lèvres sans faire de bruit, se souvient Paul. Ici, on m'a dit : plus fort ! »]] La chorale refuse maintenant du monde, faute de chaises.",
    "textEn": "\"I sing out of tune, so what?\" That is the name of a choir born in Sherbrooke. No test to get in, no soloists, and one concert a year in front of friends who have been warned. [[\"Elsewhere, people had advised me to move my lips without making a sound,\" Paul remembers. \"Here, they told me: louder!\"]] The choir now turns people away, for lack of chairs.",
    "question": "Qu'est-ce qui rend cette chorale différente ?",
    "questionEn": "What makes this choir different?",
    "options": [
      "On y chante sans faire de bruit",
      "On y accepte les mauvais chanteurs",
      "On y prépare de futurs solistes",
      "On y donne des concerts toutes les semaines"
    ],
    "optionsEn": [
      "People sing there without making a sound",
      "It accepts bad singers",
      "It prepares future soloists",
      "It gives concerts every week"
    ],
    "answer": 1,
    "why": "\"Je chante faux\" means \"I sing out of tune\". There is no test, and Paul is even told to sing louder.",
    "whyNot": "A: trap, this was the advice in another choir. C: there are no soloists. D: there is one concert per year.",
    "vocab": [
      [
        "chanter faux",
        "to sing out of tune"
      ],
      [
        "et alors ?",
        "so what?"
      ],
      [
        "une chorale",
        "a choir"
      ],
      [
        "prévenu",
        "warned"
      ],
      [
        "ailleurs",
        "elsewhere"
      ],
      [
        "conseiller",
        "to advise"
      ],
      [
        "les lèvres",
        "lips"
      ],
      [
        "plus fort",
        "louder"
      ],
      [
        "faute de",
        "for lack of"
      ]
    ]
  },
  {
    "text": "Depuis mars, on roule à 30 km/h dans tout le centre de Lormont. Les automobilistes prédisaient des bouchons sans fin ; les trajets n'ont augmenté que d'une minute. Les accidents, déjà rares, sont restés stables. [[Ce que les habitants remarquent surtout, c'est qu'ils peuvent de nouveau dormir la fenêtre ouverte.]]",
    "textEn": "Since March, people have been driving at 30 km/h throughout the centre of Lormont. Drivers predicted endless traffic jams; trips have only increased by one minute. Accidents, already rare, have stayed stable. [[What residents notice above all is that they can sleep with the window open again.]]",
    "question": "Quel changement les habitants remarquent-ils ?",
    "questionEn": "What change do residents notice?",
    "options": [
      "Des bouchons plus longs",
      "Une forte baisse des accidents",
      "Une hausse du prix du stationnement",
      "Une ville plus silencieuse"
    ],
    "optionsEn": [
      "Longer traffic jams",
      "A big drop in accidents",
      "A rise in the price of parking",
      "A quieter city"
    ],
    "answer": 3,
    "why": "If people can sleep with the window open, there is less noise from the street. The city is quieter.",
    "whyNot": "A: trips are only one minute longer. B: accidents \"sont restés stables\". C: parking is not mentioned.",
    "vocab": [
      [
        "rouler",
        "to drive"
      ],
      [
        "un automobiliste",
        "a driver"
      ],
      [
        "prédire",
        "to predict"
      ],
      [
        "un bouchon",
        "a traffic jam"
      ],
      [
        "un trajet",
        "a trip"
      ],
      [
        "augmenter",
        "to increase"
      ],
      [
        "un habitant",
        "a resident"
      ],
      [
        "remarquer",
        "to notice"
      ],
      [
        "une fenêtre",
        "a window"
      ]
    ]
  },
  {
    "text": "En janvier, Maëlle a supprimé ses réseaux sociaux pour un mois. « La première semaine, je prenais mon téléphone sans raison, comme si ma main décidait seule. » Puis elle a lu quatre romans. En février, elle est revenue sur les réseaux. [[« Mais j'ai enlevé les notifications et je n'ouvre plus les applications que le soir, vingt minutes. »]]",
    "textEn": "In January, Maëlle deleted her social networks for a month. \"The first week, I picked up my phone for no reason, as if my hand decided on its own.\" Then she read four novels. In February, she came back to the networks. [[\"But I removed the notifications and now I only open the apps in the evening, for twenty minutes.\"]]",
    "question": "Quelle est la situation de Maëlle aujourd'hui ?",
    "questionEn": "What is Maëlle's situation today?",
    "options": [
      "Elle a quitté les réseaux pour toujours",
      "Elle a repris ses anciennes habitudes",
      "Elle utilise moins les réseaux",
      "Elle écrit un roman sur son expérience"
    ],
    "optionsEn": [
      "She has left the networks for good",
      "She has gone back to her old habits",
      "She uses the networks less",
      "She is writing a novel about her experience"
    ],
    "answer": 2,
    "why": "She opens the apps only in the evening, for twenty minutes. So she uses them less than before.",
    "whyNot": "A: she came back in February. B: she removed the notifications and limits her time. D: she read novels, she does not write one.",
    "vocab": [
      [
        "supprimer",
        "to delete"
      ],
      [
        "les réseaux sociaux",
        "social networks"
      ],
      [
        "sans raison",
        "for no reason"
      ],
      [
        "un roman",
        "a novel"
      ],
      [
        "revenir",
        "to come back"
      ],
      [
        "enlever",
        "to remove"
      ],
      [
        "ne… plus que",
        "now only"
      ],
      [
        "une habitude",
        "a habit"
      ]
    ]
  },
  {
    "text": "Un paquet de pâtes livré en dix minutes : la promesse amuse, puis devient une habitude. On oublie vite ce qu'elle suppose. Dans des locaux sans fenêtre, des préparateurs courent entre les rayons, chronomètre à l'écran. [[Dehors, des livreurs payés à la course brûlent les feux, parce qu'une minute perdue est une commande perdue.]] Le client, lui, n'était même pas pressé.",
    "textEn": "A packet of pasta delivered in ten minutes: the promise is amusing, then becomes a habit. We quickly forget what it involves. In windowless premises, order pickers run between the shelves, with a timer on the screen. [[Outside, couriers paid per trip run red lights, because a lost minute is a lost order.]] The customer was not even in a hurry.",
    "question": "Que critique l'auteur dans la livraison ultrarapide ?",
    "questionEn": "What does the author criticise about ultra-fast delivery?",
    "options": [
      "La qualité des produits livrés",
      "Les conditions des travailleurs",
      "Les nombreux retards des livreurs",
      "Le prix payé par les clients pressés"
    ],
    "optionsEn": [
      "The quality of the products delivered",
      "The workers' conditions",
      "The couriers' many delays",
      "The price paid by customers in a hurry"
    ],
    "answer": 1,
    "why": "Workers run with a timer, in places with no windows, and couriers take risks. These are bad working conditions.",
    "whyNot": "A: quality is not mentioned. C: the couriers go too fast, they are not late. D: the customer \"n'était même pas pressé\", and the price is not discussed.",
    "vocab": [
      [
        "livrer",
        "to deliver"
      ],
      [
        "une promesse",
        "a promise"
      ],
      [
        "supposer",
        "to involve, to imply"
      ],
      [
        "des locaux",
        "premises"
      ],
      [
        "un rayon",
        "a shelf, an aisle"
      ],
      [
        "un chronomètre",
        "a timer"
      ],
      [
        "un livreur",
        "a courier"
      ],
      [
        "brûler un feu",
        "to run a red light"
      ],
      [
        "une commande",
        "an order"
      ],
      [
        "être pressé",
        "to be in a hurry"
      ]
    ]
  },
  {
    "text": "À l'entrée de la salle, on glisse son téléphone dans une pochette qui ne s'ouvrira qu'à la sortie. La chanteuse Alma Ferrat impose cette règle à tous ses concerts. On l'a crue inquiète pour ses droits. Elle répond autrement : [[« Je voyais mille écrans et pas un visage. Je ne chante pas pour un public qui me regardera demain. »]] Les spectateurs, d'abord agacés, applaudissent désormais des deux mains.",
    "textEn": "At the entrance to the hall, you slip your phone into a pouch that will only open at the exit. Singer Alma Ferrat imposes this rule at all her concerts. People thought she was worried about her rights. She gives a different answer: [[\"I saw a thousand screens and not one face. I don't sing for an audience that will watch me tomorrow.\"]] The spectators, annoyed at first, now applaud with both hands.",
    "question": "Pourquoi la chanteuse interdit-elle les téléphones ?",
    "questionEn": "Why does the singer ban phones?",
    "options": [
      "Pour retrouver un public présent",
      "Pour protéger ses droits d'auteur",
      "Pour éviter les vols dans la salle",
      "Pour vendre ses propres vidéos du concert"
    ],
    "optionsEn": [
      "To have an audience that is really there",
      "To protect her copyright",
      "To avoid theft in the hall",
      "To sell her own videos of the concert"
    ],
    "answer": 0,
    "why": "She wants to see faces, not screens. The public must live the concert now, not \"demain\". That is \"un public présent\".",
    "whyNot": "B: trap, people thought this (\"On l'a crue inquiète pour ses droits\"), but her answer is different. C and D: theft and video sales are not mentioned.",
    "vocab": [
      [
        "glisser",
        "to slip"
      ],
      [
        "une pochette",
        "a pouch"
      ],
      [
        "la sortie",
        "the exit"
      ],
      [
        "imposer une règle",
        "to impose a rule"
      ],
      [
        "les droits",
        "rights"
      ],
      [
        "un écran",
        "a screen"
      ],
      [
        "un visage",
        "a face"
      ],
      [
        "un spectateur",
        "a spectator"
      ],
      [
        "agacé",
        "annoyed"
      ],
      [
        "applaudir",
        "to applaud"
      ]
    ]
  },
  {
    "text": "Les grandes universités ont mis leurs cours en ligne, gratuits, ouverts à tous. On annonçait une révolution : plus de frontières, plus de frais. Les inscriptions ont été massives. [[Mais à peine un étudiant sur dix va jusqu'au bout.]] Seul devant l'écran, sans camarades ni rendez-vous, on remet la leçon au lendemain. Le savoir était disponible ; il manquait une raison de se lever.",
    "textEn": "The great universities put their courses online, free, open to all. A revolution was announced: no more borders, no more fees. Huge numbers of people registered. [[But barely one student in ten goes all the way to the end.]] Alone in front of the screen, without classmates or appointments, people put the lesson off until the next day. Knowledge was available; a reason to get up was missing.",
    "question": "Quelle est la limite de ces cours en ligne ?",
    "questionEn": "What is the limit of these online courses?",
    "options": [
      "Ils restent trop chers pour beaucoup d'étudiants",
      "Ils attirent peu de monde",
      "Ils sont de qualité inégale",
      "La plupart des inscrits abandonnent"
    ],
    "optionsEn": [
      "They are still too expensive for many students",
      "They attract few people",
      "They are of uneven quality",
      "Most of those registered give up"
    ],
    "answer": 3,
    "why": "\"À peine un étudiant sur dix va jusqu'au bout\": nine out of ten stop before the end. \"Abandonner\" means to give up.",
    "whyNot": "A: the courses are free. B: registrations were \"massives\". C: quality is not mentioned.",
    "vocab": [
      [
        "en ligne",
        "online"
      ],
      [
        "une frontière",
        "a border"
      ],
      [
        "les frais",
        "fees"
      ],
      [
        "une inscription",
        "a registration"
      ],
      [
        "à peine",
        "barely"
      ],
      [
        "aller jusqu'au bout",
        "to go all the way to the end"
      ],
      [
        "un camarade",
        "a classmate"
      ],
      [
        "remettre au lendemain",
        "to put off until the next day"
      ],
      [
        "le savoir",
        "knowledge"
      ],
      [
        "abandonner",
        "to give up"
      ]
    ]
  },
  {
    "text": "Quand la chaleur monte, le réflexe est de refermer les fenêtres et d'allumer le climatiseur. La chambre devient fraîche ; la rue, elle, reçoit tout ce qu'on lui renvoie. [[Un quartier entièrement climatisé peut gagner deux degrés la nuit, ce qui pousse le voisin à s'équiper à son tour.]] Chacun a raison chez soi, et tous ensemble ont tort.",
    "textEn": "When the heat rises, the reflex is to close the windows and turn on the air conditioner. The bedroom becomes cool; the street receives everything we send back to it. [[A fully air-conditioned neighbourhood can gain two degrees at night, which pushes the neighbour to get one in turn.]] Everyone is right at home, and all together they are wrong.",
    "question": "Quel paradoxe l'auteur décrit-il ?",
    "questionEn": "What paradox does the author describe?",
    "options": [
      "La climatisation rafraîchit les rues la nuit",
      "Les voisins refusent de s'équiper",
      "Le remède aggrave le problème",
      "Les appareils les plus chers sont les moins efficaces"
    ],
    "optionsEn": [
      "Air conditioning cools the streets at night",
      "Neighbours refuse to get one",
      "The cure makes the problem worse",
      "The most expensive devices are the least effective"
    ],
    "answer": 2,
    "why": "The air conditioner fights the heat inside but heats the street. Then more people need one. So the solution makes the problem bigger.",
    "whyNot": "A: it is the opposite, the street gains two degrees. B: the neighbour also gets one. D: price is not mentioned.",
    "vocab": [
      [
        "la chaleur",
        "heat"
      ],
      [
        "un réflexe",
        "a reflex"
      ],
      [
        "allumer",
        "to turn on"
      ],
      [
        "un climatiseur",
        "an air conditioner"
      ],
      [
        "frais, fraîche",
        "cool"
      ],
      [
        "renvoyer",
        "to send back"
      ],
      [
        "s'équiper",
        "to get equipped"
      ],
      [
        "à son tour",
        "in turn"
      ],
      [
        "avoir raison",
        "to be right"
      ],
      [
        "avoir tort",
        "to be wrong"
      ],
      [
        "aggraver",
        "to make worse"
      ]
    ]
  },
  {
    "text": "Même pantalon gris, même chemise blanche : l'uniforme, disent ses partisans, effacerait les différences de fortune entre élèves. C'est mal connaître les enfants. [[En deux jours, ils ont repéré les chaussures, la montre, le téléphone et la voiture qui attend à la grille.]] L'uniforme a sans doute des mérites ; celui-là n'en est pas un.",
    "textEn": "Same grey trousers, same white shirt: the uniform, say its supporters, would erase differences in wealth between pupils. That is not knowing children very well. [[Within two days, they have spotted the shoes, the watch, the phone and the car waiting at the gate.]] The uniform probably has merits; this is not one of them.",
    "question": "Que pense l'auteur de l'uniforme à l'école ?",
    "questionEn": "What does the author think of school uniforms?",
    "options": [
      "Il coûte trop cher aux familles",
      "Il ne cache pas les inégalités",
      "Il empêche les élèves de s'exprimer",
      "Il devrait comprendre aussi les chaussures"
    ],
    "optionsEn": [
      "It costs families too much",
      "It does not hide inequalities",
      "It stops pupils from expressing themselves",
      "It should also include shoes"
    ],
    "answer": 1,
    "why": "Supporters say it erases differences. But children quickly see the shoes, the watch and the car. So rich and poor are still visible.",
    "whyNot": "A and C: cost and self-expression are not discussed. D: shoes are an example of a visible difference, not a proposal.",
    "vocab": [
      [
        "un pantalon",
        "trousers"
      ],
      [
        "une chemise",
        "a shirt"
      ],
      [
        "un partisan",
        "a supporter"
      ],
      [
        "effacer",
        "to erase"
      ],
      [
        "la fortune",
        "wealth"
      ],
      [
        "repérer",
        "to spot"
      ],
      [
        "une montre",
        "a watch"
      ],
      [
        "la grille",
        "the gate"
      ],
      [
        "un mérite",
        "a merit"
      ],
      [
        "une inégalité",
        "an inequality"
      ]
    ]
  },
  {
    "text": "À cinquante-deux ans, Hélène a commencé le violoncelle. Elle joue mal, et le dit en riant. « Enfant, on m'aurait demandé des progrès, des concours. [[Là, personne n'attend rien de moi. Je rate une note, je recommence, et c'est encore du plaisir. »]] Les professeurs le confirment : l'élève adulte avance lentement, se décourage parfois, mais il sait pourquoi il est venu.",
    "textEn": "At fifty-two, Hélène started the cello. She plays badly, and says so laughing. \"As a child, people would have asked me for progress, competitions. [[Now, nobody expects anything from me. I miss a note, I start again, and it is still a pleasure.\"]] Teachers confirm it: the adult student moves slowly, sometimes gets discouraged, but knows why he or she came.",
    "question": "Qu'est-ce qui plaît à Hélène dans cet apprentissage ?",
    "questionEn": "What does Hélène like about this learning?",
    "options": [
      "La rapidité de ses progrès",
      "La préparation des concours",
      "Les encouragements de son professeur",
      "L'absence de pression"
    ],
    "optionsEn": [
      "How fast she progresses",
      "Preparing for competitions",
      "Her teacher's encouragement",
      "The absence of pressure"
    ],
    "answer": 3,
    "why": "\"Personne n'attend rien de moi\": nobody asks her for results. So there is no pressure.",
    "whyNot": "A: she plays badly and adults move slowly. B: competitions are what people ask of children. C: her teacher's encouragement is not mentioned.",
    "vocab": [
      [
        "le violoncelle",
        "the cello"
      ],
      [
        "un concours",
        "a competition"
      ],
      [
        "attendre de",
        "to expect from"
      ],
      [
        "rater",
        "to miss"
      ],
      [
        "recommencer",
        "to start again"
      ],
      [
        "le plaisir",
        "pleasure"
      ],
      [
        "lentement",
        "slowly"
      ],
      [
        "se décourager",
        "to get discouraged"
      ],
      [
        "un apprentissage",
        "learning"
      ],
      [
        "la pression",
        "pressure"
      ]
    ]
  },
  {
    "text": "Chaque foyer garderait en moyenne trois vieux téléphones au fond d'un tiroir. Or ils contiennent des métaux que l'on va chercher très loin, à grands frais. Pourquoi ne pas les rapporter ? La paresse joue un rôle, bien sûr. [[Mais quand on interroge les gens, c'est une autre crainte qui domine : que deviendront les photos, les messages, les mots de passe ?]] Tant qu'on n'y répondra pas, les tiroirs resteront pleins.",
    "textEn": "Each household is said to keep an average of three old phones at the back of a drawer. Yet they contain metals that we go very far to get, at great expense. Why not take them back? Laziness plays a part, of course. [[But when people are asked, another fear dominates: what will become of the photos, the messages, the passwords?]] As long as no answer is given, the drawers will stay full.",
    "question": "Pourquoi les gens gardent-ils surtout leurs vieux téléphones ?",
    "questionEn": "Why do people mainly keep their old phones?",
    "options": [
      "Ils ont peur pour leurs données",
      "Ils espèrent les revendre plus cher",
      "Ils ignorent où les rapporter",
      "Ils veulent récupérer les métaux qu'ils contiennent"
    ],
    "optionsEn": [
      "They are afraid for their data",
      "They hope to resell them for more",
      "They do not know where to return them",
      "They want to recover the metals in them"
    ],
    "answer": 0,
    "why": "Photos, messages and passwords are personal data. This is the fear \"qui domine\".",
    "whyNot": "B and C: resale and places to return phones are not mentioned. D: the metals are useful to industry, people do not keep phones for that.",
    "vocab": [
      [
        "un foyer",
        "a household"
      ],
      [
        "en moyenne",
        "on average"
      ],
      [
        "un tiroir",
        "a drawer"
      ],
      [
        "un métal, des métaux",
        "metal, metals"
      ],
      [
        "à grands frais",
        "at great expense"
      ],
      [
        "rapporter",
        "to take back"
      ],
      [
        "la paresse",
        "laziness"
      ],
      [
        "une crainte",
        "a fear"
      ],
      [
        "un mot de passe",
        "a password"
      ],
      [
        "les données",
        "data"
      ]
    ]
  },
  {
    "text": "L'écran du café vous propose 18, 20 ou 25 % de pourboire ; derrière vous, la file attend ; en face, la serveuse regarde poliment ailleurs. On paie. Le pourboire récompensait un bon service, il accompagne désormais un muffin que l'on a pris soi-même. [[Les patrons y trouvent leur compte : ce que le client ajoute, ils n'ont pas à le mettre dans le salaire.]]",
    "textEn": "The café screen offers you an 18, 20 or 25% tip; behind you, the line is waiting; in front, the server politely looks away. You pay. Tips used to reward good service, now they come with a muffin you picked up yourself. [[It suits the bosses: what the customer adds, they do not have to put into wages.]]",
    "question": "D'après l'auteur, à qui profite ce système ?",
    "questionEn": "According to the author, who benefits from this system?",
    "options": [
      "Aux clients pressés",
      "Aux serveuses les plus aimables",
      "Aux employeurs",
      "Aux fabricants des écrans de paiement"
    ],
    "optionsEn": [
      "Customers in a hurry",
      "The friendliest servers",
      "Employers",
      "The makers of payment screens"
    ],
    "answer": 2,
    "why": "\"Les patrons y trouvent leur compte\" means it is good for the bosses: they can pay lower wages. \"Patrons\" becomes \"employeurs\".",
    "whyNot": "A: the customers feel forced to pay. B: the tip no longer depends on good service. D: the makers are not mentioned.",
    "vocab": [
      [
        "un pourboire",
        "a tip"
      ],
      [
        "la file",
        "the line"
      ],
      [
        "en face",
        "in front"
      ],
      [
        "récompenser",
        "to reward"
      ],
      [
        "désormais",
        "from now on"
      ],
      [
        "soi-même",
        "oneself"
      ],
      [
        "un patron",
        "a boss"
      ],
      [
        "y trouver son compte",
        "to benefit from it"
      ],
      [
        "ajouter",
        "to add"
      ],
      [
        "un salaire",
        "a salary, wages"
      ]
    ]
  },
  {
    "text": "Carottes tordues, pommes tachées : il y a dix ans, les supermarchés les refusaient. Une campagne habile les a rendues sympathiques, et l'on s'est réjoui de ne plus les voir jetées. Regardez aujourd'hui l'étiquette. [[Lavées, emballées, baptisées « moches et fières », elles coûtent parfois autant que les autres.]] Le défaut, qui devait faire baisser le prix, est devenu un argument de vente.",
    "textEn": "Twisted carrots, spotted apples: ten years ago, supermarkets refused them. A clever campaign made them likeable, and people were glad to see them no longer thrown away. Look at the label today. [[Washed, wrapped, named \"ugly and proud\", they sometimes cost as much as the others.]] The defect, which was supposed to lower the price, has become a selling point.",
    "question": "Que remarque l'auteur à propos de ces fruits et légumes ?",
    "questionEn": "What does the author notice about these fruits and vegetables?",
    "options": [
      "Ils sont de nouveau refusés par les magasins",
      "Ils ne sont plus une bonne affaire",
      "Ils ont moins de goût que les autres",
      "Ils sont meilleurs pour la santé"
    ],
    "optionsEn": [
      "Stores refuse them again",
      "They are no longer a bargain",
      "They have less taste than the others",
      "They are better for your health"
    ],
    "answer": 1,
    "why": "They \"coûtent parfois autant que les autres\". They should be cheaper, but they are not. So they are no longer \"une bonne affaire\" (a bargain).",
    "whyNot": "A: that was ten years ago. C and D: taste and health are not mentioned.",
    "vocab": [
      [
        "tordu",
        "twisted"
      ],
      [
        "taché",
        "spotted, stained"
      ],
      [
        "habile",
        "clever"
      ],
      [
        "se réjouir de",
        "to be glad about"
      ],
      [
        "jeter",
        "to throw away"
      ],
      [
        "une étiquette",
        "a label"
      ],
      [
        "emballé",
        "wrapped"
      ],
      [
        "moche",
        "ugly (informal)"
      ],
      [
        "fier, fière",
        "proud"
      ],
      [
        "un défaut",
        "a defect"
      ],
      [
        "une bonne affaire",
        "a bargain"
      ]
    ]
  },
  {
    "text": "La lettre était arrivée le lundi. Elle avait reconnu l'écriture, posé l'enveloppe contre le vase et préparé le dîner. Le mardi, elle l'avait changée de place, pour épousseter. [[Tant qu'elle restait fermée, son fils pouvait encore rentrer pour Noël.]] Le jeudi, la voisine demanda s'il y avait des nouvelles. « Pas encore », dit-elle, et elle servit le thé.",
    "textEn": "The letter had arrived on Monday. She had recognised the handwriting, placed the envelope against the vase and made dinner. On Tuesday she had moved it, to do the dusting. [[As long as it stayed closed, her son could still come home for Christmas.]] On Thursday the neighbour asked if there was any news. \"Not yet,\" she said, and she poured the tea.",
    "question": "Pourquoi cette femme n'ouvre-t-elle pas la lettre ?",
    "questionEn": "Why doesn't this woman open the letter?",
    "options": [
      "Elle ignore qui l'a envoyée",
      "Elle est trop occupée par la maison",
      "Elle attend la visite de sa voisine",
      "Elle veut garder espoir"
    ],
    "optionsEn": [
      "She does not know who sent it",
      "She is too busy with the house",
      "She is waiting for her neighbour's visit",
      "She wants to keep hoping"
    ],
    "answer": 3,
    "why": "While the letter is closed, her son \"pouvait encore rentrer pour Noël\". She is afraid of bad news and prefers to hope.",
    "whyNot": "A: she recognised the handwriting. B: dusting and dinner only help her wait. C: the neighbour comes, but this is not the reason.",
    "vocab": [
      [
        "reconnaître",
        "to recognise"
      ],
      [
        "l'écriture",
        "the handwriting"
      ],
      [
        "une enveloppe",
        "an envelope"
      ],
      [
        "épousseter",
        "to dust"
      ],
      [
        "tant que",
        "as long as"
      ],
      [
        "rester fermé",
        "to stay closed"
      ],
      [
        "rentrer",
        "to come home"
      ],
      [
        "des nouvelles",
        "news"
      ],
      [
        "pas encore",
        "not yet"
      ],
      [
        "garder espoir",
        "to keep hoping"
      ]
    ]
  },
  {
    "text": "On se plaint des réunions, et l'on continue d'en convoquer. C'est qu'elles servent rarement à décider. [[Réunir huit personnes autour d'une table, c'est vérifier que l'on a encore le pouvoir de les réunir ; y être invité, c'est s'assurer que l'on compte.]] L'ordre du jour n'est qu'un prétexte convenable. Supprimez-les, et vous verrez moins de temps gagné que d'inquiétudes soudaines.",
    "textEn": "People complain about meetings, and go on calling them. The fact is that they rarely serve to decide. [[Gathering eight people around a table means checking that you still have the power to gather them; being invited means making sure that you matter.]] The agenda is only a respectable excuse. Abolish them, and you will see less time saved than sudden worries.",
    "question": "Selon l'auteur, à quoi servent vraiment les réunions ?",
    "questionEn": "According to the author, what are meetings really for?",
    "options": [
      "À rassurer chacun sur sa place",
      "À prendre des décisions en commun",
      "À faire circuler les informations utiles",
      "À occuper les employés qui manquent de travail"
    ],
    "optionsEn": [
      "To reassure everyone about their position",
      "To make decisions together",
      "To pass on useful information",
      "To keep employees busy who lack work"
    ],
    "answer": 0,
    "why": "The boss checks his power and the guests see that they \"compte\" (matter). So everyone is reassured about their place.",
    "whyNot": "B: they \"servent rarement à décider\". C: useful information is not mentioned. D: lack of work is not mentioned.",
    "vocab": [
      [
        "se plaindre de",
        "to complain about"
      ],
      [
        "convoquer",
        "to call (a meeting)"
      ],
      [
        "réunir",
        "to gather"
      ],
      [
        "vérifier",
        "to check"
      ],
      [
        "le pouvoir",
        "power"
      ],
      [
        "s'assurer que",
        "to make sure that"
      ],
      [
        "compter",
        "to matter"
      ],
      [
        "l'ordre du jour",
        "the agenda"
      ],
      [
        "convenable",
        "respectable, suitable"
      ],
      [
        "soudain",
        "sudden"
      ],
      [
        "rassurer",
        "to reassure"
      ]
    ]
  },
  {
    "text": "Le village de Saint-Elme est resté « authentique » : c'est écrit sur le panneau. Le forgeron forge à onze heures, pour les autocars ; les volets sont bleus par arrêté municipal. [[Les derniers habitants s'y surprennent à jouer leur propre rôle, et baissent la voix quand ils parlent de déménager.]] Rien n'a changé, en effet, sinon que plus personne n'y vit tout à fait.",
    "textEn": "The village of Saint-Elme has remained \"authentic\": it is written on the sign. The blacksmith works at eleven o'clock, for the coaches; the shutters are blue by municipal order. [[The last residents catch themselves playing their own role there, and lower their voices when they talk about moving away.]] Nothing has changed, indeed, except that nobody quite lives there any more.",
    "question": "Que suggère l'auteur à propos de ce village ?",
    "questionEn": "What does the author suggest about this village?",
    "options": [
      "Il mériterait davantage de visiteurs",
      "Il a su garder ses vrais métiers",
      "Il est devenu un décor",
      "Il interdit aux habitants de déménager"
    ],
    "optionsEn": [
      "It deserves more visitors",
      "It has managed to keep its real trades",
      "It has become a stage set",
      "It forbids residents to move away"
    ],
    "answer": 2,
    "why": "The blacksmith works for the coaches and the residents \"jouer leur propre rôle\", like actors. The village is now a show, a stage set.",
    "whyNot": "A: coaches already come. B: trap, the blacksmith works only at the time of the tourists. D: residents talk about moving, quietly, but nobody forbids it.",
    "vocab": [
      [
        "un panneau",
        "a sign"
      ],
      [
        "un forgeron",
        "a blacksmith"
      ],
      [
        "un autocar",
        "a coach, a bus"
      ],
      [
        "un volet",
        "a shutter"
      ],
      [
        "un arrêté municipal",
        "a municipal order"
      ],
      [
        "se surprendre à",
        "to catch oneself doing"
      ],
      [
        "jouer un rôle",
        "to play a role"
      ],
      [
        "baisser la voix",
        "to lower one's voice"
      ],
      [
        "déménager",
        "to move away"
      ],
      [
        "tout à fait",
        "quite, completely"
      ],
      [
        "un décor",
        "a stage set"
      ]
    ]
  },
  {
    "text": "Six cents pages, dix ans de recherches, des archives inédites : la biographie de la peintre Irène Vasseur est un monument. C'est bien là le problème. [[L'auteur aime tant son modèle qu'il l'excuse de tout, de ses dettes, de ses mensonges, de ses enfants oubliés.]] À force de la défendre contre des accusations que personne ne portait, il finit par nous donner envie d'entendre l'accusation.",
    "textEn": "Six hundred pages, ten years of research, unpublished archives: the biography of the painter Irène Vasseur is a monument. That is precisely the problem. [[The author loves his subject so much that he excuses her for everything, her debts, her lies, her forgotten children.]] By defending her against accusations nobody was making, he ends up making us want to hear the prosecution.",
    "question": "Quel défaut le critique trouve-t-il à cette biographie ?",
    "questionEn": "What fault does the critic find in this biography?",
    "options": [
      "Elle est trop longue pour le grand public",
      "Elle manque de recul",
      "Elle repose sur peu de documents",
      "Elle révèle des secrets de famille"
    ],
    "optionsEn": [
      "It is too long for the general public",
      "It lacks critical distance",
      "It is based on few documents",
      "It reveals family secrets"
    ],
    "answer": 1,
    "why": "The author excuses everything because he loves her too much. He is not objective: he \"manque de recul\" (lacks distance).",
    "whyNot": "A: the length is mentioned, but as part of the \"monument\". C: there are ten years of research and new archives. D: the critic does not blame the book for telling these facts.",
    "vocab": [
      [
        "une recherche",
        "research"
      ],
      [
        "inédit",
        "unpublished"
      ],
      [
        "un peintre",
        "a painter"
      ],
      [
        "un modèle",
        "a model, a subject"
      ],
      [
        "excuser",
        "to excuse"
      ],
      [
        "une dette",
        "a debt"
      ],
      [
        "un mensonge",
        "a lie"
      ],
      [
        "à force de",
        "by doing again and again"
      ],
      [
        "défendre",
        "to defend"
      ],
      [
        "porter une accusation",
        "to make an accusation"
      ],
      [
        "le recul",
        "distance, objectivity"
      ]
    ]
  },
  {
    "text": "Pour l'anniversaire de sa tante, il a demandé à un logiciel « un message chaleureux, trois phrases ». Le résultat était parfait, meilleur sans doute que ce qu'il aurait écrit. La tante a pleuré. Où est le mal ? [[Elle croyait tenir la preuve qu'on avait pensé à elle un quart d'heure ; on avait pensé à elle le temps d'un clic.]] Ce n'étaient pas les mots qui la touchaient, c'était la peine qu'ils supposaient.",
    "textEn": "For his aunt's birthday, he asked a program for \"a warm message, three sentences\". The result was perfect, probably better than what he would have written. The aunt cried. Where is the harm? [[She thought she was holding the proof that someone had thought of her for a quarter of an hour; someone had thought of her for the time of a click.]] It was not the words that touched her, it was the effort they implied.",
    "question": "Selon l'auteur, qu'est-ce qui donne sa valeur à un message ?",
    "questionEn": "According to the author, what gives a message its value?",
    "options": [
      "La beauté de ses phrases",
      "La surprise qu'il provoque",
      "L'émotion de la personne qui le reçoit",
      "L'effort de celui qui écrit"
    ],
    "optionsEn": [
      "The beauty of its sentences",
      "The surprise it causes",
      "The emotion of the person who receives it",
      "The effort of the person who writes it"
    ],
    "answer": 3,
    "why": "\"La peine\" here means the effort. The aunt is touched because she thinks he took time for her.",
    "whyNot": "A: the sentences were perfect, but \"ce n'étaient pas les mots qui la touchaient\". B: surprise is not mentioned. C: trap, the aunt cried, but because of an effort that did not exist.",
    "vocab": [
      [
        "un logiciel",
        "a program, software"
      ],
      [
        "chaleureux",
        "warm"
      ],
      [
        "sans doute",
        "probably"
      ],
      [
        "où est le mal ?",
        "where is the harm?"
      ],
      [
        "une preuve",
        "a proof"
      ],
      [
        "un quart d'heure",
        "a quarter of an hour"
      ],
      [
        "le temps d'un clic",
        "the time of a click"
      ],
      [
        "toucher",
        "to touch, to move"
      ],
      [
        "la peine",
        "the effort, the trouble"
      ],
      [
        "supposer",
        "to imply"
      ]
    ]
  },
  {
    "text": "La montre a noté votre nuit : 62 sur 100. Vous vous sentiez reposé ; vous ne l'êtes plus. Des spécialistes voient désormais arriver des patients qui dorment correctement mais ne le croient pas. [[Le soir, ils se couchent comme on passe un examen, et c'est cette surveillance qui finit par les tenir éveillés.]] L'outil devait mesurer le sommeil ; il lui arrive de le chasser.",
    "textEn": "The watch has graded your night: 62 out of 100. You felt rested; you no longer do. Specialists now see patients who sleep properly but do not believe it. [[In the evening, they go to bed as if taking an exam, and it is this monitoring that ends up keeping them awake.]] The tool was supposed to measure sleep; sometimes it chases it away.",
    "question": "Quel effet de ces montres l'auteur souligne-t-il ?",
    "questionEn": "What effect of these watches does the author point out?",
    "options": [
      "Elles créent le trouble qu'elles mesurent",
      "Elles donnent des résultats inexacts",
      "Elles remplacent l'avis des spécialistes",
      "Elles aident les patients à mieux se reposer"
    ],
    "optionsEn": [
      "They create the problem they measure",
      "They give inaccurate results",
      "They replace the opinion of specialists",
      "They help patients rest better"
    ],
    "answer": 0,
    "why": "People watch their sleep so much that they cannot sleep: the monitoring \"finit par les tenir éveillés\". The tool causes the problem.",
    "whyNot": "B: the author does not say that the numbers are false. C: patients still go to specialists. D: it is the opposite.",
    "vocab": [
      [
        "une montre",
        "a watch"
      ],
      [
        "noter",
        "to grade"
      ],
      [
        "se sentir reposé",
        "to feel rested"
      ],
      [
        "désormais",
        "now, from now on"
      ],
      [
        "se coucher",
        "to go to bed"
      ],
      [
        "passer un examen",
        "to take an exam"
      ],
      [
        "la surveillance",
        "monitoring"
      ],
      [
        "tenir éveillé",
        "to keep awake"
      ],
      [
        "un outil",
        "a tool"
      ],
      [
        "le sommeil",
        "sleep"
      ],
      [
        "chasser",
        "to chase away"
      ]
    ]
  },
  {
    "text": "Devant le tableau, ils lèvent le bras, cadrent, vérifient l'image et passent au suivant. On se moque d'eux à tort : ils croient sincèrement emporter l'œuvre. [[Mais l'appareil, en promettant de se souvenir à notre place, nous dispense de regarder.]] De retour chez eux, ils auront quatre cents photos d'une journée à laquelle, à bien y réfléchir, ils n'ont pas assisté.",
    "textEn": "In front of the painting, they raise an arm, frame, check the image and move on to the next one. People are wrong to make fun of them: they sincerely believe they are taking the work away with them. [[But the camera, by promising to remember in our place, excuses us from looking.]] Back home, they will have four hundred photos of a day which, when you think about it, they did not attend.",
    "question": "Que reproche l'auteur à la photographie au musée ?",
    "questionEn": "What does the author hold against photography in museums?",
    "options": [
      "Elle abîme les tableaux anciens",
      "Elle gêne les autres visiteurs",
      "Elle remplace le regard",
      "Elle produit des images de mauvaise qualité"
    ],
    "optionsEn": [
      "It damages old paintings",
      "It bothers other visitors",
      "It replaces looking",
      "It produces poor-quality images"
    ],
    "answer": 2,
    "why": "The camera \"nous dispense de regarder\": we take a photo and do not look. So the photo replaces our eyes.",
    "whyNot": "A, B and D: damage, other visitors and image quality are not mentioned.",
    "vocab": [
      [
        "un tableau",
        "a painting"
      ],
      [
        "cadrer",
        "to frame"
      ],
      [
        "passer au suivant",
        "to move on to the next one"
      ],
      [
        "se moquer de",
        "to make fun of"
      ],
      [
        "à tort",
        "wrongly"
      ],
      [
        "emporter",
        "to take away"
      ],
      [
        "un appareil",
        "a camera, a device"
      ],
      [
        "à notre place",
        "in our place"
      ],
      [
        "dispenser de",
        "to excuse from"
      ],
      [
        "assister à",
        "to attend"
      ],
      [
        "le regard",
        "looking, the gaze"
      ]
    ]
  },
  {
    "text": "« Si j'ai pu blesser certaines personnes, je le regrette. » Admirons la construction. Le « si » met l'offense en doute, « certaines personnes » rend la victime un peu susceptible, et le regret, au présent, porte sur un fait que nul n'a commis. [[Jamais on n'aura mis tant de grammaire à ne pas demander pardon.]] L'excuse véritable est courte, et elle a un sujet : « J'ai eu tort. »",
    "textEn": "\"If I may have hurt certain people, I regret it.\" Let us admire the construction. The \"if\" casts doubt on the offence, \"certain people\" makes the victim seem a little touchy, and the regret, in the present, concerns something nobody did. [[Never has so much grammar been used in order not to ask for forgiveness.]] A true apology is short, and it has a subject: \"I was wrong.\"",
    "question": "Que montre l'auteur à propos de cette formule ?",
    "questionEn": "What does the author show about this phrase?",
    "options": [
      "Elle contient des fautes de grammaire",
      "Elle touche profondément les victimes",
      "Elle est trop courte pour être sincère",
      "Elle évite de reconnaître une faute"
    ],
    "optionsEn": [
      "It contains grammar mistakes",
      "It deeply moves the victims",
      "It is too short to be sincere",
      "It avoids admitting a fault"
    ],
    "answer": 3,
    "why": "The phrase is made \"à ne pas demander pardon\" (in order not to ask forgiveness). The person never says \"J'ai eu tort\" (I was wrong).",
    "whyNot": "A: trap, the author speaks of grammar with irony, there is no mistake. B: the phrase makes the victim look too sensitive. C: it is the opposite, a true apology is short.",
    "vocab": [
      [
        "blesser",
        "to hurt"
      ],
      [
        "regretter",
        "to regret"
      ],
      [
        "une offense",
        "an offence"
      ],
      [
        "mettre en doute",
        "to cast doubt on"
      ],
      [
        "susceptible",
        "touchy (not \"susceptible\")"
      ],
      [
        "porter sur",
        "to concern"
      ],
      [
        "nul",
        "nobody (formal)"
      ],
      [
        "commettre",
        "to commit, to do"
      ],
      [
        "demander pardon",
        "to ask for forgiveness"
      ],
      [
        "une excuse",
        "an apology, an excuse"
      ],
      [
        "avoir tort",
        "to be wrong"
      ]
    ]
  },
  {
    "text": "Méfions-nous de celui qui répète qu'il n'est rien. Il a baissé la tête, mais du coin de l'œil il surveille qui protestera. [[Sa modestie est une quête : il tend la sébile, et l'on y dépose, par politesse, les compliments qu'il n'osait pas se faire.]] L'orgueilleux, au moins, se sert lui-même et ne dérange personne. Quant au vrai modeste, on le reconnaît à ceci qu'il parle d'autre chose.",
    "textEn": "Let us beware of the person who keeps saying that he is nothing. He has lowered his head, but out of the corner of his eye he watches to see who will protest. [[His modesty is a collection: he holds out the begging bowl, and people put in it, out of politeness, the compliments he did not dare to pay himself.]] The proud man, at least, helps himself and bothers nobody. As for the truly modest man, we recognise him by the fact that he talks about something else.",
    "question": "Comment l'auteur juge-t-il la personne qui se rabaisse ?",
    "questionEn": "How does the author judge the person who puts himself down?",
    "options": [
      "Comme un exemple de vraie modestie",
      "Comme un quémandeur d'éloges",
      "Comme une victime de son entourage",
      "Comme quelqu'un de plus discret que l'orgueilleux"
    ],
    "optionsEn": [
      "As an example of true modesty",
      "As someone begging for praise",
      "As a victim of the people around him",
      "As someone more discreet than the proud man"
    ],
    "answer": 1,
    "why": "He holds out \"la sébile\" (a begging bowl) to receive compliments. \"Un quémandeur d'éloges\" is a person who begs for praise.",
    "whyNot": "A: the truly modest person \"parle d'autre chose\". C: he is not a victim, he watches the others. D: trap, the proud man \"ne dérange personne\", so he is the less annoying one.",
    "vocab": [
      [
        "se méfier de",
        "to beware of"
      ],
      [
        "baisser la tête",
        "to lower one's head"
      ],
      [
        "du coin de l'œil",
        "out of the corner of one's eye"
      ],
      [
        "une quête",
        "a collection (of money)"
      ],
      [
        "tendre",
        "to hold out"
      ],
      [
        "une sébile",
        "a begging bowl"
      ],
      [
        "oser",
        "to dare"
      ],
      [
        "l'orgueilleux",
        "the proud person"
      ],
      [
        "déranger",
        "to bother"
      ],
      [
        "se rabaisser",
        "to put oneself down"
      ],
      [
        "un quémandeur",
        "a person who begs"
      ],
      [
        "un éloge",
        "praise"
      ]
    ]
  },
  {
    "text": "Nous ne nous perdons plus. Une voix nous reprend au premier écart, recalcule, pardonne. C'est commode, et c'est dommage. [[Car la ville ne se donnait qu'à celui qui s'était trompé de rue : la cour, le figuier, la boutique sans enseigne n'étaient sur le chemin de rien.]] Je connais par cœur mes erreurs de jeunesse à Lisbonne. De mes trajets exacts, je n'ai rien gardé, sinon l'heure d'arrivée.",
    "textEn": "We no longer get lost. A voice corrects us at the first wrong turn, recalculates, forgives. It is convenient, and it is a pity. [[For the city gave itself only to the person who had taken the wrong street: the courtyard, the fig tree, the shop without a sign were on the way to nothing.]] I know by heart the mistakes of my youth in Lisbon. Of my exact routes I have kept nothing, except the time of arrival.",
    "question": "Que regrette l'auteur ?",
    "questionEn": "What does the author regret?",
    "options": [
      "Les découvertes dues au hasard",
      "Les erreurs des systèmes de navigation",
      "Son arrivée tardive dans la ville",
      "La disparition des petites boutiques de Lisbonne"
    ],
    "optionsEn": [
      "Discoveries made by chance",
      "The mistakes of navigation systems",
      "His late arrival in the city",
      "The disappearance of the small shops of Lisbon"
    ],
    "answer": 0,
    "why": "The courtyard, the fig tree and the shop were found by people who took the wrong street. Today nobody gets lost, so these surprises are gone.",
    "whyNot": "B: the navigation works very well, and this is the problem. C: the time of arrival is the only thing he remembers of exact routes. D: the shop is an example of a surprise, he does not say it disappeared.",
    "vocab": [
      [
        "se perdre",
        "to get lost"
      ],
      [
        "un écart",
        "a wrong turn, a deviation"
      ],
      [
        "commode",
        "convenient"
      ],
      [
        "c'est dommage",
        "it is a pity"
      ],
      [
        "se tromper de rue",
        "to take the wrong street"
      ],
      [
        "une cour",
        "a courtyard"
      ],
      [
        "un figuier",
        "a fig tree"
      ],
      [
        "une enseigne",
        "a shop sign"
      ],
      [
        "par cœur",
        "by heart"
      ],
      [
        "sinon",
        "except"
      ],
      [
        "le hasard",
        "chance"
      ]
    ]
  },
  {
    "text": "J'ai rouvert, à cinquante ans, le roman qui m'avait bouleversé à vingt. L'amoureux m'a paru bavard ; le père, que je détestais, avait raison presque partout. [[Le texte, bien sûr, n'avait pas bougé d'une virgule.]] On croit relire un livre : on consulte une vieille balance, toujours juste, et l'on s'étonne du poids qu'elle indique.",
    "textEn": "At fifty, I reopened the novel that had overwhelmed me at twenty. The lover seemed talkative to me; the father, whom I used to hate, was right almost everywhere. [[The text, of course, had not moved by a comma.]] We think we are rereading a book: we are consulting an old scale, always accurate, and we are surprised by the weight it shows.",
    "question": "Que révèle la relecture d'un livre, selon l'auteur ?",
    "questionEn": "What does rereading a book reveal, according to the author?",
    "options": [
      "Les défauts cachés du roman",
      "Le talent véritable de l'écrivain",
      "Notre propre évolution",
      "La mauvaise mémoire que nous avons des histoires"
    ],
    "optionsEn": [
      "The hidden faults of the novel",
      "The true talent of the writer",
      "Our own change over time",
      "Our bad memory of stories"
    ],
    "answer": 2,
    "why": "The text did not change, but the reader's opinion did. So it is the reader who has changed. The book is like a scale that measures us.",
    "whyNot": "A and B: the novel and the writer are the same as before, they are not being judged. D: he remembers his first reading very well.",
    "vocab": [
      [
        "rouvrir",
        "to reopen"
      ],
      [
        "bouleverser",
        "to overwhelm"
      ],
      [
        "paraître",
        "to seem"
      ],
      [
        "bavard",
        "talkative"
      ],
      [
        "détester",
        "to hate"
      ],
      [
        "avoir raison",
        "to be right"
      ],
      [
        "une virgule",
        "a comma"
      ],
      [
        "relire",
        "to reread"
      ],
      [
        "une balance",
        "a scale"
      ],
      [
        "juste",
        "accurate"
      ],
      [
        "s'étonner de",
        "to be surprised by"
      ],
      [
        "le poids",
        "the weight"
      ]
    ]
  }
];

export default questions;
