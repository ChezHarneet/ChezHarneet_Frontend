import type { ReadingQuestion } from "./reading-section";

/*
 * Compréhension écrite, Test 2. Original texts written for Chez Harneet.
 * [[...]] marks the line that proves the answer. answer: 0 = A, 1 = B, 2 = C, 3 = D.
 * Order follows the exam: 1-4 A1, 5-10 A2, 11-19 B1, 20-29 B2, 30-35 C1, 36-39 C2.
 */
const questions: ReadingQuestion[] = [
  {
    "text": "Bonjour Samir,\nJe pars trois jours à Québec. [[Peux-tu donner à manger à mon chat le matin et le soir ?]] La clé est chez la voisine.\nMerci beaucoup !\nJulie",
    "textEn": "Hello Samir,\nI am going to Quebec City for three days. [[Can you feed my cat in the morning and in the evening?]] The key is with the neighbour.\nThank you very much!\nJulie",
    "question": "Qu'est-ce que Julie demande à Samir ?",
    "questionEn": "What does Julie ask Samir?",
    "options": [
      "De partir à Québec avec elle",
      "De nourrir son animal",
      "De parler à la voisine",
      "De chercher son chat perdu"
    ],
    "optionsEn": [
      "To go to Quebec City with her",
      "To feed her pet",
      "To talk to the neighbour",
      "To look for her lost cat"
    ],
    "answer": 1,
    "why": "\"Donner à manger\" means \"nourrir\" (to feed). The cat is \"son animal\".",
    "whyNot": "A: Julie travels, not Samir. C: the neighbour only has the key. D: the cat is not lost.",
    "vocab": [
      [
        "partir",
        "to leave, to go away"
      ],
      [
        "donner à manger",
        "to feed"
      ],
      [
        "le matin",
        "in the morning"
      ],
      [
        "le soir",
        "in the evening"
      ],
      [
        "la clé",
        "the key"
      ],
      [
        "la voisine",
        "the neighbour"
      ],
      [
        "nourrir",
        "to feed"
      ]
    ]
  },
  {
    "text": "ATTENTION\n[[L'ascenseur ne marche pas aujourd'hui.]]\nPrenez l'escalier, à droite de l'entrée.\nMerci de votre patience.",
    "textEn": "ATTENTION\n[[The elevator is not working today.]]\nTake the stairs, to the right of the entrance.\nThank you for your patience.",
    "question": "Qu'est-ce que cette affiche annonce ?",
    "questionEn": "What does this notice announce?",
    "options": [
      "Une nouvelle entrée",
      "Une visite de l'immeuble",
      "Un changement d'adresse",
      "Un appareil en panne"
    ],
    "optionsEn": [
      "A new entrance",
      "A tour of the building",
      "A change of address",
      "A machine out of order"
    ],
    "answer": 3,
    "why": "\"Ne marche pas\" means \"does not work\". In the answer this becomes \"en panne\".",
    "whyNot": "A: the entrance only helps you find the stairs. B and C: no visit and no new address in the text.",
    "vocab": [
      [
        "un ascenseur",
        "an elevator"
      ],
      [
        "marcher",
        "to work (a machine), to walk"
      ],
      [
        "aujourd'hui",
        "today"
      ],
      [
        "un escalier",
        "stairs"
      ],
      [
        "à droite de",
        "to the right of"
      ],
      [
        "l'entrée",
        "the entrance"
      ],
      [
        "en panne",
        "out of order"
      ]
    ]
  },
  {
    "text": "Coucou Emma !\n[[Dimanche, j'ai 30 ans. Je fais une petite fête chez moi à 16 heures. Tu viens ?]]\nRéponds-moi vite !\nLucas",
    "textEn": "Hi Emma!\n[[On Sunday I turn 30. I'm having a small party at my place at 4 p.m. Are you coming?]]\nAnswer me quickly!\nLucas",
    "question": "Pourquoi Lucas écrit-il à Emma ?",
    "questionEn": "Why does Lucas write to Emma?",
    "options": [
      "Pour l'inviter",
      "Pour la remercier",
      "Pour s'excuser auprès d'elle",
      "Pour lui demander son âge"
    ],
    "optionsEn": [
      "To invite her",
      "To thank her",
      "To apologise to her",
      "To ask how old she is"
    ],
    "answer": 0,
    "why": "He talks about his party and asks \"Tu viens ?\" (Are you coming?). This is an invitation.",
    "whyNot": "B and C: he does not say thank you or sorry. D: 30 is the age of Lucas.",
    "vocab": [
      [
        "dimanche",
        "Sunday"
      ],
      [
        "avoir 30 ans",
        "to be 30 years old"
      ],
      [
        "une fête",
        "a party"
      ],
      [
        "chez moi",
        "at my place"
      ],
      [
        "venir",
        "to come"
      ],
      [
        "répondre",
        "to answer"
      ],
      [
        "vite",
        "quickly"
      ]
    ]
  },
  {
    "text": "[[PERDU]]\nPetit chien blanc, près du parc Jarry, mardi soir. Il s'appelle Coco et il porte un collier rouge.\nVous l'avez vu ? Appelez Nadia au 555-0142.",
    "textEn": "[[LOST]]\nSmall white dog, near Jarry Park, Tuesday evening. His name is Coco and he wears a red collar.\nHave you seen him? Call Nadia at 555-0142.",
    "question": "Que veut Nadia ?",
    "questionEn": "What does Nadia want?",
    "options": [
      "Vendre un collier",
      "Acheter un petit chien",
      "Retrouver son chien",
      "Se promener au parc avec Coco"
    ],
    "optionsEn": [
      "Sell a collar",
      "Buy a small dog",
      "Find her dog again",
      "Walk in the park with Coco"
    ],
    "answer": 2,
    "why": "\"Perdu\" means \"lost\". She asks people to call if they saw him. She wants to find him (\"retrouver\").",
    "whyNot": "A: the collar only describes the dog. B: she already has this dog. D: the park is where he was lost.",
    "vocab": [
      [
        "perdu",
        "lost"
      ],
      [
        "un chien",
        "a dog"
      ],
      [
        "près de",
        "near"
      ],
      [
        "porter",
        "to wear"
      ],
      [
        "un collier",
        "a collar"
      ],
      [
        "voir",
        "to see"
      ],
      [
        "retrouver",
        "to find again"
      ]
    ]
  },
  {
    "text": "Chers élèves,\nLe cours de dessin a toujours lieu le jeudi dans la salle 4. [[Mais à partir de la semaine prochaine, nous commencerons à 18 h 30 et non à 19 heures.]] Apportez vos crayons, comme d'habitude.\nPaul",
    "textEn": "Dear students,\nThe drawing class is still on Thursdays in room 4. [[But from next week, we will start at 6:30 p.m. and not at 7 p.m.]] Bring your pencils, as usual.\nPaul",
    "question": "Qu'est-ce qui change pour le cours de dessin ?",
    "questionEn": "What changes for the drawing class?",
    "options": [
      "La salle",
      "Le jour",
      "Le matériel",
      "L'horaire"
    ],
    "optionsEn": [
      "The room",
      "The day",
      "The materials",
      "The time"
    ],
    "answer": 3,
    "why": "6:30 p.m. and not 7 p.m.: the start time changes. \"L'horaire\" means the time or schedule.",
    "whyNot": "A and B: \"a toujours lieu le jeudi dans la salle 4\" means they stay the same. C: \"comme d'habitude\" (as usual), so no change.",
    "vocab": [
      [
        "un élève",
        "a student"
      ],
      [
        "un cours de dessin",
        "a drawing class"
      ],
      [
        "toujours",
        "still, always"
      ],
      [
        "à partir de",
        "from, starting"
      ],
      [
        "la semaine prochaine",
        "next week"
      ],
      [
        "un crayon",
        "a pencil"
      ],
      [
        "comme d'habitude",
        "as usual"
      ]
    ]
  },
  {
    "text": "PHARMACIE DU CENTRE\nDu lundi au vendredi : 9 h – 21 h\nSamedi : 9 h – 17 h\n[[Nouveau ! Nous sommes maintenant ouverts le dimanche matin, de 10 h à 13 h.]]",
    "textEn": "CENTRE PHARMACY\nMonday to Friday: 9 a.m. – 9 p.m.\nSaturday: 9 a.m. – 5 p.m.\n[[New! We are now open on Sunday morning, from 10 a.m. to 1 p.m.]]",
    "question": "Quelle est la nouveauté à la pharmacie ?",
    "questionEn": "What is new at the pharmacy?",
    "options": [
      "Elle ferme plus tard le samedi",
      "Elle livre les médicaments",
      "Elle ouvre un jour de plus",
      "Elle change d'adresse en semaine"
    ],
    "optionsEn": [
      "It closes later on Saturday",
      "It delivers medicines",
      "It opens one more day",
      "It changes address on weekdays"
    ],
    "answer": 2,
    "why": "\"Nouveau\" introduces the new thing: it is now open on Sunday. That is one more day (\"un jour de plus\").",
    "whyNot": "A: only Sunday is new. B and D: no delivery and no new address in the text.",
    "vocab": [
      [
        "du lundi au vendredi",
        "from Monday to Friday"
      ],
      [
        "nouveau",
        "new"
      ],
      [
        "maintenant",
        "now"
      ],
      [
        "ouvert",
        "open"
      ],
      [
        "le dimanche matin",
        "on Sunday morning"
      ],
      [
        "fermer",
        "to close"
      ],
      [
        "livrer",
        "to deliver"
      ]
    ]
  },
  {
    "text": "MARCHÉ BIO\nChers clients, pour protéger la nature, [[nous ne donnons plus de sacs en plastique. Pensez à venir avec votre panier !]] Vous pouvez aussi acheter un sac en tissu à l'entrée pour 3 $.",
    "textEn": "ORGANIC MARKET\nDear customers, to protect nature, [[we no longer give plastic bags. Remember to come with your basket!]] You can also buy a cloth bag at the entrance for $3.",
    "question": "Que demande le marché aux clients ?",
    "questionEn": "What does the market ask its customers?",
    "options": [
      "D'apporter leur sac",
      "De payer 3 $ à l'entrée",
      "D'acheter moins de plastique",
      "De rapporter leurs vieux sacs"
    ],
    "optionsEn": [
      "To bring their own bag",
      "To pay $3 to enter",
      "To buy less plastic",
      "To return their old bags"
    ],
    "answer": 0,
    "why": "\"Venir avec votre panier\" means bring something to carry your shopping. \"Panier\" becomes \"sac\" in the answer.",
    "whyNot": "B: $3 is the price of a cloth bag, not of the entrance. C: the market stops giving plastic bags. D: nobody asks for old bags.",
    "vocab": [
      [
        "un client",
        "a customer"
      ],
      [
        "protéger",
        "to protect"
      ],
      [
        "ne… plus",
        "no longer"
      ],
      [
        "un sac",
        "a bag"
      ],
      [
        "un panier",
        "a basket"
      ],
      [
        "en tissu",
        "made of cloth"
      ],
      [
        "apporter",
        "to bring"
      ]
    ]
  },
  {
    "text": "Salut Mehdi,\nNous campons au bord d'un lac. Les enfants nagent toute la journée et nos voisins sont très drôles. [[Le seul problème, c'est la nuit : il fait 5 degrés sous la tente !]] Nous rentrons samedi.\nÀ bientôt,\nCarole",
    "textEn": "Hi Mehdi,\nWe are camping by a lake. The children swim all day and our neighbours are very funny. [[The only problem is the night: it is 5 degrees in the tent!]] We come home on Saturday.\nSee you soon,\nCarole",
    "question": "De quoi Carole se plaint-elle ?",
    "questionEn": "What does Carole complain about?",
    "options": [
      "Du bruit des voisins",
      "Du froid",
      "De l'eau du lac",
      "De la durée du séjour"
    ],
    "optionsEn": [
      "The noise of the neighbours",
      "The cold",
      "The water of the lake",
      "The length of the stay"
    ],
    "answer": 1,
    "why": "\"Le seul problème\" introduces the complaint. 5 degrees at night is cold.",
    "whyNot": "A: the neighbours are funny. C: the children like to swim. D: she only says when they come home.",
    "vocab": [
      [
        "camper",
        "to camp"
      ],
      [
        "au bord de",
        "by, at the edge of"
      ],
      [
        "un lac",
        "a lake"
      ],
      [
        "nager",
        "to swim"
      ],
      [
        "drôle",
        "funny"
      ],
      [
        "la nuit",
        "the night"
      ],
      [
        "sous la tente",
        "in the tent"
      ],
      [
        "se plaindre",
        "to complain"
      ]
    ]
  },
  {
    "text": "VILLE DE SAINT-AUBIN\nDemain, nos équipes enlèvent la neige dans la rue des Pins. [[Ne laissez pas votre voiture dans la rue entre 7 h et 15 h.]] Vous pouvez la mettre gratuitement derrière l'école.",
    "textEn": "TOWN OF SAINT-AUBIN\nTomorrow our teams are removing the snow on Pins Street. [[Do not leave your car on the street between 7 a.m. and 3 p.m.]] You can put it behind the school for free.",
    "question": "Que doivent faire les habitants de la rue des Pins ?",
    "questionEn": "What must the residents of Pins Street do?",
    "options": [
      "Enlever la neige devant chez eux",
      "Payer le stationnement de l'école",
      "Rester à la maison jusqu'à 15 h",
      "Garer leur voiture ailleurs"
    ],
    "optionsEn": [
      "Remove the snow in front of their home",
      "Pay for parking at the school",
      "Stay at home until 3 p.m.",
      "Park their car somewhere else"
    ],
    "answer": 3,
    "why": "The car cannot stay on the street. So they must park it in another place (\"ailleurs\").",
    "whyNot": "A: the town teams remove the snow. B: the school parking is free. C: the time is for the cars, not for the people.",
    "vocab": [
      [
        "demain",
        "tomorrow"
      ],
      [
        "une équipe",
        "a team"
      ],
      [
        "enlever",
        "to remove"
      ],
      [
        "la neige",
        "the snow"
      ],
      [
        "laisser",
        "to leave"
      ],
      [
        "derrière",
        "behind"
      ],
      [
        "garer",
        "to park"
      ],
      [
        "ailleurs",
        "somewhere else"
      ]
    ]
  },
  {
    "text": "CINÉMA LUMIÈRE\n[[Le mardi, les étudiants paient leur place 7 $ au lieu de 13 $.]] Montrez votre carte d'étudiant à la caisse. Offre valable pour tous les films, sauf les avant-premières.",
    "textEn": "LUMIÈRE CINEMA\n[[On Tuesdays, students pay $7 for their seat instead of $13.]] Show your student card at the ticket desk. Offer valid for all films, except previews.",
    "question": "Que propose ce cinéma le mardi ?",
    "questionEn": "What does this cinema offer on Tuesdays?",
    "options": [
      "Un tarif réduit",
      "Des films pour enfants",
      "Une carte gratuite",
      "Des rencontres avec des acteurs"
    ],
    "optionsEn": [
      "A reduced price",
      "Films for children",
      "A free card",
      "Meetings with actors"
    ],
    "answer": 0,
    "why": "$7 \"au lieu de\" (instead of) $13: students pay less. That is \"un tarif réduit\".",
    "whyNot": "B: the offer is for students. C: you show your card, you do not receive one. D: actors are not mentioned.",
    "vocab": [
      [
        "une place",
        "a seat, a ticket"
      ],
      [
        "au lieu de",
        "instead of"
      ],
      [
        "montrer",
        "to show"
      ],
      [
        "la caisse",
        "the ticket desk, the checkout"
      ],
      [
        "valable",
        "valid"
      ],
      [
        "sauf",
        "except"
      ],
      [
        "un tarif réduit",
        "a reduced price"
      ]
    ]
  },
  {
    "text": "Madame, Monsieur,\nJ'ai commandé un téléphone sur votre site le 2 mai. Je l'ai reçu hier, mais l'écran est cassé. Vous me proposez un bon d'achat, et je vous en remercie. [[Je préfère cependant être remboursé, car j'ai déjà acheté un autre appareil en magasin.]]\nCordialement,\nKarim Benali",
    "textEn": "Dear Sir or Madam,\nI ordered a phone on your site on May 2. I received it yesterday, but the screen is broken. You are offering me a voucher, and I thank you for it. [[However, I prefer to be refunded, because I have already bought another device in a store.]]\nRegards,\nKarim Benali",
    "question": "Que souhaite Karim Benali ?",
    "questionEn": "What does Karim Benali want?",
    "options": [
      "Recevoir un nouveau téléphone",
      "Faire réparer l'écran cassé",
      "Récupérer son argent",
      "Obtenir un bon d'achat plus élevé"
    ],
    "optionsEn": [
      "Receive a new phone",
      "Have the broken screen repaired",
      "Get his money back",
      "Get a bigger voucher"
    ],
    "answer": 2,
    "why": "\"Être remboursé\" means to get your money back. \"Récupérer son argent\" says the same thing.",
    "whyNot": "A: he already bought another phone. B: he does not ask for a repair. D: trap, the company offers a voucher, but he says \"cependant\" (however) and refuses it.",
    "vocab": [
      [
        "commander",
        "to order"
      ],
      [
        "hier",
        "yesterday"
      ],
      [
        "un écran",
        "a screen"
      ],
      [
        "cassé",
        "broken"
      ],
      [
        "un bon d'achat",
        "a voucher"
      ],
      [
        "cependant",
        "however"
      ],
      [
        "rembourser",
        "to refund"
      ],
      [
        "un appareil",
        "a device"
      ]
    ]
  },
  {
    "text": "À Beaulieu, une vingtaine d'enfants vont à l'école en « autobus pédestre » : un parent passe de maison en maison et tout le monde marche ensemble. L'idée est née après plusieurs accidents. [[« Le matin, il y avait trop de voitures devant l'école, c'était dangereux »]], raconte Sylvie, la fondatrice. Aujourd'hui, la rue est calme.",
    "textEn": "In Beaulieu, about twenty children go to school by \"walking bus\": a parent goes from house to house and everyone walks together. The idea was born after several accidents. [[\"In the morning there were too many cars in front of the school, it was dangerous,\"]] says Sylvie, the founder. Today the street is quiet.",
    "question": "Pourquoi ce projet a-t-il été créé ?",
    "questionEn": "Why was this project created?",
    "options": [
      "Pour remplacer un autobus trop cher",
      "Pour améliorer la sécurité",
      "Pour faire faire du sport aux enfants",
      "Pour aider les parents qui travaillent tôt"
    ],
    "optionsEn": [
      "To replace a bus that was too expensive",
      "To improve safety",
      "To make the children do sport",
      "To help parents who start work early"
    ],
    "answer": 1,
    "why": "The text speaks of accidents and says \"c'était dangereux\". The goal is safety (\"la sécurité\").",
    "whyNot": "A: it is called a bus, but there is no real bus and no price. C and D: sport and working parents are not mentioned.",
    "vocab": [
      [
        "une vingtaine de",
        "about twenty"
      ],
      [
        "marcher",
        "to walk"
      ],
      [
        "ensemble",
        "together"
      ],
      [
        "naître",
        "to be born"
      ],
      [
        "une voiture",
        "a car"
      ],
      [
        "dangereux",
        "dangerous"
      ],
      [
        "la sécurité",
        "safety"
      ],
      [
        "améliorer",
        "to improve"
      ]
    ]
  },
  {
    "text": "Le restaurant Le Platane cherche un serveur ou une serveuse. Vous n'avez jamais travaillé dans un restaurant ? Ce n'est pas un problème, nous vous formons. [[En revanche, vous devez absolument être libre le samedi et le dimanche.]] L'anglais est un plus. Envoyez votre CV à Mme Roche.",
    "textEn": "Le Platane restaurant is looking for a waiter or waitress. You have never worked in a restaurant? That is not a problem, we train you. [[On the other hand, you absolutely must be free on Saturday and Sunday.]] English is a plus. Send your CV to Ms. Roche.",
    "question": "Quelle condition est obligatoire pour ce poste ?",
    "questionEn": "Which condition is mandatory for this job?",
    "options": [
      "Travailler la fin de semaine",
      "Avoir déjà été serveur",
      "Parler très bien anglais",
      "Suivre une formation avant de postuler"
    ],
    "optionsEn": [
      "To work on weekends",
      "To have already been a waiter",
      "To speak English very well",
      "To take a training course before applying"
    ],
    "answer": 0,
    "why": "\"Vous devez absolument\" shows what is mandatory. Saturday and Sunday are \"la fin de semaine\".",
    "whyNot": "B: no experience is \"pas un problème\". C: English is only \"un plus\" (a bonus). D: the restaurant gives the training.",
    "vocab": [
      [
        "un serveur",
        "a waiter"
      ],
      [
        "former",
        "to train"
      ],
      [
        "en revanche",
        "on the other hand"
      ],
      [
        "libre",
        "free"
      ],
      [
        "absolument",
        "absolutely"
      ],
      [
        "un poste",
        "a job, a position"
      ],
      [
        "la fin de semaine",
        "the weekend"
      ],
      [
        "postuler",
        "to apply"
      ]
    ]
  },
  {
    "text": "Dans la cuisine de la résidence étudiante, Mme Gauthier, 74 ans, montre comment préparer une soupe. Chaque mardi, des retraités du quartier viennent cuisiner avec des jeunes. « Ils apprennent mes recettes, mais [[c'est surtout moi qui y gagne, dit-elle en riant. Depuis la mort de mon mari, mes soirées étaient bien longues. »]]",
    "textEn": "In the kitchen of the student residence, Mrs. Gauthier, 74, shows how to make a soup. Every Tuesday, retired people from the area come to cook with young people. \"They learn my recipes, but [[I am the one who gains the most, she says, laughing. Since my husband died, my evenings were very long.\"]]",
    "question": "Qu'est-ce que cette activité apporte à Mme Gauthier ?",
    "questionEn": "What does this activity give Mrs. Gauthier?",
    "options": [
      "Un petit revenu supplémentaire",
      "De nouvelles recettes",
      "De la compagnie",
      "Des repas gratuits chaque mardi"
    ],
    "optionsEn": [
      "A little extra income",
      "New recipes",
      "Company",
      "Free meals every Tuesday"
    ],
    "answer": 2,
    "why": "Her evenings were \"bien longues\" after her husband died: she was alone. Now she has people around her (\"de la compagnie\").",
    "whyNot": "A and D: no money and no free meals in the text. B: trap, the young people learn the recipes, not her.",
    "vocab": [
      [
        "un retraité",
        "a retired person"
      ],
      [
        "le quartier",
        "the neighbourhood"
      ],
      [
        "cuisiner",
        "to cook"
      ],
      [
        "une recette",
        "a recipe"
      ],
      [
        "surtout",
        "above all"
      ],
      [
        "gagner",
        "to gain, to win"
      ],
      [
        "la mort",
        "death"
      ],
      [
        "un mari",
        "a husband"
      ],
      [
        "une soirée",
        "an evening"
      ]
    ]
  },
  {
    "text": "Arriver au Canada en janvier avec une veste légère : Amina a connu cela. Elle a donc ouvert « Le Grand Manteau », un lieu un peu particulier. [[Les nouveaux arrivants y choisissent des bottes et un manteau, les portent tout l'hiver, puis les rapportent au printemps.]] Le service est gratuit ; il faut seulement laver les vêtements avant de les rendre.",
    "textEn": "Arriving in Canada in January with a light jacket: Amina knows what that is like. So she opened \"Le Grand Manteau\", a rather special place. [[Newcomers choose boots and a coat there, wear them all winter, then bring them back in spring.]] The service is free; you only have to wash the clothes before returning them.",
    "question": "Comment fonctionne « Le Grand Manteau » ?",
    "questionEn": "How does \"Le Grand Manteau\" work?",
    "options": [
      "On y vend des vêtements à bas prix",
      "On y donne des vêtements pour toujours",
      "On y apprend à réparer des manteaux",
      "On y prête des vêtements"
    ],
    "optionsEn": [
      "They sell clothes at low prices",
      "They give clothes away for good",
      "People learn to repair coats",
      "They lend clothes"
    ],
    "answer": 3,
    "why": "People wear the clothes and then \"les rapportent\" (bring them back). To give something for a limited time is \"prêter\" (to lend).",
    "whyNot": "A: the service is free. B: trap, it is free, but you must return the clothes. C: you wash the clothes, you do not repair them.",
    "vocab": [
      [
        "une veste légère",
        "a light jacket"
      ],
      [
        "un nouvel arrivant",
        "a newcomer"
      ],
      [
        "des bottes",
        "boots"
      ],
      [
        "rapporter",
        "to bring back"
      ],
      [
        "le printemps",
        "spring"
      ],
      [
        "laver",
        "to wash"
      ],
      [
        "rendre",
        "to give back"
      ],
      [
        "prêter",
        "to lend"
      ]
    ]
  },
  {
    "text": "« Vous partez où en vacances ? » Dans le salon de Chloé, on ne vous posera pas la question, sauf si vous le voulez. [[En réservant, le client peut cocher « coupe silencieuse ».]] L'idée lui est venue d'une cliente fatiguée, qui n'osait pas dire qu'elle avait envie de calme. Aujourd'hui, un client sur quatre choisit cette option, au même prix.",
    "textEn": "\"Where are you going on holiday?\" In Chloé's salon, nobody will ask you that question unless you want it. [[When booking, the customer can tick \"silent haircut\".]] The idea came from a tired customer who did not dare to say that she wanted quiet. Today one customer in four chooses this option, at the same price.",
    "question": "Quelle est l'originalité de ce salon de coiffure ?",
    "questionEn": "What is original about this hair salon?",
    "options": [
      "Il ouvre pendant les vacances",
      "On peut y venir sans discuter",
      "Ses prix sont plus bas qu'ailleurs",
      "Les clients y choisissent la musique"
    ],
    "optionsEn": [
      "It opens during the holidays",
      "You can come without chatting",
      "Its prices are lower than elsewhere",
      "Customers choose the music"
    ],
    "answer": 1,
    "why": "\"Coupe silencieuse\" means a haircut without conversation. \"Sans discuter\" means without chatting.",
    "whyNot": "A: holidays are only the usual question of hairdressers. C: the price is the same. D: music is not mentioned.",
    "vocab": [
      [
        "un salon de coiffure",
        "a hair salon"
      ],
      [
        "poser une question",
        "to ask a question"
      ],
      [
        "réserver",
        "to book"
      ],
      [
        "cocher",
        "to tick"
      ],
      [
        "une coupe",
        "a haircut"
      ],
      [
        "oser",
        "to dare"
      ],
      [
        "avoir envie de",
        "to want"
      ],
      [
        "un client sur quatre",
        "one customer in four"
      ]
    ]
  },
  {
    "text": "Au café Mirabeau, les ordinateurs sont interdits le samedi et le dimanche. « Je n'ai rien contre le travail, explique la patronne. [[Mais certains gardaient une table pendant cinq heures avec un seul café, et les familles repartaient, faute de place. »]] Quelques habitués se sont fâchés. Le chiffre d'affaires de la fin de semaine, lui, a augmenté.",
    "textEn": "At Café Mirabeau, laptops are banned on Saturdays and Sundays. \"I have nothing against work,\" explains the owner. [[\"But some people kept a table for five hours with a single coffee, and families were leaving because there was no room.\"]] A few regulars got angry. Weekend sales, however, have gone up.",
    "question": "Pourquoi la patronne a-t-elle pris cette décision ?",
    "questionEn": "Why did the owner make this decision?",
    "options": [
      "Pour libérer des tables",
      "Pour réduire le bruit",
      "Pour économiser l'électricité",
      "Pour obliger les habitués à se parler"
    ],
    "optionsEn": [
      "To free up tables",
      "To reduce noise",
      "To save electricity",
      "To force regulars to talk to each other"
    ],
    "answer": 0,
    "why": "People kept a table for hours and families left \"faute de place\" (because there was no room). She wanted free tables.",
    "whyNot": "B, C and D: noise, electricity and conversation are not in the text.",
    "vocab": [
      [
        "interdit",
        "forbidden"
      ],
      [
        "la patronne",
        "the owner (woman)"
      ],
      [
        "garder",
        "to keep"
      ],
      [
        "un seul",
        "only one"
      ],
      [
        "faute de",
        "for lack of"
      ],
      [
        "un habitué",
        "a regular customer"
      ],
      [
        "se fâcher",
        "to get angry"
      ],
      [
        "le chiffre d'affaires",
        "sales, turnover"
      ],
      [
        "libérer",
        "to free"
      ]
    ]
  },
  {
    "text": "Depuis un an, l'école Jean-Moulin sert un repas sans viande le lundi. Les parents craignaient que leurs enfants refusent de manger. Or la cuisinière a pesé les restes : [[on jette deux fois moins de nourriture ce jour-là.]] Son secret ? Elle fait goûter les plats à une classe avant de les mettre au menu. Le coût, lui, n'a presque pas changé.",
    "textEn": "For a year, Jean-Moulin school has served a meat-free meal on Mondays. Parents were afraid that their children would refuse to eat. But the cook weighed the leftovers: [[half as much food is thrown away on that day.]] Her secret? She has a class taste the dishes before putting them on the menu. The cost has hardly changed.",
    "question": "Quel est le résultat de cette expérience ?",
    "questionEn": "What is the result of this experiment?",
    "options": [
      "Les repas coûtent beaucoup moins cher",
      "Les parents ont demandé son arrêt",
      "Les élèves cuisinent à la maison",
      "Le gaspillage a diminué"
    ],
    "optionsEn": [
      "Meals cost much less",
      "Parents asked for it to stop",
      "Pupils cook at home",
      "Waste has gone down"
    ],
    "answer": 3,
    "why": "\"On jette deux fois moins\" = they throw away half as much. So there is less waste (\"gaspillage\").",
    "whyNot": "A: the cost has hardly changed. B: parents were afraid at the start, but they did not ask to stop. C: pupils taste the dishes at school.",
    "vocab": [
      [
        "un repas",
        "a meal"
      ],
      [
        "sans viande",
        "without meat"
      ],
      [
        "craindre",
        "to fear"
      ],
      [
        "peser",
        "to weigh"
      ],
      [
        "les restes",
        "leftovers"
      ],
      [
        "jeter",
        "to throw away"
      ],
      [
        "deux fois moins",
        "half as much"
      ],
      [
        "goûter",
        "to taste"
      ],
      [
        "le gaspillage",
        "waste"
      ]
    ]
  },
  {
    "text": "Pendant deux ans, Thomas a couru avec une application qui comparait ses résultats à ceux de ses amis. Au début, cela le motivait. « Puis je suis sorti courir malade, juste pour rester premier », avoue-t-il. Il a supprimé l'application en mars. [[« Maintenant, je cours moins vite, mais je regarde les arbres. J'ai retrouvé le plaisir. »]]",
    "textEn": "For two years, Thomas ran with an app that compared his results with those of his friends. At first, it motivated him. \"Then I went out running while I was sick, just to stay first,\" he admits. He deleted the app in March. [[\"Now I run more slowly, but I look at the trees. I enjoy it again.\"]]",
    "question": "Que dit Thomas de sa pratique actuelle ?",
    "questionEn": "What does Thomas say about his running today?",
    "options": [
      "Il court plus souvent qu'avant",
      "Il a arrêté à cause d'une maladie",
      "Il en profite davantage",
      "Il cherche une meilleure application"
    ],
    "optionsEn": [
      "He runs more often than before",
      "He stopped because of an illness",
      "He enjoys it more",
      "He is looking for a better app"
    ],
    "answer": 2,
    "why": "\"J'ai retrouvé le plaisir\" = the pleasure is back. \"En profiter davantage\" = to enjoy it more.",
    "whyNot": "A: he runs more slowly, he does not say more often. B: he was sick one day, but he still runs. D: he deleted the app and never mentions another one.",
    "vocab": [
      [
        "courir",
        "to run"
      ],
      [
        "comparer",
        "to compare"
      ],
      [
        "au début",
        "at the beginning"
      ],
      [
        "malade",
        "sick"
      ],
      [
        "avouer",
        "to admit"
      ],
      [
        "supprimer",
        "to delete"
      ],
      [
        "retrouver",
        "to find again"
      ],
      [
        "le plaisir",
        "pleasure"
      ],
      [
        "davantage",
        "more"
      ]
    ]
  },
  {
    "text": "Commander trois tailles du même pantalon, en garder une et renvoyer les deux autres : le geste est devenu banal, puisqu'il ne coûte rien. Rien à l'acheteur, du moins. [[Chaque colis retourné reprend la route, et une partie des articles, trop chère à trier et à remballer, finit détruite.]] Plusieurs marques font désormais payer les retours ; leurs clients, curieusement, choisissent mieux leur taille.",
    "textEn": "Ordering three sizes of the same trousers, keeping one and sending back the other two: the habit has become ordinary, because it costs nothing. Nothing to the buyer, at least. [[Each returned parcel goes back on the road, and some of the items, too expensive to sort and repack, end up destroyed.]] Several brands now charge for returns; curiously, their customers choose their size better.",
    "question": "Que montre l'auteur à propos des retours gratuits ?",
    "questionEn": "What does the author show about free returns?",
    "options": [
      "Ils ont un coût caché",
      "Ils rassurent les acheteurs",
      "Ils sont de plus en plus rares en magasin",
      "Ils permettent aux marques de gagner des clients"
    ],
    "optionsEn": [
      "They have a hidden cost",
      "They reassure buyers",
      "They are rarer and rarer in stores",
      "They allow brands to win customers"
    ],
    "answer": 0,
    "why": "\"Rien à l'acheteur, du moins\" means someone else pays. Transport and destroyed items are the \"coût caché\" (hidden cost).",
    "whyNot": "B and D: this may be true, but the text does not say it. C: the text is about online orders, not stores.",
    "vocab": [
      [
        "commander",
        "to order"
      ],
      [
        "une taille",
        "a size"
      ],
      [
        "renvoyer",
        "to send back"
      ],
      [
        "banal",
        "ordinary"
      ],
      [
        "du moins",
        "at least"
      ],
      [
        "un colis",
        "a parcel"
      ],
      [
        "trier",
        "to sort"
      ],
      [
        "détruire",
        "to destroy"
      ],
      [
        "désormais",
        "from now on"
      ],
      [
        "caché",
        "hidden"
      ]
    ]
  },
  {
    "text": "Depuis deux ans, Montclair éteint ses lampadaires entre minuit et cinq heures. La facture d'électricité a baissé et l'on revoit les étoiles. Certains habitants redoutaient une hausse des cambriolages. [[La police est formelle : leur nombre n'a pas bougé.]] Reste un sentiment : plusieurs femmes disent éviter désormais de rentrer seules après minuit, et la mairie a promis d'en tenir compte.",
    "textEn": "For two years, Montclair has switched off its street lights between midnight and 5 a.m. The electricity bill has gone down and the stars are visible again. Some residents feared a rise in burglaries. [[The police are clear: the number has not changed.]] A feeling remains: several women say they now avoid going home alone after midnight, and the town hall has promised to take this into account.",
    "question": "Quel a été l'effet de cette mesure sur les cambriolages ?",
    "questionEn": "What was the effect of this measure on burglaries?",
    "options": [
      "Elle les a fait augmenter",
      "Elle les a fait nettement diminuer",
      "Elle les a déplacés vers d'autres quartiers",
      "Elle n'a eu aucune influence"
    ],
    "optionsEn": [
      "It made them increase",
      "It made them clearly decrease",
      "It moved them to other areas",
      "It had no influence"
    ],
    "answer": 3,
    "why": "\"Leur nombre n'a pas bougé\" = the number did not change. So there was no effect.",
    "whyNot": "A: this is what people feared, not what happened. B: trap, the electricity bill went down, not burglaries. C: other areas are not mentioned.",
    "vocab": [
      [
        "éteindre",
        "to switch off"
      ],
      [
        "un lampadaire",
        "a street light"
      ],
      [
        "une facture",
        "a bill"
      ],
      [
        "baisser",
        "to go down"
      ],
      [
        "une étoile",
        "a star"
      ],
      [
        "redouter",
        "to fear"
      ],
      [
        "un cambriolage",
        "a burglary"
      ],
      [
        "formel",
        "clear, definite"
      ],
      [
        "éviter",
        "to avoid"
      ],
      [
        "tenir compte de",
        "to take into account"
      ]
    ]
  },
  {
    "text": "Boulangeries, musées, autobus : les lieux qui refusent les billets et les pièces se multiplient. C'est plus rapide, dit-on, et plus sûr. Ceux qui vantent cette évolution ont tous une carte en poche. [[Mais que répondre à la dame de 85 ans qui gère son budget avec des enveloppes, ou à l'homme sans compte en banque ?]] Un progrès qui laisse des gens à la porte mérite au moins une discussion.",
    "textEn": "Bakeries, museums, buses: places that refuse notes and coins are multiplying. It is faster, people say, and safer. Those who praise this change all have a card in their pocket. [[But what do we say to the 85-year-old lady who manages her budget with envelopes, or to the man without a bank account?]] Progress that leaves people at the door deserves at least a discussion.",
    "question": "Que regrette l'auteur dans la disparition de l'argent liquide ?",
    "questionEn": "What does the author regret about the disappearance of cash?",
    "options": [
      "Elle ralentit le service dans les commerces",
      "Elle exclut une partie de la population",
      "Elle augmente les risques de vol",
      "Elle pousse les gens à dépenser davantage"
    ],
    "optionsEn": [
      "It slows down service in shops",
      "It excludes part of the population",
      "It increases the risk of theft",
      "It pushes people to spend more"
    ],
    "answer": 1,
    "why": "The old lady and the man without a bank account cannot pay. \"Laisse des gens à la porte\" = it excludes people.",
    "whyNot": "A and C: the text says it is faster and safer. D: spending more is not mentioned.",
    "vocab": [
      [
        "un billet",
        "a banknote"
      ],
      [
        "une pièce",
        "a coin"
      ],
      [
        "se multiplier",
        "to multiply"
      ],
      [
        "vanter",
        "to praise"
      ],
      [
        "gérer",
        "to manage"
      ],
      [
        "une enveloppe",
        "an envelope"
      ],
      [
        "un compte en banque",
        "a bank account"
      ],
      [
        "mériter",
        "to deserve"
      ],
      [
        "l'argent liquide",
        "cash"
      ],
      [
        "exclure",
        "to exclude"
      ]
    ]
  },
  {
    "text": "Chez Novalis, quatre chiens dorment sous les bureaux. La direction y voyait un moyen d'attirer de jeunes employés. L'effet principal a été différent. [[« On se parle entre services, alors qu'avant on se croisait sans un mot. Le chien donne un prétexte », remarque une comptable.]] Tout n'est pas parfait : une salle sans animaux a dû être créée pour les personnes qui ne les supportent pas.",
    "textEn": "At Novalis, four dogs sleep under the desks. Management saw it as a way to attract young employees. The main effect was different. [[\"People from different departments talk to each other, whereas before we passed each other without a word. The dog gives us an excuse,\" notes an accountant.]] Not everything is perfect: an animal-free room had to be created for people who can't stand them.",
    "question": "Quel a été le principal effet de la présence des chiens ?",
    "questionEn": "What was the main effect of having dogs there?",
    "options": [
      "Un recrutement plus facile",
      "Une baisse du stress des employés",
      "De meilleurs contacts entre collègues",
      "Des disputes plus fréquentes entre les services"
    ],
    "optionsEn": [
      "Easier recruitment",
      "A drop in employees' stress",
      "Better contact between colleagues",
      "More frequent arguments between departments"
    ],
    "answer": 2,
    "why": "Before: \"sans un mot\" (without a word). Now: \"on se parle\". So contact between colleagues is better.",
    "whyNot": "A: this was the goal of management, but \"l'effet principal a été différent\". B: stress is not mentioned. D: a special room was created, but arguments are not mentioned.",
    "vocab": [
      [
        "la direction",
        "management"
      ],
      [
        "un moyen de",
        "a way to"
      ],
      [
        "attirer",
        "to attract"
      ],
      [
        "un service",
        "a department"
      ],
      [
        "se croiser",
        "to pass each other"
      ],
      [
        "un prétexte",
        "an excuse"
      ],
      [
        "un comptable",
        "an accountant"
      ],
      [
        "supporter",
        "to stand, to bear (not \"to support\")"
      ]
    ]
  },
  {
    "text": "Vingt mètres carrés sur des roues, un petit poêle, presque pas de factures : la maison miniature fait rêver sur les réseaux sociaux. Ceux qui passent à l'acte découvrent vite la réalité. [[La plupart des communes refusent qu'on s'installe à l'année sur un terrain, même quand on en est propriétaire.]] Beaucoup vivent donc dans une semi-clandestinité, prêts à déménager au premier courrier de la mairie.",
    "textEn": "Twenty square metres on wheels, a small stove, almost no bills: the tiny house makes people dream on social media. Those who take the step quickly discover reality. [[Most towns refuse to let people settle on a piece of land all year round, even when they own it.]] So many live half in hiding, ready to move at the first letter from the town hall.",
    "question": "À quel obstacle se heurtent les habitants de ces maisons ?",
    "questionEn": "What obstacle do people living in these houses face?",
    "options": [
      "Au prix élevé des terrains",
      "Au manque d'espace pour une famille",
      "À des factures plus lourdes que prévu",
      "Aux règlements locaux"
    ],
    "optionsEn": [
      "The high price of land",
      "The lack of space for a family",
      "Bills that are higher than expected",
      "Local regulations"
    ],
    "answer": 3,
    "why": "\"La plupart des communes refusent\": the rules of the town are the problem. That is \"les règlements locaux\".",
    "whyNot": "A: they may even own the land. B: the size is described, but not as a problem. C: there are almost no bills.",
    "vocab": [
      [
        "un mètre carré",
        "a square metre"
      ],
      [
        "une roue",
        "a wheel"
      ],
      [
        "un poêle",
        "a stove"
      ],
      [
        "passer à l'acte",
        "to take action"
      ],
      [
        "un terrain",
        "a piece of land"
      ],
      [
        "à l'année",
        "all year round"
      ],
      [
        "un propriétaire",
        "an owner"
      ],
      [
        "la clandestinité",
        "hiding"
      ],
      [
        "déménager",
        "to move house"
      ],
      [
        "se heurter à",
        "to come up against"
      ]
    ]
  },
  {
    "text": "Quand « L'Écho de la Vallée » a fermé, peu de gens ont protesté : on lisait les nouvelles sur son téléphone. Trois ans plus tard, une chercheuse a comparé la région à sa voisine, qui a gardé son journal. [[Dans la vallée, on vote moins aux élections municipales et l'on connaît rarement le nom du maire.]] Les réseaux racontent le monde entier ; personne ne raconte plus le conseil municipal.",
    "textEn": "When \"L'Écho de la Vallée\" closed, few people protested: they read the news on their phone. Three years later, a researcher compared the region with its neighbour, which kept its newspaper. [[In the valley, people vote less in local elections and rarely know the name of the mayor.]] Social networks tell us about the whole world; nobody reports on the town council any more.",
    "question": "Qu'a entraîné la fermeture du journal ?",
    "questionEn": "What did the closing of the newspaper lead to?",
    "options": [
      "Un désintérêt pour la vie locale",
      "De nombreuses protestations des lecteurs",
      "La création d'un site d'information",
      "Une hausse des ventes de téléphones"
    ],
    "optionsEn": [
      "A loss of interest in local life",
      "Many protests from readers",
      "The creation of a news website",
      "A rise in phone sales"
    ],
    "answer": 0,
    "why": "People vote less and do not know the mayor. So they are less interested in local life.",
    "whyNot": "B: \"peu de gens ont protesté\" (few people). C: no new site is mentioned. D: people already read the news on their phone.",
    "vocab": [
      [
        "fermer",
        "to close"
      ],
      [
        "protester",
        "to protest"
      ],
      [
        "les nouvelles",
        "the news"
      ],
      [
        "une chercheuse",
        "a researcher (woman)"
      ],
      [
        "la voisine",
        "the neighbour"
      ],
      [
        "voter",
        "to vote"
      ],
      [
        "le maire",
        "the mayor"
      ],
      [
        "le conseil municipal",
        "the town council"
      ],
      [
        "entraîner",
        "to lead to"
      ],
      [
        "un désintérêt",
        "a loss of interest"
      ]
    ]
  },
  {
    "text": "Musique le lundi, natation le mercredi, anglais le samedi : beaucoup d'enfants ont un agenda de ministre. Leurs parents croient bien faire. [[Or c'est quand il n'y a rien de prévu qu'un enfant invente un jeu, transforme un carton en bateau et apprend à se connaître.]] « Je m'ennuie » n'est pas un appel au secours, rappelle une éducatrice ; c'est souvent le début d'une idée.",
    "textEn": "Music on Monday, swimming on Wednesday, English on Saturday: many children have a schedule like a government minister. Their parents think they are doing the right thing. [[But it is when nothing is planned that a child invents a game, turns a cardboard box into a boat and learns to know himself.]] \"I'm bored\" is not a cry for help, an educator reminds us; it is often the beginning of an idea.",
    "question": "Quelle idée l'auteur défend-il ?",
    "questionEn": "What idea does the author defend?",
    "options": [
      "Les enfants devraient choisir leurs activités",
      "L'ennui est utile aux enfants",
      "Les activités coûtent trop cher aux familles",
      "Les parents ne jouent plus assez avec leurs enfants"
    ],
    "optionsEn": [
      "Children should choose their activities",
      "Boredom is useful for children",
      "Activities cost families too much",
      "Parents no longer play enough with their children"
    ],
    "answer": 1,
    "why": "When nothing is planned, the child invents and learns. So \"l'ennui\" (boredom) is good for children.",
    "whyNot": "A, C and D: choice, cost and playing with parents are not in the text.",
    "vocab": [
      [
        "la natation",
        "swimming"
      ],
      [
        "un agenda",
        "a schedule, a diary"
      ],
      [
        "croire bien faire",
        "to think you are doing the right thing"
      ],
      [
        "or",
        "but, yet"
      ],
      [
        "prévu",
        "planned"
      ],
      [
        "un carton",
        "a cardboard box"
      ],
      [
        "s'ennuyer",
        "to be bored"
      ],
      [
        "un appel au secours",
        "a cry for help"
      ],
      [
        "l'ennui",
        "boredom"
      ],
      [
        "utile",
        "useful"
      ]
    ]
  },
  {
    "text": "Avant de réserver un hôtel, nous lisons les avis des clients. Mais qui les écrit ? [[Rarement la personne satisfaite d'un séjour ordinaire : elle rentre chez elle et n'y pense plus. Prennent la plume les enchantés et les furieux.]] La moyenne affichée mélange donc deux extrêmes et décrit un hôtel qui n'existe pas. Mieux vaut lire trois commentaires nuancés que regarder le nombre d'étoiles.",
    "textEn": "Before booking a hotel, we read customer reviews. But who writes them? [[Rarely the person who is satisfied with an ordinary stay: they go home and think no more about it. Those who write are the delighted and the furious.]] So the average shown mixes two extremes and describes a hotel that does not exist. It is better to read three balanced comments than to look at the number of stars.",
    "question": "Pourquoi les notes des hôtels sont-elles peu fiables ?",
    "questionEn": "Why are hotel ratings not very reliable?",
    "options": [
      "Les hôtels paient pour de bons avis",
      "Les avis sont souvent trop anciens",
      "Les clients ordinaires s'expriment peu",
      "Les commentaires sont trop longs pour être lus"
    ],
    "optionsEn": [
      "Hotels pay for good reviews",
      "The reviews are often too old",
      "Ordinary customers say little",
      "The comments are too long to be read"
    ],
    "answer": 2,
    "why": "Only very happy or very angry people write. The ordinary satisfied customer \"n'y pense plus\" and writes nothing.",
    "whyNot": "A, B and D: false reviews, old reviews and long comments are not mentioned.",
    "vocab": [
      [
        "un avis",
        "a review, an opinion"
      ],
      [
        "satisfait",
        "satisfied"
      ],
      [
        "un séjour",
        "a stay"
      ],
      [
        "prendre la plume",
        "to write (to take the pen)"
      ],
      [
        "enchanté",
        "delighted"
      ],
      [
        "furieux",
        "furious"
      ],
      [
        "la moyenne",
        "the average"
      ],
      [
        "nuancé",
        "balanced"
      ],
      [
        "une étoile",
        "a star"
      ],
      [
        "fiable",
        "reliable"
      ]
    ]
  },
  {
    "text": "À l'école, la maîtresse avait conseillé aux parents de Linh de lui parler français à la maison, « pour l'aider ». Ils ont obéi, dans un français hésitant. Linh a aujourd'hui trente ans, un excellent métier et un regret. [[« Avec ma grand-mère, je souris beaucoup, parce que je ne peux pas lui raconter ma vie. »]] On sait désormais que deux langues ne se gênent pas. Le conseil, lui, circule encore.",
    "textEn": "At school, the teacher had advised Linh's parents to speak French to her at home, \"to help her\". They obeyed, in hesitant French. Linh is thirty today, with an excellent job and one regret. [[\"With my grandmother I smile a lot, because I can't tell her about my life.\"]] We now know that two languages do not get in each other's way. The advice, however, is still going around.",
    "question": "Que regrette Linh ?",
    "questionEn": "What does Linh regret?",
    "options": [
      "De mal parler la langue de sa famille",
      "D'avoir appris le français trop tard",
      "D'avoir choisi un métier difficile",
      "De vivre loin de sa grand-mère depuis l'enfance"
    ],
    "optionsEn": [
      "Speaking her family's language badly",
      "Having learned French too late",
      "Having chosen a difficult job",
      "Living far from her grandmother since childhood"
    ],
    "answer": 0,
    "why": "She cannot talk about her life with her grandmother. Her parents stopped using their language, so she does not really speak it.",
    "whyNot": "B: she spoke French from childhood. C: her job is excellent. D: distance is not mentioned, the problem is the language.",
    "vocab": [
      [
        "conseiller",
        "to advise"
      ],
      [
        "obéir",
        "to obey"
      ],
      [
        "hésitant",
        "hesitant"
      ],
      [
        "un métier",
        "a job, a profession"
      ],
      [
        "un regret",
        "a regret"
      ],
      [
        "sourire",
        "to smile"
      ],
      [
        "raconter",
        "to tell"
      ],
      [
        "se gêner",
        "to get in each other's way"
      ],
      [
        "un conseil",
        "a piece of advice"
      ],
      [
        "circuler",
        "to go around"
      ]
    ]
  },
  {
    "text": "Le train s'ébranla. Sur le quai, sa mère agitait un mouchoir et pleurait ; il agita la main lui aussi, le temps qu'il fallait. Puis le quai glissa, les dernières maisons disparurent. [[Il s'aperçut alors qu'il respirait largement, comme un homme qu'on a longtemps tenu serré et qu'on lâche.]] Il eut un peu honte, regarda autour de lui, et ouvrit la fenêtre.",
    "textEn": "The train started to move. On the platform, his mother was waving a handkerchief and crying; he waved his hand too, for as long as was needed. Then the platform slid away, the last houses disappeared. [[He noticed then that he was breathing deeply, like a man who has been held tight for a long time and is let go.]] He was a little ashamed, looked around him, and opened the window.",
    "question": "Qu'éprouve le personnage en partant ?",
    "questionEn": "What does the character feel as he leaves?",
    "options": [
      "De la tristesse",
      "De la colère contre sa mère",
      "De la peur devant l'inconnu",
      "Du soulagement"
    ],
    "optionsEn": [
      "Sadness",
      "Anger at his mother",
      "Fear of the unknown",
      "Relief"
    ],
    "answer": 3,
    "why": "He breathes like a man who is finally free (\"qu'on lâche\"). This is relief. He is ashamed because he should be sad.",
    "whyNot": "A: his mother cries, not him. He waves only \"le temps qu'il fallait\". B: he is ashamed, not angry. C: nothing shows fear.",
    "vocab": [
      [
        "s'ébranler",
        "to start moving"
      ],
      [
        "le quai",
        "the platform"
      ],
      [
        "agiter",
        "to wave"
      ],
      [
        "un mouchoir",
        "a handkerchief"
      ],
      [
        "glisser",
        "to slide"
      ],
      [
        "s'apercevoir",
        "to notice"
      ],
      [
        "respirer",
        "to breathe"
      ],
      [
        "tenir serré",
        "to hold tight"
      ],
      [
        "lâcher",
        "to let go"
      ],
      [
        "avoir honte",
        "to be ashamed"
      ],
      [
        "le soulagement",
        "relief"
      ]
    ]
  },
  {
    "text": "Un accoudoir au milieu du banc, des pointes au pied de la vitrine, un siège trop incliné pour qu'on y reste longtemps : la ville parle à voix basse. Officiellement, ces aménagements améliorent le confort ou la propreté. [[En réalité, ils visent ceux qui n'ont pas d'autre lit, et évitent d'avoir à leur dire en face qu'on ne veut pas d'eux.]] Une interdiction serait débattue ; un accoudoir, lui, passe inaperçu.",
    "textEn": "An armrest in the middle of the bench, spikes at the foot of the shop window, a seat too sloped for anyone to stay on it long: the city speaks in a low voice. Officially, these installations improve comfort or cleanliness. [[In reality, they target those who have no other bed, and avoid having to tell them to their face that they are not wanted.]] A ban would be debated; an armrest goes unnoticed.",
    "question": "Que dénonce l'auteur dans ces aménagements ?",
    "questionEn": "What does the author denounce in these installations?",
    "options": [
      "Leur laideur",
      "Leur but caché",
      "Leur coût pour les habitants",
      "Leur manque de solidité face au mauvais temps"
    ],
    "optionsEn": [
      "Their ugliness",
      "Their hidden purpose",
      "Their cost for residents",
      "Their lack of strength against bad weather"
    ],
    "answer": 1,
    "why": "\"Officiellement\" gives the public reason and \"en réalité\" gives the true one: to keep homeless people away. So the real purpose is hidden.",
    "whyNot": "A, C and D: beauty, cost and solidity are not discussed in the text.",
    "vocab": [
      [
        "un accoudoir",
        "an armrest"
      ],
      [
        "un banc",
        "a bench"
      ],
      [
        "une pointe",
        "a spike"
      ],
      [
        "une vitrine",
        "a shop window"
      ],
      [
        "incliné",
        "sloped"
      ],
      [
        "à voix basse",
        "in a low voice"
      ],
      [
        "un aménagement",
        "an installation, a fitting"
      ],
      [
        "la propreté",
        "cleanliness"
      ],
      [
        "viser",
        "to target"
      ],
      [
        "une interdiction",
        "a ban"
      ],
      [
        "passer inaperçu",
        "to go unnoticed"
      ]
    ]
  },
  {
    "text": "« Parti de rien, il a tout réussi par son travail. » La presse raffole de ces portraits. [[On y cherche en vain la mention d'un prêt familial, d'un professeur attentif, d'une rencontre au bon moment.]] Ceux qui ont travaillé autant sans percer, personne ne les interroge. Le récit flatte le gagnant ; il laisse surtout entendre aux autres qu'ils n'ont à s'en prendre qu'à eux-mêmes.",
    "textEn": "\"Starting from nothing, he achieved everything through his work.\" The press loves these portraits. [[You look in vain for any mention of a family loan, an attentive teacher, a meeting at the right moment.]] Those who worked just as hard without succeeding are never interviewed. The story flatters the winner; above all, it suggests to the others that they have only themselves to blame.",
    "question": "Que reproche l'auteur à ces portraits ?",
    "questionEn": "What does the author hold against these portraits?",
    "options": [
      "D'encourager la paresse",
      "D'être écrits par les gagnants eux-mêmes",
      "De passer sous silence la chance",
      "De critiquer ceux qui ont hérité d'une fortune"
    ],
    "optionsEn": [
      "Encouraging laziness",
      "Being written by the winners themselves",
      "Keeping quiet about luck",
      "Criticising those who inherited a fortune"
    ],
    "answer": 2,
    "why": "A loan, a good teacher, a meeting at the right time: all this is luck. \"On y cherche en vain\" = the portraits never say it.",
    "whyNot": "A: they praise hard work. B: the press writes them. D: trap, a family loan is mentioned, but the portraits do not criticise anyone rich.",
    "vocab": [
      [
        "parti de rien",
        "starting from nothing"
      ],
      [
        "raffoler de",
        "to love, to be crazy about"
      ],
      [
        "en vain",
        "in vain"
      ],
      [
        "un prêt",
        "a loan"
      ],
      [
        "percer",
        "to succeed, to break through"
      ],
      [
        "interroger",
        "to interview"
      ],
      [
        "flatter",
        "to flatter"
      ],
      [
        "laisser entendre",
        "to suggest"
      ],
      [
        "s'en prendre à",
        "to blame"
      ],
      [
        "passer sous silence",
        "to keep quiet about"
      ]
    ]
  },
  {
    "text": "Il faut un peu de patience pour entrer dans « Les Heures basses ». Les cinquante premières pages traînent, les personnages se ressemblent, et plus d'un lecteur refermera le livre. Il aura tort. [[Car peu à peu les fils se nouent, et ce qui semblait du bavardage se révèle une mécanique d'une précision redoutable.]] On termine la dernière page en revenant aussitôt à la première.",
    "textEn": "You need a little patience to get into \"Les Heures basses\". The first fifty pages drag, the characters look alike, and more than one reader will close the book. They will be wrong. [[For little by little the threads come together, and what seemed like chatter turns out to be a mechanism of formidable precision.]] You finish the last page and go straight back to the first.",
    "question": "Quel est l'avis du critique sur ce roman ?",
    "questionEn": "What is the critic's opinion of this novel?",
    "options": [
      "Il récompense le lecteur patient",
      "Il est réservé aux spécialistes",
      "Il déçoit malgré un bon début",
      "Il aurait mérité cinquante pages de moins"
    ],
    "optionsEn": [
      "It rewards the patient reader",
      "It is only for specialists",
      "It disappoints despite a good start",
      "It should have been fifty pages shorter"
    ],
    "answer": 0,
    "why": "The start is slow, but then everything becomes precise and brilliant. The reader who waits is rewarded.",
    "whyNot": "B: specialists are not mentioned. C: it is the opposite, the start is weak and the rest is excellent. D: the slow pages become useful later.",
    "vocab": [
      [
        "la patience",
        "patience"
      ],
      [
        "traîner",
        "to drag"
      ],
      [
        "se ressembler",
        "to look alike"
      ],
      [
        "refermer",
        "to close"
      ],
      [
        "avoir tort",
        "to be wrong"
      ],
      [
        "un fil",
        "a thread"
      ],
      [
        "se nouer",
        "to come together, to knot"
      ],
      [
        "le bavardage",
        "chatter"
      ],
      [
        "se révéler",
        "to turn out to be"
      ],
      [
        "redoutable",
        "formidable"
      ],
      [
        "récompenser",
        "to reward"
      ]
    ]
  },
  {
    "text": "Cours de yoga à midi, corbeilles de fruits, application de méditation : l'entreprise prend soin de vous. L'attention est louable. [[On notera simplement qu'aucune de ces mesures ne touche aux délais impossibles ni aux postes supprimés qui ont rendu ces soins nécessaires.]] En apprenant au salarié à respirer, on lui confie poliment la responsabilité d'un mal dont il n'est pas l'auteur.",
    "textEn": "Yoga classes at noon, fruit baskets, a meditation app: the company takes care of you. The thought is commendable. [[We will simply note that none of these measures touches the impossible deadlines or the cut jobs that made this care necessary.]] By teaching employees to breathe, we politely hand them the responsibility for a problem they did not cause.",
    "question": "Que dénonce l'auteur dans ces mesures de bien-être ?",
    "questionEn": "What does the author denounce in these well-being measures?",
    "options": [
      "Leur coût pour les salariés",
      "Leur caractère obligatoire à l'heure du midi",
      "Leur manque de sérieux sur le plan médical",
      "Leur refus de traiter les vraies causes"
    ],
    "optionsEn": [
      "Their cost for employees",
      "The fact that they are compulsory at noon",
      "Their lack of medical seriousness",
      "Their refusal to deal with the real causes"
    ],
    "answer": 3,
    "why": "Impossible deadlines and cut jobs are the real causes. \"Aucune de ces mesures ne touche\" = nothing changes there.",
    "whyNot": "A, B and C: cost, obligation and medicine are not discussed. The problem is that the work itself does not change.",
    "vocab": [
      [
        "une corbeille",
        "a basket"
      ],
      [
        "prendre soin de",
        "to take care of"
      ],
      [
        "louable",
        "commendable"
      ],
      [
        "un délai",
        "a deadline"
      ],
      [
        "un poste supprimé",
        "a cut job"
      ],
      [
        "un salarié",
        "an employee"
      ],
      [
        "confier",
        "to entrust"
      ],
      [
        "un mal",
        "a problem, an ill"
      ],
      [
        "dénoncer",
        "to denounce"
      ],
      [
        "le bien-être",
        "well-being"
      ]
    ]
  },
  {
    "text": "Au téléphone, sa candidature intéressait ; à la fin de l'entretien, on lui a conseillé de « travailler sa prononciation ». Rien d'incompréhensible pourtant dans le français d'Ana, seulement une musique venue d'ailleurs. [[Nul n'oserait écarter quelqu'un pour sa couleur de peau en le lui disant en face ; pour son accent, on le fait avec le sourire, et même en croyant rendre service.]]",
    "textEn": "On the phone, her application was of interest; at the end of the interview, she was advised to \"work on her pronunciation\". Yet there was nothing incomprehensible in Ana's French, only a melody from elsewhere. [[Nobody would dare to reject someone for the colour of their skin and say it to their face; for their accent, people do it with a smile, and even believe they are being helpful.]]",
    "question": "Que souligne l'auteur à propos de l'accent ?",
    "questionEn": "What does the author point out about accents?",
    "options": [
      "Il empêche souvent de se faire comprendre",
      "Il donne lieu à une discrimination tolérée",
      "Il se corrige facilement avec un bon professeur",
      "Il intéresse de plus en plus les recruteurs"
    ],
    "optionsEn": [
      "It often prevents people from being understood",
      "It gives rise to a tolerated discrimination",
      "It is easily corrected with a good teacher",
      "It interests recruiters more and more"
    ],
    "answer": 1,
    "why": "People reject someone for an accent \"avec le sourire\": nobody is shocked. So this discrimination is accepted (\"tolérée\").",
    "whyNot": "A: Ana's French is easy to understand. C: no teacher is mentioned. D: her application was of interest, not her accent.",
    "vocab": [
      [
        "une candidature",
        "a job application"
      ],
      [
        "un entretien",
        "an interview"
      ],
      [
        "la prononciation",
        "pronunciation"
      ],
      [
        "venu d'ailleurs",
        "from elsewhere"
      ],
      [
        "nul",
        "nobody (formal)"
      ],
      [
        "écarter",
        "to reject"
      ],
      [
        "en face",
        "to someone's face"
      ],
      [
        "rendre service",
        "to be helpful"
      ],
      [
        "donner lieu à",
        "to give rise to"
      ],
      [
        "souligner",
        "to point out"
      ]
    ]
  },
  {
    "text": "Fallait-il rebâtir la tour du château de Vernes, écroulée au XVIIe siècle ? Les visiteurs la trouvent splendide. Elle l'est, comme un décor. [[Faute de plans, les architectes ont imaginé ce que l'on ignorait, et nul panneau ne l'indique au public.]] La ruine, elle, ne mentait pas : elle montrait le temps. On a remplacé une question par une réponse inventée.",
    "textEn": "Should the tower of Vernes castle, which collapsed in the 17th century, have been rebuilt? Visitors find it splendid. It is, like a stage set. [[For lack of plans, the architects imagined what was not known, and no sign tells the public.]] The ruin did not lie: it showed time. A question has been replaced by an invented answer.",
    "question": "Que reproche l'auteur à cette reconstruction ?",
    "questionEn": "What does the author hold against this reconstruction?",
    "options": [
      "Sa laideur",
      "Son prix excessif pour la région",
      "Son manque d'authenticité",
      "Son échec auprès des visiteurs"
    ],
    "optionsEn": [
      "Its ugliness",
      "Its excessive price for the region",
      "Its lack of authenticity",
      "Its failure with visitors"
    ],
    "answer": 2,
    "why": "The architects \"ont imaginé\" and nobody tells the public. It is \"une réponse inventée\", so it is not authentic.",
    "whyNot": "A and D: visitors find it splendid. B: price is not mentioned.",
    "vocab": [
      [
        "rebâtir",
        "to rebuild"
      ],
      [
        "une tour",
        "a tower"
      ],
      [
        "s'écrouler",
        "to collapse"
      ],
      [
        "un décor",
        "a stage set"
      ],
      [
        "faute de",
        "for lack of"
      ],
      [
        "un plan",
        "a plan"
      ],
      [
        "ignorer",
        "not to know"
      ],
      [
        "un panneau",
        "a sign"
      ],
      [
        "une ruine",
        "a ruin"
      ],
      [
        "mentir",
        "to lie"
      ],
      [
        "l'authenticité",
        "authenticity"
      ]
    ]
  },
  {
    "text": "On dit du silence qu'il est vide. C'est n'avoir jamais partagé celui d'un vieil ami, assis au bout d'un jardin. [[Celui-là n'attend rien, ne cache rien ; il est ce qui reste quand tout le nécessaire a été dit.]] Les bavards craignent qu'entre deux phrases l'affection ne s'échappe. Ils la connaissent mal : elle ne se pose, comme certains oiseaux, que lorsqu'on cesse de remuer.",
    "textEn": "People say that silence is empty. They have never shared the silence of an old friend, sitting at the end of a garden. [[That one expects nothing, hides nothing; it is what remains when everything necessary has been said.]] Talkative people fear that affection will escape between two sentences. They know it badly: like certain birds, it only lands when we stop moving.",
    "question": "Que représente le silence pour l'auteur ?",
    "questionEn": "What does silence represent for the author?",
    "options": [
      "Un signe de complicité",
      "Une marque de timidité",
      "Un vide qu'il faut savoir combler",
      "Une façon polie de cacher un désaccord"
    ],
    "optionsEn": [
      "A sign of closeness",
      "A mark of shyness",
      "An emptiness one must know how to fill",
      "A polite way of hiding a disagreement"
    ],
    "answer": 0,
    "why": "It is the silence shared with an old friend, when words are not needed. This is \"complicité\": closeness and understanding.",
    "whyNot": "B: shyness is not mentioned. C: trap, \"on dit\" introduces the idea that he rejects. D: this silence \"ne cache rien\" (hides nothing).",
    "vocab": [
      [
        "vide",
        "empty"
      ],
      [
        "partager",
        "to share"
      ],
      [
        "au bout de",
        "at the end of"
      ],
      [
        "cacher",
        "to hide"
      ],
      [
        "le nécessaire",
        "what is necessary"
      ],
      [
        "un bavard",
        "a talkative person"
      ],
      [
        "s'échapper",
        "to escape"
      ],
      [
        "se poser",
        "to land"
      ],
      [
        "cesser de",
        "to stop"
      ],
      [
        "remuer",
        "to move"
      ],
      [
        "la complicité",
        "closeness, mutual understanding"
      ]
    ]
  },
  {
    "text": "Nous gagnons du temps partout : sur la lessive, le courrier, les voyages. Où le mettons-nous donc ? Mon grand-père, qui marchait une heure pour porter une lettre, avait des soirées ; je réponds en dix secondes et n'en ai plus. [[C'est que le temps gagné ne se dépose pas dans un coffre : il élève aussitôt ce que l'on attend de nous.]] La machine ne nous a pas rendus libres, elle nous a rendus joignables.",
    "textEn": "We save time everywhere: on laundry, mail, travel. So where do we put it? My grandfather, who walked an hour to deliver a letter, had evenings; I answer in ten seconds and no longer have any. [[The fact is that time saved is not placed in a safe: it immediately raises what is expected of us.]] The machine did not make us free, it made us reachable.",
    "question": "Selon l'auteur, que devient le temps gagné grâce à la technique ?",
    "questionEn": "According to the author, what becomes of the time saved thanks to technology?",
    "options": [
      "Il est consacré aux loisirs",
      "Il permet de mieux s'occuper de ses proches",
      "Il est gaspillé devant les écrans sans plaisir",
      "Il est absorbé par de nouvelles exigences"
    ],
    "optionsEn": [
      "It is devoted to leisure",
      "It lets people take better care of their loved ones",
      "It is wasted in front of screens without pleasure",
      "It is absorbed by new demands"
    ],
    "answer": 3,
    "why": "\"Il élève aussitôt ce que l'on attend de nous\" = people immediately expect more from us. So the free time disappears in new demands (\"exigences\").",
    "whyNot": "A: he has no evenings any more. B and C: family and screens are not in the text.",
    "vocab": [
      [
        "gagner du temps",
        "to save time"
      ],
      [
        "la lessive",
        "laundry"
      ],
      [
        "le courrier",
        "mail"
      ],
      [
        "porter une lettre",
        "to deliver a letter"
      ],
      [
        "se déposer",
        "to be placed"
      ],
      [
        "un coffre",
        "a safe"
      ],
      [
        "élever",
        "to raise"
      ],
      [
        "aussitôt",
        "immediately"
      ],
      [
        "attendre de",
        "to expect from"
      ],
      [
        "joignable",
        "reachable"
      ],
      [
        "une exigence",
        "a demand"
      ]
    ]
  },
  {
    "text": "Le collectionneur affirme chercher la pièce manquante. Observez-le le jour où il la trouve : il est poli avec elle, la range, et sa main déjà s'ennuie. [[Ce qu'il aimait, c'étaient les greniers, les fausses pistes, les lettres sans réponse ;]] l'objet n'était que l'alibi de la chasse. Une collection achevée est une petite mort bien classée. Aussi les plus sages en commencent-ils toujours une autre avant la fin.",
    "textEn": "The collector claims to be looking for the missing piece. Watch him on the day he finds it: he is polite with it, puts it away, and already his hand is bored. [[What he loved were the attics, the false trails, the unanswered letters;]] the object was only the excuse for the hunt. A finished collection is a small, well-filed death. So the wisest always start another one before the end.",
    "question": "D'après l'auteur, qu'est-ce qui anime le collectionneur ?",
    "questionEn": "According to the author, what drives the collector?",
    "options": [
      "La valeur des objets réunis",
      "La recherche elle-même",
      "Le désir d'impressionner les autres",
      "La peur de perdre ce qu'il possède déjà"
    ],
    "optionsEn": [
      "The value of the objects gathered",
      "The search itself",
      "The desire to impress others",
      "The fear of losing what he already owns"
    ],
    "answer": 1,
    "why": "Attics, false trails and letters are parts of the search. The object is only \"l'alibi de la chasse\" (the excuse for the hunt).",
    "whyNot": "A: when he has the object, he is bored. C and D: other people and fear of loss are not in the text.",
    "vocab": [
      [
        "un collectionneur",
        "a collector"
      ],
      [
        "la pièce manquante",
        "the missing piece"
      ],
      [
        "ranger",
        "to put away"
      ],
      [
        "un grenier",
        "an attic"
      ],
      [
        "une fausse piste",
        "a false trail"
      ],
      [
        "un alibi",
        "an excuse"
      ],
      [
        "la chasse",
        "the hunt"
      ],
      [
        "achevé",
        "finished"
      ],
      [
        "classer",
        "to file"
      ],
      [
        "sage",
        "wise"
      ],
      [
        "animer",
        "to drive"
      ]
    ]
  },
  {
    "text": "Un ami me demande conseil. Je réfléchis, je pèse, je réponds ; il me remercie et fait le contraire. J'en ai longtemps pris ombrage. [[Je comprends aujourd'hui qu'il n'était pas venu chercher mon avis, mais entendre le sien, dit assez haut pour y croire.]] Notre rôle, en ces affaires, est celui du mur pour le joueur de tennis : renvoyer la balle, et ne pas se vexer de n'être pas dans la partie.",
    "textEn": "A friend asks me for advice. I think, I weigh things up, I answer; he thanks me and does the opposite. For a long time I took offence. [[I understand today that he had not come to get my opinion, but to hear his own, said loudly enough to believe in it.]] Our role in these matters is that of the wall for the tennis player: to send the ball back, and not to be upset at not being in the game.",
    "question": "Selon l'auteur, que cherche celui qui demande un conseil ?",
    "questionEn": "According to the author, what does a person who asks for advice want?",
    "options": [
      "Une solution qu'il n'avait pas envisagée",
      "Un coupable en cas d'échec",
      "La confirmation de son propre choix",
      "Une preuve d'amitié dans un moment difficile"
    ],
    "optionsEn": [
      "A solution he had not thought of",
      "Someone to blame if it fails",
      "Confirmation of his own choice",
      "Proof of friendship at a difficult time"
    ],
    "answer": 2,
    "why": "He wants to \"entendre le sien\" (hear his own opinion) and believe in it. So he has already chosen and wants to be sure.",
    "whyNot": "A: he does not follow the advice, so he does not want a new solution. B and D: blame and proof of friendship are not mentioned.",
    "vocab": [
      [
        "demander conseil",
        "to ask for advice"
      ],
      [
        "réfléchir",
        "to think"
      ],
      [
        "peser",
        "to weigh"
      ],
      [
        "le contraire",
        "the opposite"
      ],
      [
        "prendre ombrage de",
        "to take offence at"
      ],
      [
        "un avis",
        "an opinion"
      ],
      [
        "haut",
        "loudly"
      ],
      [
        "renvoyer la balle",
        "to send the ball back"
      ],
      [
        "se vexer",
        "to be upset"
      ],
      [
        "une partie",
        "a game"
      ],
      [
        "envisager",
        "to consider"
      ]
    ]
  }
];

export default questions;
