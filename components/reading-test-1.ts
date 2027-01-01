import type { ReadingQuestion } from "./reading-section";

/*
 * Compréhension écrite, Test 1. Original texts written for Chez Harneet.
 * [[...]] marks the line that proves the answer. answer: 0 = A, 1 = B, 2 = C, 3 = D.
 * Order follows the exam: 1-4 A1, 5-10 A2, 11-19 B1, 20-29 B2, 30-35 C1, 36-39 C2.
 */
const questions: ReadingQuestion[] = [
  {
    "text": "Léa,\nJe suis chez le dentiste. Je rentre à 17 heures.\n[[Il n'y a plus de pain. Tu peux passer à la boulangerie ?]]\nMerci !\nPriya",
    "textEn": "Léa,\nI am at the dentist. I'll be back at 5 p.m.\n[[There is no more bread. Can you stop by the bakery?]]\nThanks!\nPriya",
    "question": "Que doit faire Léa ?",
    "questionEn": "What must Léa do?",
    "options": [
      "Aller chez le dentiste",
      "Appeler Priya",
      "Acheter du pain",
      "Préparer le repas"
    ],
    "optionsEn": [
      "Go to the dentist",
      "Call Priya",
      "Buy bread",
      "Prepare the meal"
    ],
    "answer": 2,
    "why": "There is no bread, and Priya asks Léa to go to the bakery. At a bakery you buy bread.",
    "whyNot": "A: Priya is at the dentist, not Léa. B and D: the note says nothing about a call or a meal.",
    "vocab": [
      [
        "le dentiste",
        "the dentist"
      ],
      [
        "rentrer",
        "to go back home"
      ],
      [
        "il n'y a plus de",
        "there is no more"
      ],
      [
        "le pain",
        "bread"
      ],
      [
        "passer à",
        "to stop by"
      ],
      [
        "la boulangerie",
        "the bakery"
      ],
      [
        "acheter",
        "to buy"
      ]
    ]
  },
  {
    "text": "PISCINE MUNICIPALE\n[[Le bonnet de bain est obligatoire pour tous les nageurs.]]\nMerci de prendre une douche avant d'entrer dans l'eau.",
    "textEn": "MUNICIPAL POOL\n[[A swimming cap is mandatory for all swimmers.]]\nPlease take a shower before entering the water.",
    "question": "À quoi sert cette affiche ?",
    "questionEn": "What is this notice for?",
    "options": [
      "À rappeler des règles",
      "À annoncer une fermeture",
      "À vendre des bonnets",
      "À proposer des cours"
    ],
    "optionsEn": [
      "To remind people of rules",
      "To announce a closure",
      "To sell swimming caps",
      "To offer lessons"
    ],
    "answer": 0,
    "why": "\"Obligatoire\" means you must do it. So the notice gives rules.",
    "whyNot": "B: the pool is not closing. C: the cap is required, not for sale. D: no lessons are mentioned.",
    "vocab": [
      [
        "la piscine",
        "the swimming pool"
      ],
      [
        "le bonnet de bain",
        "the swimming cap"
      ],
      [
        "obligatoire",
        "mandatory"
      ],
      [
        "le nageur",
        "the swimmer"
      ],
      [
        "prendre une douche",
        "to take a shower"
      ],
      [
        "une affiche",
        "a notice, a poster"
      ],
      [
        "une règle",
        "a rule"
      ]
    ]
  },
  {
    "text": "Salut Nora,\n[[Mon bus n'est pas encore là.]] Il y a beaucoup de neige. Commencez le film sans moi, j'arrive dans 30 minutes.\nKarim",
    "textEn": "Hi Nora,\n[[My bus isn't here yet.]] There is a lot of snow. Start the film without me, I'll be there in 30 minutes.\nKarim",
    "question": "Pourquoi Karim écrit-il à Nora ?",
    "questionEn": "Why does Karim write to Nora?",
    "options": [
      "Pour l'inviter au cinéma",
      "Pour dire qu'il est en retard",
      "Pour annuler la soirée",
      "Pour demander l'heure du film"
    ],
    "optionsEn": [
      "To invite her to the cinema",
      "To say he is late",
      "To cancel the evening",
      "To ask what time the film is"
    ],
    "answer": 1,
    "why": "His bus has not come and he will arrive in 30 minutes. So he is late.",
    "whyNot": "A: the film is already planned. C: he is still coming (\"j'arrive\"). D: he asks no question.",
    "vocab": [
      [
        "pas encore",
        "not yet"
      ],
      [
        "la neige",
        "the snow"
      ],
      [
        "commencer",
        "to start"
      ],
      [
        "sans moi",
        "without me"
      ],
      [
        "arriver",
        "to arrive"
      ],
      [
        "être en retard",
        "to be late"
      ],
      [
        "annuler",
        "to cancel"
      ]
    ]
  },
  {
    "text": "[[À VENDRE]]\nVélo bleu pour enfant, 6 à 9 ans. Très bon état. 60 $.\nTéléphonez à Marc après 18 h.",
    "textEn": "[[FOR SALE]]\nBlue child's bike, ages 6 to 9. Very good condition. $60.\nCall Marc after 6 p.m.",
    "question": "Que veut faire Marc ?",
    "questionEn": "What does Marc want to do?",
    "options": [
      "Réparer un vélo",
      "Louer un vélo",
      "Chercher un vélo",
      "Vendre un vélo"
    ],
    "optionsEn": [
      "Repair a bike",
      "Rent out a bike",
      "Look for a bike",
      "Sell a bike"
    ],
    "answer": 3,
    "why": "The title \"À vendre\" means \"for sale\", and there is a price of $60.",
    "whyNot": "A: the bike is already in good condition. B: renting is \"à louer\". C: Marc already has the bike.",
    "vocab": [
      [
        "à vendre",
        "for sale"
      ],
      [
        "le vélo",
        "the bike"
      ],
      [
        "un enfant",
        "a child"
      ],
      [
        "en bon état",
        "in good condition"
      ],
      [
        "téléphoner à",
        "to call"
      ],
      [
        "louer",
        "to rent"
      ],
      [
        "réparer",
        "to repair"
      ]
    ]
  },
  {
    "text": "Bonjour à tous,\nNotre barbecue a toujours lieu samedi à midi. Mais la météo annonce de la pluie. [[Nous ne mangerons donc pas au parc, mais dans la salle communautaire, rue des Érables.]] Apportez une boisson !\nSophie",
    "textEn": "Hello everyone,\nOur barbecue is still on Saturday at noon. But the forecast says rain. [[So we will not eat at the park, but in the community hall on Érables Street.]] Bring a drink!\nSophie",
    "question": "Qu'est-ce qui change pour le barbecue ?",
    "questionEn": "What changes for the barbecue?",
    "options": [
      "Le jour",
      "Le lieu",
      "L'heure",
      "Le menu"
    ],
    "optionsEn": [
      "The day",
      "The place",
      "The time",
      "The menu"
    ],
    "answer": 1,
    "why": "\"Pas au parc, mais dans la salle communautaire\": the place is different.",
    "whyNot": "A and C: \"toujours samedi à midi\" means the day and time stay the same. D: the menu is not mentioned.",
    "vocab": [
      [
        "avoir lieu",
        "to take place"
      ],
      [
        "toujours",
        "still"
      ],
      [
        "la météo",
        "the weather forecast"
      ],
      [
        "la pluie",
        "the rain"
      ],
      [
        "la salle communautaire",
        "the community hall"
      ],
      [
        "apporter",
        "to bring"
      ],
      [
        "une boisson",
        "a drink"
      ],
      [
        "le lieu",
        "the place"
      ]
    ]
  },
  {
    "text": "Bonjour Monsieur Singh,\n[[Le livre que vous avez réservé est arrivé.]] Il vous attend à l'accueil de la bibliothèque. Vous avez sept jours pour venir le prendre. Après ce délai, nous le proposerons à un autre lecteur.",
    "textEn": "Hello Mr. Singh,\n[[The book you reserved has arrived.]] It is waiting for you at the library front desk. You have seven days to come and get it. After that, we will offer it to another reader.",
    "question": "Pourquoi la bibliothèque écrit-elle à M. Singh ?",
    "questionEn": "Why does the library write to Mr. Singh?",
    "options": [
      "Son livre est disponible",
      "Son livre est en retard",
      "Sa carte n'est plus valable",
      "Son livre est perdu"
    ],
    "optionsEn": [
      "His book is available",
      "His book is overdue",
      "His card is no longer valid",
      "His book is lost"
    ],
    "answer": 0,
    "why": "\"Est arrivé\" and \"il vous attend\" mean the book is there. In the answer this becomes \"disponible\".",
    "whyNot": "B: the seven days are to pick it up, not to return it. C and D: nothing about a card or a lost book.",
    "vocab": [
      [
        "réserver",
        "to reserve"
      ],
      [
        "attendre",
        "to wait for"
      ],
      [
        "l'accueil",
        "the front desk"
      ],
      [
        "la bibliothèque",
        "the library"
      ],
      [
        "un délai",
        "a time limit"
      ],
      [
        "un lecteur",
        "a reader"
      ],
      [
        "disponible",
        "available"
      ]
    ]
  },
  {
    "text": "Chers parents,\nIl fait froid maintenant et les enfants jouent dehors chaque matin. [[Merci de mettre dans leur sac un manteau chaud, des gants et des bottes.]] Écrivez le nom de votre enfant sur chaque vêtement.\nL'équipe de la garderie",
    "textEn": "Dear parents,\nIt is cold now and the children play outside every morning. [[Please put a warm coat, gloves and boots in their bag.]] Write your child's name on each item of clothing.\nThe daycare team",
    "question": "Que demande la garderie aux parents ?",
    "questionEn": "What does the daycare ask the parents?",
    "options": [
      "De garder les enfants à la maison",
      "D'arriver plus tôt le matin",
      "D'acheter un nouveau sac",
      "De préparer des vêtements d'hiver"
    ],
    "optionsEn": [
      "To keep the children at home",
      "To arrive earlier in the morning",
      "To buy a new bag",
      "To prepare winter clothes"
    ],
    "answer": 3,
    "why": "Coat, gloves and boots are winter clothes (\"vêtements d'hiver\"). The answer uses one general word for the list.",
    "whyNot": "A: the children come and play outside. B: \"chaque matin\" is when they play. C: they only put clothes in the bag.",
    "vocab": [
      [
        "dehors",
        "outside"
      ],
      [
        "chaque matin",
        "every morning"
      ],
      [
        "un manteau",
        "a coat"
      ],
      [
        "des gants",
        "gloves"
      ],
      [
        "des bottes",
        "boots"
      ],
      [
        "un vêtement",
        "an item of clothing"
      ],
      [
        "la garderie",
        "the daycare"
      ],
      [
        "l'hiver",
        "winter"
      ]
    ]
  },
  {
    "text": "Chère Maman,\nJe travaille à Halifax depuis un mois. Mon bureau est petit et il pleut souvent, mais mes collègues sont gentils. [[Ce que j'aime le plus ici, c'est le calme.]] À Toronto, il y avait trop de bruit !\nJe t'embrasse,\nDaniel",
    "textEn": "Dear Mum,\nI have been working in Halifax for a month. My office is small and it often rains, but my colleagues are nice. [[What I like most here is the quiet.]] In Toronto there was too much noise!\nLove,\nDaniel",
    "question": "Qu'est-ce que Daniel préfère à Halifax ?",
    "questionEn": "What does Daniel like best in Halifax?",
    "options": [
      "Son bureau",
      "Le temps qu'il fait",
      "La tranquillité",
      "Les sorties"
    ],
    "optionsEn": [
      "His office",
      "The weather",
      "The peace and quiet",
      "Going out"
    ],
    "answer": 2,
    "why": "\"Ce que j'aime le plus\" means \"what I like most\". \"Le calme\" and \"la tranquillité\" mean the same thing.",
    "whyNot": "A: the office is small. B: it often rains. D: he does not talk about going out.",
    "vocab": [
      [
        "depuis un mois",
        "for one month"
      ],
      [
        "le bureau",
        "the office"
      ],
      [
        "souvent",
        "often"
      ],
      [
        "gentil",
        "nice, kind"
      ],
      [
        "le calme",
        "quiet, calm"
      ],
      [
        "trop de bruit",
        "too much noise"
      ],
      [
        "la tranquillité",
        "peace and quiet"
      ]
    ]
  },
  {
    "text": "CLINIQUE DU PARC\nVous ne pouvez pas venir à votre rendez-vous ? [[Téléphonez-nous au moins 24 heures avant.]] Sinon, vous devrez payer 40 $.",
    "textEn": "PARK CLINIC\nYou can't come to your appointment? [[Call us at least 24 hours before.]] Otherwise, you will have to pay $40.",
    "question": "Que doit faire un patient qui ne peut pas venir ?",
    "questionEn": "What must a patient who can't come do?",
    "options": [
      "Prévenir la clinique la veille",
      "Payer avant le rendez-vous",
      "Envoyer un courriel",
      "Venir un autre jour sans rendez-vous"
    ],
    "optionsEn": [
      "Tell the clinic the day before",
      "Pay before the appointment",
      "Send an email",
      "Come another day without an appointment"
    ],
    "answer": 0,
    "why": "\"24 heures avant\" is the day before, in French \"la veille\". \"Téléphoner\" becomes \"prévenir\" (to inform).",
    "whyNot": "B: you pay only if you do not call. C: you must phone, not email. D: this is not in the text.",
    "vocab": [
      [
        "un rendez-vous",
        "an appointment"
      ],
      [
        "au moins",
        "at least"
      ],
      [
        "avant",
        "before"
      ],
      [
        "sinon",
        "otherwise"
      ],
      [
        "devoir payer",
        "to have to pay"
      ],
      [
        "prévenir",
        "to inform, to warn"
      ],
      [
        "la veille",
        "the day before"
      ]
    ]
  },
  {
    "text": "BOUGEZ EN FAMILLE !\nCet été, [[le dimanche, les enfants de moins de 12 ans voyagent gratuitement dans les autobus de la ville.]] Ils doivent être avec un adulte qui a un billet.",
    "textEn": "GET MOVING AS A FAMILY!\nThis summer, [[on Sundays, children under 12 travel free on the city buses.]] They must be with an adult who has a ticket.",
    "question": "Que propose la ville cet été ?",
    "questionEn": "What is the city offering this summer?",
    "options": [
      "Des bus plus nombreux le dimanche",
      "Le transport gratuit pour certains enfants",
      "Des billets moins chers pour les adultes",
      "Des activités pour les jeunes"
    ],
    "optionsEn": [
      "More buses on Sundays",
      "Free transport for some children",
      "Cheaper tickets for adults",
      "Activities for young people"
    ],
    "answer": 1,
    "why": "\"Voyagent gratuitement\" = \"transport gratuit\". It is only for children under 12, so \"certains enfants\".",
    "whyNot": "A: the number of buses does not change. C: the adult needs a normal ticket. D: it is about buses, not activities.",
    "vocab": [
      [
        "bouger",
        "to move, to be active"
      ],
      [
        "le dimanche",
        "on Sundays"
      ],
      [
        "moins de 12 ans",
        "under 12"
      ],
      [
        "voyager",
        "to travel"
      ],
      [
        "gratuitement",
        "for free"
      ],
      [
        "la ville",
        "the city"
      ],
      [
        "un billet",
        "a ticket"
      ]
    ]
  },
  {
    "text": "Monsieur Tremblay,\nJe vous ai écrit il y a dix jours au sujet du chauffage de mon appartement. Il ne fonctionne toujours pas et la température ne dépasse pas 15 degrés. J'ai deux jeunes enfants. [[Je vous prie donc d'envoyer un technicien avant la fin de la semaine.]]\nCordialement,\nAnita Desai, appartement 12",
    "textEn": "Mr. Tremblay,\nI wrote to you ten days ago about the heating in my apartment. It still does not work and the temperature does not go above 15 degrees. I have two young children. [[I therefore ask you to send a technician before the end of the week.]]\nRegards,\nAnita Desai, apartment 12",
    "question": "Que veut Anita Desai ?",
    "questionEn": "What does Anita Desai want?",
    "options": [
      "Changer d'appartement",
      "Payer un loyer moins cher",
      "Remercier le propriétaire",
      "Obtenir une réparation rapide"
    ],
    "optionsEn": [
      "Change apartments",
      "Pay a lower rent",
      "Thank the landlord",
      "Get a quick repair"
    ],
    "answer": 3,
    "why": "She asks for a technician (repair) before the end of the week (quickly).",
    "whyNot": "A and B: she never talks about moving or rent. C: she is complaining, not thanking.",
    "vocab": [
      [
        "il y a dix jours",
        "ten days ago"
      ],
      [
        "au sujet de",
        "about"
      ],
      [
        "le chauffage",
        "the heating"
      ],
      [
        "fonctionner",
        "to work (a device)"
      ],
      [
        "dépasser",
        "to go above"
      ],
      [
        "je vous prie de",
        "I ask you to (formal)"
      ],
      [
        "la fin",
        "the end"
      ],
      [
        "une réparation",
        "a repair"
      ]
    ]
  },
  {
    "text": "Dans le quartier Saint-Louis, un terrain vide est devenu un jardin partagé. Chaque famille y cultive quelques légumes. Les récoltes restent modestes, mais ce n'est pas le plus important pour Mireille, la responsable. [[« Avant, les gens de la rue ne se disaient même pas bonjour. Maintenant, ils cuisinent ensemble »]], explique-t-elle avec fierté.",
    "textEn": "In the Saint-Louis neighbourhood, an empty lot has become a shared garden. Each family grows a few vegetables there. The harvests are still small, but that is not the most important thing for Mireille, who runs it. [[\"Before, people on the street didn't even say hello to each other. Now they cook together,\"]] she explains proudly.",
    "question": "Selon Mireille, quel est le principal intérêt du jardin ?",
    "questionEn": "According to Mireille, what is the main benefit of the garden?",
    "options": [
      "Il produit beaucoup de légumes",
      "Il embellit le quartier",
      "Il rapproche les habitants",
      "Il fait gagner de l'argent"
    ],
    "optionsEn": [
      "It produces many vegetables",
      "It makes the area prettier",
      "It brings residents closer",
      "It earns money"
    ],
    "answer": 2,
    "why": "Before: no hello. Now: they cook together. So the garden brings people closer (\"rapproche\").",
    "whyNot": "A: harvests are \"modestes\" (small). B and D: beauty and money are not mentioned.",
    "vocab": [
      [
        "un terrain vide",
        "an empty lot"
      ],
      [
        "un jardin partagé",
        "a shared garden"
      ],
      [
        "cultiver",
        "to grow (plants)"
      ],
      [
        "la récolte",
        "the harvest"
      ],
      [
        "modeste",
        "small, modest"
      ],
      [
        "ensemble",
        "together"
      ],
      [
        "la fierté",
        "pride"
      ],
      [
        "rapprocher",
        "to bring closer"
      ]
    ]
  },
  {
    "text": "Madame Kaur,\nNous avons le plaisir de vous confirmer votre embauche. Votre contrat devait commencer le 3 mars. [[En raison de travaux dans nos bureaux, nous vous attendrons finalement le 17 mars.]] Votre salaire et vos horaires restent les mêmes.\nLe service des ressources humaines",
    "textEn": "Ms. Kaur,\nWe are pleased to confirm that you have been hired. Your contract was supposed to start on March 3. [[Because of work in our offices, we will now expect you on March 17.]] Your salary and schedule stay the same.\nHuman resources",
    "question": "Qu'est-ce que Madame Kaur apprend ?",
    "questionEn": "What does Ms. Kaur learn?",
    "options": [
      "Son salaire va augmenter",
      "Elle commencera plus tard que prévu",
      "Son contrat est annulé",
      "Elle travaillera dans une autre ville"
    ],
    "optionsEn": [
      "Her salary will go up",
      "She will start later than planned",
      "Her contract is cancelled",
      "She will work in another city"
    ],
    "answer": 1,
    "why": "March 3 was the first date. Now it is March 17, so later than planned (\"plus tard que prévu\").",
    "whyNot": "A: the salary stays the same. C: her job is confirmed. D: the city does not change.",
    "vocab": [
      [
        "confirmer",
        "to confirm"
      ],
      [
        "une embauche",
        "a hiring"
      ],
      [
        "un contrat",
        "a contract"
      ],
      [
        "en raison de",
        "because of"
      ],
      [
        "des travaux",
        "building work"
      ],
      [
        "finalement",
        "in the end"
      ],
      [
        "les horaires",
        "the schedule"
      ],
      [
        "plus tard que prévu",
        "later than planned"
      ]
    ]
  },
  {
    "text": "Une fois par mois, l'association Répar'Ensemble ouvre son atelier. Grille-pain, lampe, pantalon déchiré : on peut tout apporter. Mais attention, ce n'est pas un service après-vente ! [[Ici, les bénévoles ne font pas le travail à votre place : ils vous montrent comment faire.]] Résultat, on repart avec un objet réparé et une nouvelle compétence.",
    "textEn": "Once a month, the Répar'Ensemble association opens its workshop. Toaster, lamp, torn trousers: you can bring anything. But be careful, it is not an after-sales service! [[Here, the volunteers do not do the work for you: they show you how to do it.]] As a result, you leave with a repaired object and a new skill.",
    "question": "Quelle est la particularité de cet atelier ?",
    "questionEn": "What is special about this workshop?",
    "options": [
      "On y achète des objets d'occasion",
      "On y laisse ses appareils à des professionnels",
      "On y donne ce qu'on n'utilise plus",
      "On y apprend à réparer soi-même"
    ],
    "optionsEn": [
      "You buy second-hand objects there",
      "You leave your devices with professionals",
      "You give away what you no longer use",
      "You learn to repair things yourself"
    ],
    "answer": 3,
    "why": "\"Ils vous montrent comment faire\" = they teach you. So you learn to repair by yourself (\"soi-même\").",
    "whyNot": "A and C: nothing is sold or given away. B: they are volunteers, and they do not do the work for you.",
    "vocab": [
      [
        "un atelier",
        "a workshop"
      ],
      [
        "un grille-pain",
        "a toaster"
      ],
      [
        "déchiré",
        "torn"
      ],
      [
        "un bénévole",
        "a volunteer"
      ],
      [
        "à votre place",
        "instead of you"
      ],
      [
        "montrer",
        "to show"
      ],
      [
        "une compétence",
        "a skill"
      ],
      [
        "soi-même",
        "oneself"
      ]
    ]
  },
  {
    "text": "Arrivé du Maroc il y a un an, Youssef a rejoint un programme de jumelage professionnel. Chaque semaine, il rencontre Claire, une ingénieure à la retraite. « Mon diplôme, je l'avais déjà, raconte-t-il. [[Ce qui me manquait, c'était de comprendre comment on se comporte dans une entreprise d'ici :]] comment parler à son chef, comment participer à une réunion. »",
    "textEn": "Youssef arrived from Morocco a year ago and joined a professional matching program. Every week he meets Claire, a retired engineer. \"I already had my degree,\" he says. [[\"What I was missing was understanding how people behave in a company here:]] how to talk to your boss, how to take part in a meeting.\"",
    "question": "Qu'est-ce que ce programme apporte à Youssef ?",
    "questionEn": "What does this program give Youssef?",
    "options": [
      "Une meilleure connaissance de la culture du travail",
      "Un diplôme reconnu au pays",
      "Un emploi dans l'entreprise de Claire",
      "Des cours de langue gratuits"
    ],
    "optionsEn": [
      "A better knowledge of work culture",
      "A degree recognised in the country",
      "A job in Claire's company",
      "Free language classes"
    ],
    "answer": 0,
    "why": "\"Comment on se comporte dans une entreprise\" = how people behave at work. That is \"la culture du travail\".",
    "whyNot": "B: he already had his degree. C: Claire is retired. D: no language classes are mentioned.",
    "vocab": [
      [
        "rejoindre",
        "to join"
      ],
      [
        "le jumelage",
        "matching, pairing"
      ],
      [
        "à la retraite",
        "retired"
      ],
      [
        "un diplôme",
        "a degree, a diploma"
      ],
      [
        "il me manque",
        "I am missing, I lack"
      ],
      [
        "se comporter",
        "to behave"
      ],
      [
        "une entreprise",
        "a company"
      ],
      [
        "une réunion",
        "a meeting"
      ]
    ]
  },
  {
    "text": "On le disait dépassé, et pourtant le train de nuit attire de nouveau les voyageurs. Certains le choisissent pour l'environnement. Mais quand on interroge les passagers, une autre raison revient plus souvent : [[« Je dors pendant le trajet et je ne paie pas d'hôtel »]], résume Hugo, 28 ans. Seul regret : les couchettes, toujours aussi étroites.",
    "textEn": "People said it was outdated, and yet the night train is attracting travellers again. Some choose it for the environment. But when passengers are asked, another reason comes up more often: [[\"I sleep during the trip and I don't pay for a hotel,\"]] sums up Hugo, 28. The only regret: the bunks, as narrow as ever.",
    "question": "Pourquoi la plupart des passagers choisissent-ils le train de nuit ?",
    "questionEn": "Why do most passengers choose the night train?",
    "options": [
      "Pour protéger la nature",
      "Pour le confort des couchettes",
      "Pour faire des économies",
      "Pour arriver plus vite"
    ],
    "optionsEn": [
      "To protect nature",
      "For the comfort of the bunks",
      "To save money",
      "To arrive faster"
    ],
    "answer": 2,
    "why": "The most common reason is \"je ne paie pas d'hôtel\". Not paying = saving money (\"faire des économies\").",
    "whyNot": "A: this is true only for \"certains\" (some). B: the bunks are narrow. D: speed is not mentioned. Trap: the text says \"une autre raison revient plus souvent\".",
    "vocab": [
      [
        "dépassé",
        "outdated"
      ],
      [
        "attirer",
        "to attract"
      ],
      [
        "l'environnement",
        "the environment"
      ],
      [
        "une raison",
        "a reason"
      ],
      [
        "le trajet",
        "the journey"
      ],
      [
        "une couchette",
        "a bunk"
      ],
      [
        "étroit",
        "narrow"
      ],
      [
        "faire des économies",
        "to save money"
      ]
    ]
  },
  {
    "text": "Depuis janvier, les employés de l'imprimerie Lavoie travaillent quatre jours par semaine, pour le même salaire. Le patron craignait de perdre des clients, mais les commandes sont livrées à temps. Les salariés sont contents de leur long week-end. [[Ils reconnaissent cependant que leurs journées, plus longues, sont épuisantes.]]",
    "textEn": "Since January, employees at the Lavoie print shop have worked four days a week for the same salary. The boss was afraid of losing customers, but orders are delivered on time. The employees are happy with their long weekend. [[However, they admit that their days, which are longer, are exhausting.]]",
    "question": "Quel est l'inconvénient de cette organisation ?",
    "questionEn": "What is the disadvantage of this arrangement?",
    "options": [
      "Les clients sont mécontents",
      "Les journées sont fatigantes",
      "Les salaires ont baissé",
      "Les commandes ont du retard"
    ],
    "optionsEn": [
      "Customers are unhappy",
      "The days are tiring",
      "Salaries have gone down",
      "Orders are late"
    ],
    "answer": 1,
    "why": "\"Cependant\" (however) introduces the negative point. \"Épuisantes\" = very tiring = \"fatigantes\".",
    "whyNot": "A: the boss was afraid of this, but it did not happen. C: same salary. D: orders are on time.",
    "vocab": [
      [
        "un employé",
        "an employee"
      ],
      [
        "craindre",
        "to fear"
      ],
      [
        "une commande",
        "an order"
      ],
      [
        "livrer",
        "to deliver"
      ],
      [
        "à temps",
        "on time"
      ],
      [
        "reconnaître",
        "to admit"
      ],
      [
        "cependant",
        "however"
      ],
      [
        "épuisant",
        "exhausting"
      ],
      [
        "un inconvénient",
        "a disadvantage"
      ]
    ]
  },
  {
    "text": "Chaque soir, la boulangère Inès Roy jetait une dizaine de pains. Cela la rendait malade. Depuis l'automne, elle utilise une application : [[à partir de 18 heures, les clients réservent un panier d'invendus à petit prix.]] « Je ne gagne presque rien dessus, dit-elle, mais ma poubelle est vide. »",
    "textEn": "Every evening, baker Inès Roy threw away about ten loaves. It made her sick. Since autumn she has used an app: [[from 6 p.m., customers reserve a basket of unsold goods at a low price.]] \"I earn almost nothing on it,\" she says, \"but my bin is empty.\"",
    "question": "Pourquoi Inès Roy utilise-t-elle une application ?",
    "questionEn": "Why does Inès Roy use an app?",
    "options": [
      "Pour éviter le gaspillage",
      "Pour augmenter ses bénéfices",
      "Pour livrer à domicile",
      "Pour ouvrir plus tard"
    ],
    "optionsEn": [
      "To avoid waste",
      "To increase her profits",
      "To deliver to homes",
      "To stay open later"
    ],
    "answer": 0,
    "why": "She used to throw bread away. Now she sells the \"invendus\" (unsold items) and her bin is empty. That is avoiding waste (\"gaspillage\").",
    "whyNot": "B: she earns almost nothing. C: customers reserve, no delivery. D: 6 p.m. is the time of the offer, not a new closing time.",
    "vocab": [
      [
        "jeter",
        "to throw away"
      ],
      [
        "une dizaine de",
        "about ten"
      ],
      [
        "utiliser",
        "to use"
      ],
      [
        "les invendus",
        "unsold goods"
      ],
      [
        "à petit prix",
        "at a low price"
      ],
      [
        "gagner",
        "to earn"
      ],
      [
        "la poubelle",
        "the bin"
      ],
      [
        "le gaspillage",
        "waste"
      ]
    ]
  },
  {
    "text": "Installer des ruches sur les toits est devenu une mode dans les grandes villes. Les entreprises y voient un geste pour la nature. La biologiste Jeanne Morel est moins enthousiaste : [[« Les abeilles domestiques mangent les fleurs dont les abeilles sauvages ont besoin. En voulant aider, on leur fait du tort. »]] Elle conseille plutôt de planter des fleurs.",
    "textEn": "Putting beehives on roofs has become a trend in big cities. Companies see it as a gesture for nature. Biologist Jeanne Morel is less enthusiastic: [[\"Domestic bees eat from the flowers that wild bees need. By trying to help, we harm them.\"]] She advises planting flowers instead.",
    "question": "Que pense Jeanne Morel des ruches en ville ?",
    "questionEn": "What does Jeanne Morel think of hives in the city?",
    "options": [
      "Elles produisent un mauvais miel",
      "Elles coûtent trop cher aux entreprises",
      "Elles sont dangereuses pour les habitants",
      "Elles nuisent à d'autres insectes"
    ],
    "optionsEn": [
      "They produce bad honey",
      "They cost companies too much",
      "They are dangerous for residents",
      "They harm other insects"
    ],
    "answer": 3,
    "why": "\"On leur fait du tort\" = we harm them = \"nuire à\". \"D'autres insectes\" means the wild bees.",
    "whyNot": "A, B and C: honey, cost and danger for people are not in the text.",
    "vocab": [
      [
        "une ruche",
        "a beehive"
      ],
      [
        "le toit",
        "the roof"
      ],
      [
        "un geste",
        "a gesture, an action"
      ],
      [
        "une abeille",
        "a bee"
      ],
      [
        "sauvage",
        "wild"
      ],
      [
        "avoir besoin de",
        "to need"
      ],
      [
        "faire du tort à",
        "to harm"
      ],
      [
        "nuire à",
        "to harm"
      ],
      [
        "planter",
        "to plant"
      ]
    ]
  },
  {
    "text": "Avec le télétravail, de nombreux citadins ont quitté la métropole pour s'installer à Val-Clair, charmante commune au bord d'un lac. Les commerces revivent, l'école a rouvert une classe. Le maire s'en réjouit, mais il s'inquiète aussi : [[« Le prix des maisons a tellement grimpé que les jeunes nés ici ne trouvent plus à se loger. »]]",
    "textEn": "With remote work, many city people have left the metropolis to settle in Val-Clair, a charming town by a lake. Shops are coming back to life and the school has reopened a class. The mayor is delighted, but he is also worried: [[\"House prices have risen so much that young people born here can no longer find housing.\"]]",
    "question": "Quelle conséquence négative le maire souligne-t-il ?",
    "questionEn": "What negative consequence does the mayor point out?",
    "options": [
      "La disparition des petits commerces",
      "Le manque de places à l'école",
      "La difficulté des jeunes du village à se loger",
      "La pollution du lac par les nouveaux habitants"
    ],
    "optionsEn": [
      "The disappearance of small shops",
      "The lack of places at school",
      "The difficulty local young people have finding housing",
      "Pollution of the lake by new residents"
    ],
    "answer": 2,
    "why": "\"Ne trouvent plus à se loger\" = they can't find housing. The reason is the high price of houses.",
    "whyNot": "A: shops are coming back to life. B: a class reopened. D: the lake is only part of the description.",
    "vocab": [
      [
        "le télétravail",
        "remote work"
      ],
      [
        "un citadin",
        "a city dweller"
      ],
      [
        "s'installer",
        "to settle"
      ],
      [
        "une commune",
        "a town"
      ],
      [
        "le maire",
        "the mayor"
      ],
      [
        "se réjouir",
        "to be delighted"
      ],
      [
        "s'inquiéter",
        "to worry"
      ],
      [
        "grimper",
        "to climb, to rise"
      ],
      [
        "se loger",
        "to find housing"
      ]
    ]
  },
  {
    "text": "Acheter des vêtements d'occasion serait bon pour la planète. Encore faut-il regarder les comportements de près. [[Rassurés par les petits prix et la bonne conscience, beaucoup d'utilisateurs des sites de revente remplissent leurs armoires plus vite qu'avant.]] Certains revendent même des habits jamais portés pour en commander d'autres. Le vêtement le plus écologique reste celui que l'on possède déjà.",
    "textEn": "Buying second-hand clothes is said to be good for the planet. But we need to look closely at how people behave. [[Reassured by low prices and a clear conscience, many users of resale sites fill their wardrobes faster than before.]] Some even resell clothes they have never worn in order to order others. The greenest garment is still the one you already own.",
    "question": "Que constate l'auteur à propos de la vente de vêtements d'occasion ?",
    "questionEn": "What does the author observe about second-hand clothing sales?",
    "options": [
      "Elle propose des articles de mauvaise qualité",
      "Elle peut encourager la surconsommation",
      "Elle devient plus chère que le neuf",
      "Elle intéresse de moins en moins de monde"
    ],
    "optionsEn": [
      "It offers poor-quality items",
      "It can encourage overconsumption",
      "It is becoming more expensive than new",
      "It interests fewer and fewer people"
    ],
    "answer": 1,
    "why": "People \"remplissent leurs armoires plus vite qu'avant\": they buy more, not less. That is \"surconsommation\".",
    "whyNot": "A: quality is not discussed. C: prices are low. D: the sites have many users.",
    "vocab": [
      [
        "d'occasion",
        "second-hand"
      ],
      [
        "le comportement",
        "behaviour"
      ],
      [
        "rassuré",
        "reassured"
      ],
      [
        "la bonne conscience",
        "a clear conscience"
      ],
      [
        "la revente",
        "resale"
      ],
      [
        "remplir",
        "to fill"
      ],
      [
        "une armoire",
        "a wardrobe"
      ],
      [
        "posséder",
        "to own"
      ],
      [
        "la surconsommation",
        "overconsumption"
      ]
    ]
  },
  {
    "text": "Et si votre médecin vous envoyait au musée ? Dans plusieurs villes, des soignants peuvent offrir à leurs patients une visite gratuite. Il ne s'agit évidemment pas de remplacer les traitements. [[L'idée est que la beauté d'une œuvre, le silence des salles et la sortie elle-même procurent un apaisement]] dont les personnes isolées ou inquiètes ont particulièrement besoin.",
    "textEn": "What if your doctor sent you to the museum? In several cities, caregivers can offer their patients a free visit. Of course, the aim is not to replace treatment. [[The idea is that the beauty of a work, the silence of the rooms and the outing itself bring a sense of calm]] that isolated or worried people especially need.",
    "question": "Quel est le but de ces visites au musée ?",
    "questionEn": "What is the purpose of these museum visits?",
    "options": [
      "Remplacer certains médicaments",
      "Former les soignants à l'art",
      "Augmenter le nombre de visiteurs",
      "Améliorer le bien-être des patients"
    ],
    "optionsEn": [
      "Replace certain medicines",
      "Train caregivers in art",
      "Increase the number of visitors",
      "Improve patients' well-being"
    ],
    "answer": 3,
    "why": "\"Procurent un apaisement\" = they bring calm. This is about feeling better: \"bien-être\".",
    "whyNot": "A: the text says \"pas de remplacer les traitements\". B: patients go, not caregivers. C: visitor numbers are not the goal.",
    "vocab": [
      [
        "un soignant",
        "a caregiver"
      ],
      [
        "offrir",
        "to offer"
      ],
      [
        "gratuit",
        "free"
      ],
      [
        "il s'agit de",
        "it is about"
      ],
      [
        "remplacer",
        "to replace"
      ],
      [
        "un traitement",
        "a treatment"
      ],
      [
        "une œuvre",
        "a work of art"
      ],
      [
        "un apaisement",
        "a feeling of calm"
      ],
      [
        "le bien-être",
        "well-being"
      ]
    ]
  },
  {
    "text": "Partir trois semaines construire une école à l'autre bout du monde : l'offre séduit de plus en plus de jeunes. Les agences vendent ces séjours au prix fort. Sur place, pourtant, [[les volontaires, sans formation, réalisent des travaux que des ouvriers du pays feraient mieux et pour lesquels ils seraient payés.]] La générosité est sincère ; son utilité, beaucoup moins certaine.",
    "textEn": "Going away for three weeks to build a school on the other side of the world: the offer appeals to more and more young people. Agencies sell these trips at a high price. Once there, however, [[the volunteers, who have no training, do work that local workers would do better and would be paid for.]] The generosity is sincere; its usefulness is much less certain.",
    "question": "Que reproche l'auteur à ces séjours ?",
    "questionEn": "What does the author criticise about these trips?",
    "options": [
      "Ils apportent peu aux populations locales",
      "Ils mettent les jeunes en danger",
      "Ils sont trop courts pour visiter le pays",
      "Ils attirent des jeunes peu sincères"
    ],
    "optionsEn": [
      "They bring little to local people",
      "They put young people in danger",
      "They are too short to visit the country",
      "They attract insincere young people"
    ],
    "answer": 0,
    "why": "Local workers would do the work better and earn money. So the trips bring little to local people. The last words confirm it: the usefulness is \"beaucoup moins certaine\".",
    "whyNot": "B and C: danger and tourism are not mentioned. D: the text says the generosity is sincere.",
    "vocab": [
      [
        "séduire",
        "to appeal to"
      ],
      [
        "un séjour",
        "a stay, a trip"
      ],
      [
        "au prix fort",
        "at a high price"
      ],
      [
        "sur place",
        "on site, there"
      ],
      [
        "une formation",
        "training"
      ],
      [
        "un ouvrier",
        "a worker"
      ],
      [
        "la générosité",
        "generosity"
      ],
      [
        "l'utilité",
        "usefulness"
      ],
      [
        "reprocher",
        "to criticise, to blame"
      ]
    ]
  },
  {
    "text": "Faut-il interdire l'ordinateur dans les salles de cours ? Une équipe de chercheurs a comparé deux groupes d'étudiants. Ceux qui tapaient au clavier ont noté presque chaque mot du professeur. [[Les autres, plus lents à la main, étaient obligés de choisir et de reformuler ; une semaine plus tard, ils avaient mieux compris le cours.]] Écrire moins, c'est donc parfois penser davantage.",
    "textEn": "Should computers be banned from classrooms? A team of researchers compared two groups of students. Those who typed wrote down almost every word the teacher said. [[The others, slower by hand, had to choose and rephrase; a week later, they had understood the lesson better.]] So writing less is sometimes thinking more.",
    "question": "Pourquoi les notes prises à la main sont-elles plus efficaces ?",
    "questionEn": "Why are handwritten notes more effective?",
    "options": [
      "Elles sont plus complètes",
      "Elles sont plus faciles à relire",
      "Elles obligent à traiter l'information",
      "Elles demandent moins de concentration"
    ],
    "optionsEn": [
      "They are more complete",
      "They are easier to reread",
      "They force you to process the information",
      "They need less concentration"
    ],
    "answer": 2,
    "why": "\"Obligés de choisir et de reformuler\": they must think about what they hear. That is \"traiter l'information\".",
    "whyNot": "A: typed notes are the complete ones. B: rereading is not mentioned. D: it is the opposite, they think more.",
    "vocab": [
      [
        "interdire",
        "to ban"
      ],
      [
        "un chercheur",
        "a researcher"
      ],
      [
        "taper au clavier",
        "to type"
      ],
      [
        "noter",
        "to write down"
      ],
      [
        "lent",
        "slow"
      ],
      [
        "être obligé de",
        "to have to"
      ],
      [
        "reformuler",
        "to rephrase"
      ],
      [
        "davantage",
        "more"
      ],
      [
        "efficace",
        "effective"
      ]
    ]
  },
  {
    "text": "Qui va encore à la bibliothèque pour emprunter un livre ? Moins de monde, disent les chiffres. Les salles ne sont pourtant pas vides. [[On y vient remplir un formulaire, suivre un atelier de conversation, chercher un emploi ou simplement se réchauffer.]] Les bibliothécaires, formés pour classer des ouvrages, se retrouvent souvent à accompagner des personnes.",
    "textEn": "Who still goes to the library to borrow a book? Fewer people, the figures say. Yet the rooms are not empty. [[People come to fill in a form, attend a conversation workshop, look for a job or simply warm up.]] Librarians, trained to organise books, often find themselves supporting people.",
    "question": "Comment la bibliothèque évolue-t-elle ?",
    "questionEn": "How is the library changing?",
    "options": [
      "Elle perd la plupart de ses visiteurs",
      "Elle joue un rôle de plus en plus social",
      "Elle recrute des spécialistes de l'emploi",
      "Elle remplace les livres par des ordinateurs"
    ],
    "optionsEn": [
      "It is losing most of its visitors",
      "It plays an increasingly social role",
      "It hires employment specialists",
      "It replaces books with computers"
    ],
    "answer": 1,
    "why": "Forms, conversation, job search, warmth: people come for help. This is a social role.",
    "whyNot": "A: \"les salles ne sont pas vides\". C: the same librarians help people. D: computers are not mentioned.",
    "vocab": [
      [
        "emprunter",
        "to borrow"
      ],
      [
        "un chiffre",
        "a figure, a number"
      ],
      [
        "pourtant",
        "yet, however"
      ],
      [
        "remplir un formulaire",
        "to fill in a form"
      ],
      [
        "un emploi",
        "a job"
      ],
      [
        "se réchauffer",
        "to warm up"
      ],
      [
        "un ouvrage",
        "a book"
      ],
      [
        "accompagner",
        "to support"
      ],
      [
        "un rôle social",
        "a social role"
      ]
    ]
  },
  {
    "text": "À l'heure où tout se regarde, le succès du podcast surprend. Pas d'image, peu d'effets, des épisodes parfois longs. Les producteurs avancent une explication : [[« Une voix dans les écouteurs, c'est quelqu'un qui vous parle à vous seul. »]] L'auditeur a l'impression de connaître l'animateur, qu'il retrouve chaque semaine dans sa cuisine ou dans le métro, comme un ami.",
    "textEn": "At a time when everything is watched, the success of podcasts is surprising. No picture, few effects, episodes that are sometimes long. Producers offer an explanation: [[\"A voice in your earphones is someone talking to you alone.\"]] The listener feels they know the host, whom they meet again every week in their kitchen or on the metro, like a friend.",
    "question": "Selon les producteurs, qu'est-ce qui explique le succès des podcasts ?",
    "questionEn": "According to producers, what explains the success of podcasts?",
    "options": [
      "La courte durée des épisodes",
      "La qualité des effets sonores",
      "La célébrité des animateurs",
      "Le sentiment de proximité créé"
    ],
    "optionsEn": [
      "The short length of episodes",
      "The quality of the sound effects",
      "The fame of the hosts",
      "The feeling of closeness created"
    ],
    "answer": 3,
    "why": "\"Quelqu'un qui vous parle à vous seul\" and \"comme un ami\" both describe closeness (\"proximité\").",
    "whyNot": "A: episodes are sometimes long. B: there are few effects. C: the host feels like a friend, but is not said to be famous.",
    "vocab": [
      [
        "le succès",
        "success"
      ],
      [
        "surprendre",
        "to surprise"
      ],
      [
        "un épisode",
        "an episode"
      ],
      [
        "avancer une explication",
        "to offer an explanation"
      ],
      [
        "des écouteurs",
        "earphones"
      ],
      [
        "un auditeur",
        "a listener"
      ],
      [
        "un animateur",
        "a host"
      ],
      [
        "la proximité",
        "closeness"
      ]
    ]
  },
  {
    "text": "En supprimant les murs des bureaux, les entreprises espéraient que leurs équipes échangeraient davantage. Des chercheurs ont équipé des salariés de capteurs, avant et après le déménagement. Surprise : [[les conversations en face à face ont fortement diminué, tandis que le nombre de messages électroniques augmentait.]] Exposés en permanence au regard des autres, les employés mettent un casque et s'isolent.",
    "textEn": "By removing office walls, companies hoped their teams would talk more. Researchers gave employees sensors, before and after the move. Surprise: [[face-to-face conversations dropped sharply, while the number of electronic messages went up.]] Constantly exposed to other people's eyes, employees put on headphones and isolate themselves.",
    "question": "Que montre cette étude sur les bureaux sans murs ?",
    "questionEn": "What does this study show about offices without walls?",
    "options": [
      "Ils produisent l'effet inverse de celui attendu",
      "Ils facilitent le travail en équipe",
      "Ils réduisent l'usage des messages électroniques",
      "Ils permettent de mieux surveiller les salariés"
    ],
    "optionsEn": [
      "They produce the opposite of the expected effect",
      "They make teamwork easier",
      "They reduce the use of electronic messages",
      "They allow better monitoring of employees"
    ],
    "answer": 0,
    "why": "Companies hoped for more talking. The result was less talking. So it is the opposite effect (\"l'effet inverse\").",
    "whyNot": "B: that was the hope, not the result. C: messages went up. D: the sensors were for the study, not for control.",
    "vocab": [
      [
        "supprimer",
        "to remove"
      ],
      [
        "un mur",
        "a wall"
      ],
      [
        "échanger",
        "to talk, to exchange"
      ],
      [
        "un capteur",
        "a sensor"
      ],
      [
        "en face à face",
        "face to face"
      ],
      [
        "diminuer",
        "to decrease"
      ],
      [
        "tandis que",
        "while"
      ],
      [
        "en permanence",
        "constantly"
      ],
      [
        "s'isoler",
        "to isolate oneself"
      ],
      [
        "l'effet inverse",
        "the opposite effect"
      ]
    ]
  },
  {
    "text": "Les arbres rafraîchissent les rues, filtrent l'air et rendent la marche agréable. Mais tous les citadins n'en profitent pas également. [[Dans les quartiers aisés, le feuillage couvre parfois la moitié du sol ; dans les secteurs populaires, il faut souvent se contenter du béton.]] Planter ne suffit donc pas : il faut se demander où l'on plante.",
    "textEn": "Trees cool the streets, filter the air and make walking pleasant. But not all city dwellers benefit equally. [[In wealthy neighbourhoods, leaves sometimes cover half the ground; in working-class areas, people often have to make do with concrete.]] So planting is not enough: we must ask where we plant.",
    "question": "Quel problème l'auteur met-il en évidence ?",
    "questionEn": "What problem does the author highlight?",
    "options": [
      "Le coût élevé de l'entretien des arbres",
      "Le manque d'intérêt des citadins pour la nature",
      "La répartition inégale des espaces verts",
      "La mauvaise santé des arbres en ville"
    ],
    "optionsEn": [
      "The high cost of maintaining trees",
      "City dwellers' lack of interest in nature",
      "The unequal distribution of green spaces",
      "The poor health of city trees"
    ],
    "answer": 2,
    "why": "Rich areas have many trees, poor areas have concrete. That is an unequal distribution (\"répartition inégale\").",
    "whyNot": "A, B and D: cost, interest and tree health are not discussed.",
    "vocab": [
      [
        "rafraîchir",
        "to cool"
      ],
      [
        "également",
        "equally"
      ],
      [
        "profiter de",
        "to benefit from"
      ],
      [
        "un quartier aisé",
        "a wealthy area"
      ],
      [
        "le feuillage",
        "the leaves"
      ],
      [
        "le sol",
        "the ground"
      ],
      [
        "populaire",
        "working-class"
      ],
      [
        "se contenter de",
        "to make do with"
      ],
      [
        "le béton",
        "concrete"
      ],
      [
        "inégal",
        "unequal"
      ]
    ]
  },
  {
    "text": "Il poussa la porte. Rien n'avait bougé : la pendule, la nappe à carreaux, l'odeur de cire. Il avait rêvé de ce retour pendant vingt ans. Il s'assit à sa place d'autrefois, et la chaise lui parut trop basse. [[Il regardait les objets un à un, poliment, comme on visite la maison d'un inconnu.]] Au bout d'une heure, il reprit son manteau.",
    "textEn": "He pushed the door open. Nothing had moved: the clock, the checked tablecloth, the smell of wax. He had dreamed of this return for twenty years. He sat down in his old place, and the chair seemed too low. [[He looked at the objects one by one, politely, the way you visit a stranger's house.]] After an hour, he picked up his coat again.",
    "question": "Que ressent le personnage dans cette maison ?",
    "questionEn": "What does the character feel in this house?",
    "options": [
      "La joie de retrouver son enfance",
      "L'impression de ne plus y être chez lui",
      "La colère devant les changements",
      "La peur d'être découvert"
    ],
    "optionsEn": [
      "The joy of finding his childhood again",
      "The impression that it is no longer his home",
      "Anger at the changes",
      "Fear of being discovered"
    ],
    "answer": 1,
    "why": "He looks at his own house like \"la maison d'un inconnu\" (a stranger's house). So he no longer feels at home.",
    "whyNot": "A: he dreamed of joy, but he leaves after an hour. C: \"rien n'avait bougé\", nothing changed. D: there is no fear in the text.",
    "vocab": [
      [
        "pousser la porte",
        "to push the door open"
      ],
      [
        "une pendule",
        "a clock"
      ],
      [
        "une nappe",
        "a tablecloth"
      ],
      [
        "la cire",
        "wax"
      ],
      [
        "un rêve",
        "a dream"
      ],
      [
        "autrefois",
        "in the past"
      ],
      [
        "paraître",
        "to seem"
      ],
      [
        "poliment",
        "politely"
      ],
      [
        "un inconnu",
        "a stranger"
      ],
      [
        "ressentir",
        "to feel"
      ]
    ]
  },
  {
    "text": "Les plateformes musicales promettent la découverte permanente. Leur mécanique raconte une autre histoire. [[Parce qu'il s'appuie sur nos écoutes passées, l'algorithme nous sert indéfiniment des variantes de ce que nous aimons déjà.]] Le catalogue est immense, mais le couloir où l'on nous promène est étroit. On y perd ce que le disquaire ou l'ami offrait parfois : la rencontre avec une œuvre que rien ne nous destinait à aimer.",
    "textEn": "Music platforms promise permanent discovery. The way they work tells another story. [[Because it relies on what we have listened to, the algorithm endlessly serves us variations of what we already like.]] The catalogue is huge, but the corridor we are walked through is narrow. We lose what the record seller or a friend sometimes offered: meeting a work that nothing destined us to love.",
    "question": "Quelle critique l'auteur adresse-t-il aux plateformes musicales ?",
    "questionEn": "What criticism does the author make of music platforms?",
    "options": [
      "Elles rémunèrent mal les artistes",
      "Elles proposent un catalogue trop limité",
      "Elles recueillent des données à notre insu",
      "Elles enferment l'auditeur dans ses goûts"
    ],
    "optionsEn": [
      "They pay artists badly",
      "They offer too limited a catalogue",
      "They collect data without our knowledge",
      "They lock listeners into their own tastes"
    ],
    "answer": 3,
    "why": "The algorithm gives \"des variantes de ce que nous aimons déjà\". The image of the narrow corridor says the same: we stay inside our own tastes.",
    "whyNot": "A: pay is not mentioned. B: trap, the catalogue is \"immense\". C: it uses past listening, but the author does not complain about secrecy.",
    "vocab": [
      [
        "une plateforme",
        "a platform"
      ],
      [
        "promettre",
        "to promise"
      ],
      [
        "s'appuyer sur",
        "to rely on"
      ],
      [
        "une écoute",
        "a listen"
      ],
      [
        "indéfiniment",
        "endlessly"
      ],
      [
        "immense",
        "huge"
      ],
      [
        "un couloir",
        "a corridor"
      ],
      [
        "étroit",
        "narrow"
      ],
      [
        "le goût",
        "taste"
      ],
      [
        "enfermer",
        "to lock in"
      ]
    ]
  },
  {
    "text": "D'un côté, des hôpitaux qui peinent à recruter ; de l'autre, des infirmières formées à l'étranger qui travaillent comme caissières. Ce paradoxe n'a rien d'une fatalité. [[Entre l'évaluation des diplômes, les stages introuvables et les examens coûteux, le parcours imposé décourage des professionnelles dont chacun s'accorde à dire qu'elles sont indispensables.]] On sélectionne les candidats à l'immigration pour leurs compétences, puis on leur interdit, de fait, de s'en servir.",
    "textEn": "On one side, hospitals that struggle to recruit; on the other, foreign-trained nurses working as cashiers. This paradox is not inevitable. [[Between the evaluation of diplomas, internships that cannot be found and costly exams, the required path discourages professionals who everyone agrees are essential.]] Immigration candidates are selected for their skills, and then, in practice, they are forbidden to use them.",
    "question": "Que dénonce l'auteur ?",
    "questionEn": "What does the author denounce?",
    "options": [
      "Les obstacles administratifs à l'exercice du métier",
      "Le faible niveau des formations étrangères",
      "Le refus des infirmières de travailler à l'hôpital",
      "Le trop grand nombre de candidats à l'immigration"
    ],
    "optionsEn": [
      "The administrative obstacles to practising the profession",
      "The low level of foreign training",
      "Nurses' refusal to work in hospitals",
      "Too many immigration candidates"
    ],
    "answer": 0,
    "why": "Diploma evaluation, internships and costly exams are all obstacles. They stop nurses from doing their job (\"l'exercice du métier\").",
    "whyNot": "B: their skills are recognised as essential. C: they are blocked, they do not refuse. D: the number of candidates is not criticised.",
    "vocab": [
      [
        "peiner à",
        "to struggle to"
      ],
      [
        "recruter",
        "to recruit"
      ],
      [
        "une infirmière",
        "a nurse"
      ],
      [
        "une caissière",
        "a cashier"
      ],
      [
        "une fatalité",
        "something inevitable"
      ],
      [
        "introuvable",
        "impossible to find"
      ],
      [
        "coûteux",
        "costly"
      ],
      [
        "décourager",
        "to discourage"
      ],
      [
        "indispensable",
        "essential"
      ],
      [
        "dénoncer",
        "to denounce"
      ]
    ]
  },
  {
    "text": "On attendait beaucoup de cette nouvelle version de la pièce, et les comédiens ne déçoivent pas : Anne Lemay, en reine déchue, est bouleversante de retenue. [[Pourquoi faut-il alors que le metteur en scène les noie sous les projections vidéo, la fumée et une musique assourdissante ?]] À vouloir rendre le texte moderne, il empêche de l'entendre. On sort avec l'envie de relire la pièce, dans le silence.",
    "textEn": "Much was expected of this new version of the play, and the actors do not disappoint: Anne Lemay, as a fallen queen, is deeply moving in her restraint. [[So why must the director drown them in video projections, smoke and deafening music?]] By trying to make the text modern, he stops us from hearing it. You leave wanting to reread the play, in silence.",
    "question": "Quel reproche le critique fait-il au spectacle ?",
    "questionEn": "What does the critic hold against the show?",
    "options": [
      "Le jeu des acteurs est trop froid",
      "Le texte a mal vieilli",
      "La mise en scène est envahissante",
      "Le décor est trop pauvre"
    ],
    "optionsEn": [
      "The acting is too cold",
      "The text has aged badly",
      "The staging is overwhelming",
      "The set is too poor"
    ],
    "answer": 2,
    "why": "\"Noie\" (drowns) them under video, smoke and loud music: there is too much on stage. So the staging is \"envahissante\".",
    "whyNot": "A: \"retenue\" is praise here, and the actress is \"bouleversante\". B: the critic wants to reread the text. D: there is too much, not too little.",
    "vocab": [
      [
        "une pièce",
        "a play"
      ],
      [
        "un comédien",
        "an actor"
      ],
      [
        "décevoir",
        "to disappoint"
      ],
      [
        "bouleversant",
        "deeply moving"
      ],
      [
        "la retenue",
        "restraint"
      ],
      [
        "le metteur en scène",
        "the stage director"
      ],
      [
        "noyer",
        "to drown"
      ],
      [
        "la fumée",
        "smoke"
      ],
      [
        "assourdissant",
        "deafening"
      ],
      [
        "envahissant",
        "overwhelming"
      ]
    ]
  },
  {
    "text": "Voyager lentement, à pied ou en péniche, fut d'abord un refus : celui des circuits minutés et des foules. Or le refus se vend bien. [[Des agences proposent désormais des « parenthèses de lenteur » clés en main, avec étapes sélectionnées, photographe et horaires précis.]] Le voyageur pressé de ralentir y trouve son compte. Mais que reste-t-il de la lenteur quand elle figure au programme ?",
    "textEn": "Travelling slowly, on foot or by barge, was at first a refusal: of timed tours and crowds. But refusal sells well. [[Agencies now offer ready-made \"slowness breaks\", with selected stops, a photographer and a precise schedule.]] The traveller in a hurry to slow down is satisfied. But what is left of slowness when it is on the schedule?",
    "question": "Que pense l'auteur de l'évolution du voyage lent ?",
    "questionEn": "What does the author think of how slow travel has evolved?",
    "options": [
      "Il est devenu accessible à tous",
      "Il a perdu son sens en devenant un produit",
      "Il demande trop de temps aux voyageurs",
      "Il respecte mieux les régions traversées"
    ],
    "optionsEn": [
      "It has become accessible to everyone",
      "It lost its meaning by becoming a product",
      "It takes too much of travellers' time",
      "It is more respectful of the regions crossed"
    ],
    "answer": 1,
    "why": "Slow travel was against schedules. Now agencies sell it with \"horaires précis\". The last question shows the irony: nothing real is left of it.",
    "whyNot": "A, C and D: access, time needed and respect for regions are not the author's points.",
    "vocab": [
      [
        "une péniche",
        "a barge"
      ],
      [
        "un refus",
        "a refusal"
      ],
      [
        "minuté",
        "timed"
      ],
      [
        "la foule",
        "the crowd"
      ],
      [
        "désormais",
        "from now on"
      ],
      [
        "une parenthèse",
        "a break"
      ],
      [
        "clés en main",
        "ready-made"
      ],
      [
        "pressé",
        "in a hurry"
      ],
      [
        "ralentir",
        "to slow down"
      ],
      [
        "perdre son sens",
        "to lose its meaning"
      ]
    ]
  },
  {
    "text": "Des applications permettent aujourd'hui d'apprendre des langues que presque plus personne ne parle. L'initiative est précieuse : elle conserve des mots, des voix, des récits. Prenons garde cependant à l'illusion. [[Une langue ne survit pas parce qu'on la stocke, mais parce que des parents grondent, consolent et plaisantent avec elle.]] Tant qu'elle n'aura pas retrouvé la table familiale, nous aurons sauvé une archive, non une langue.",
    "textEn": "Apps now make it possible to learn languages that almost nobody speaks any more. The initiative is precious: it preserves words, voices, stories. But let us beware of illusion. [[A language does not survive because it is stored, but because parents scold, comfort and joke in it.]] Until it is back at the family table, we will have saved an archive, not a language.",
    "question": "Selon l'auteur, de quoi dépend la survie d'une langue ?",
    "questionEn": "According to the author, what does a language's survival depend on?",
    "options": [
      "De son usage quotidien au sein des familles",
      "De la qualité des outils numériques",
      "De son enseignement obligatoire à l'école",
      "De la conservation des textes anciens"
    ],
    "optionsEn": [
      "On its daily use within families",
      "On the quality of digital tools",
      "On compulsory teaching at school",
      "On preserving old texts"
    ],
    "answer": 0,
    "why": "Parents who scold, comfort and joke, and \"la table familiale\": these are daily family life.",
    "whyNot": "B and D: storing a language only makes \"une archive\". C: school is not mentioned.",
    "vocab": [
      [
        "précieux",
        "precious"
      ],
      [
        "conserver",
        "to preserve"
      ],
      [
        "un récit",
        "a story"
      ],
      [
        "prendre garde à",
        "to beware of"
      ],
      [
        "survivre",
        "to survive"
      ],
      [
        "stocker",
        "to store"
      ],
      [
        "gronder",
        "to scold"
      ],
      [
        "consoler",
        "to comfort"
      ],
      [
        "plaisanter",
        "to joke"
      ],
      [
        "quotidien",
        "daily"
      ]
    ]
  },
  {
    "text": "Invité sur un plateau, le chercheur dispose de quarante secondes. On attend de lui un oui ou un non ; il répond « cela dépend ». Le présentateur s'impatiente, le public y voit une esquive. [[Cette prudence est pourtant ce que la science a de plus honnête : dire ce que l'on sait, et jusqu'où on le sait.]] À force d'exiger des certitudes, on finit par donner la parole à ceux qui en vendent.",
    "textEn": "Invited onto a TV set, the researcher has forty seconds. A yes or a no is expected of him; he answers \"it depends\". The presenter grows impatient, the public sees it as dodging. [[Yet this caution is the most honest thing about science: saying what we know, and how far we know it.]] By demanding certainties, we end up giving the floor to those who sell them.",
    "question": "Comment l'auteur juge-t-il la prudence des chercheurs ?",
    "questionEn": "How does the author judge researchers' caution?",
    "options": [
      "Comme une façon d'éviter les questions",
      "Comme un manque de préparation",
      "Comme une stratégie pour séduire le public",
      "Comme une preuve de rigueur intellectuelle"
    ],
    "optionsEn": [
      "As a way of avoiding questions",
      "As a lack of preparation",
      "As a strategy to win over the public",
      "As proof of intellectual rigour"
    ],
    "answer": 3,
    "why": "\"Pourtant\" introduces the author's own view: this caution is \"ce que la science a de plus honnête\". Honest and exact = rigour.",
    "whyNot": "A: trap, this is what the public thinks (\"le public y voit une esquive\"), not the author. B and C: not in the text.",
    "vocab": [
      [
        "un plateau",
        "a TV set"
      ],
      [
        "disposer de",
        "to have available"
      ],
      [
        "s'impatienter",
        "to grow impatient"
      ],
      [
        "une esquive",
        "a dodge"
      ],
      [
        "la prudence",
        "caution"
      ],
      [
        "honnête",
        "honest"
      ],
      [
        "à force de",
        "by doing something again and again"
      ],
      [
        "exiger",
        "to demand"
      ],
      [
        "une certitude",
        "a certainty"
      ],
      [
        "la rigueur",
        "rigour"
      ]
    ]
  },
  {
    "text": "La nostalgie passe pour un amour du passé. J'y vois plutôt une querelle avec le présent. Celui qui soupire après les étés d'autrefois oublie les moustiques, l'ennui, les disputes ; il ne se souvient pas, il compose. [[De ces jours réels, il ne garde que de quoi faire honte à celui qu'il est en train de vivre.]] Aussi ne faut-il pas demander au nostalgique ce qu'il a perdu, mais ce qui lui manque aujourd'hui.",
    "textEn": "Nostalgia is taken for a love of the past. I see it rather as a quarrel with the present. The person who sighs for the summers of old forgets the mosquitoes, the boredom, the arguments; he does not remember, he composes. [[Of those real days, he keeps only what he needs to put to shame the one he is living now.]] So we should not ask the nostalgic person what he has lost, but what he is missing today.",
    "question": "Comment l'auteur définit-il la nostalgie ?",
    "questionEn": "How does the author define nostalgia?",
    "options": [
      "Comme un souvenir fidèle des jours heureux",
      "Comme une incapacité à oublier les conflits",
      "Comme l'expression d'une insatisfaction actuelle",
      "Comme un attachement sincère à l'enfance"
    ],
    "optionsEn": [
      "As a faithful memory of happy days",
      "As an inability to forget conflicts",
      "As the expression of a present dissatisfaction",
      "As a sincere attachment to childhood"
    ],
    "answer": 2,
    "why": "The past is used to \"faire honte\" to the present day. Also \"une querelle avec le présent\" and \"ce qui lui manque aujourd'hui\": the real problem is now.",
    "whyNot": "A: the memory is not faithful, \"il compose\" (he invents). B: he does forget the arguments. D: this is the common idea that the author rejects.",
    "vocab": [
      [
        "une querelle",
        "a quarrel"
      ],
      [
        "soupirer",
        "to sigh"
      ],
      [
        "un moustique",
        "a mosquito"
      ],
      [
        "l'ennui",
        "boredom"
      ],
      [
        "une dispute",
        "an argument"
      ],
      [
        "faire honte à",
        "to put to shame"
      ],
      [
        "être en train de",
        "to be in the middle of"
      ],
      [
        "manquer à quelqu'un",
        "to be missed by someone"
      ],
      [
        "une insatisfaction",
        "a dissatisfaction"
      ]
    ]
  },
  {
    "text": "Nous réclamons la transparence comme un remède : que tout soit montré, et la confiance renaîtra. Curieux raisonnement. On ne demande pas de preuves à qui l'on croit ; la confiance commence précisément là où la vérification s'arrête. [[À force de tout exposer, on n'apaise pas le soupçon, on lui fournit de la matière]] : chaque document publié en fait désirer un autre, que l'on imagine caché.",
    "textEn": "We demand transparency as a cure: let everything be shown, and trust will be reborn. Curious reasoning. We do not ask for proof from someone we believe; trust begins precisely where checking stops. [[By exposing everything, we do not calm suspicion, we give it material]]: each published document makes us want another, which we imagine is hidden.",
    "question": "Quelle thèse l'auteur défend-il ?",
    "questionEn": "What argument does the author defend?",
    "options": [
      "La transparence est la condition de la confiance",
      "La transparence entretient la méfiance",
      "La transparence est impossible à atteindre",
      "La transparence protège les citoyens"
    ],
    "optionsEn": [
      "Transparency is the condition for trust",
      "Transparency feeds distrust",
      "Transparency is impossible to achieve",
      "Transparency protects citizens"
    ],
    "answer": 1,
    "why": "Showing everything gives \"de la matière\" (material) to suspicion. So it keeps distrust alive (\"entretient la méfiance\").",
    "whyNot": "A: trap, this is the common idea that the author calls \"curieux raisonnement\". C and D: he does not discuss these.",
    "vocab": [
      [
        "réclamer",
        "to demand"
      ],
      [
        "un remède",
        "a cure"
      ],
      [
        "la confiance",
        "trust"
      ],
      [
        "renaître",
        "to be reborn"
      ],
      [
        "un raisonnement",
        "reasoning"
      ],
      [
        "une preuve",
        "a proof"
      ],
      [
        "apaiser",
        "to calm"
      ],
      [
        "le soupçon",
        "suspicion"
      ],
      [
        "entretenir",
        "to keep alive"
      ],
      [
        "la méfiance",
        "distrust"
      ]
    ]
  },
  {
    "text": "On accuse la politesse d'être un mensonge, et l'on a raison : je ne suis pas toujours ravi de vous voir. Mais qui s'y trompe ? [[Ces formules ne prétendent pas décrire mes sentiments ; elles vous assurent que je ne vous les infligerai pas.]] La franchise, dont on fait tant de cas, n'est souvent que le nom flatteur d'une paresse : celle de ne pas se contenir. Entre inconnus, un peu de théâtre est encore la forme la plus sûre du respect.",
    "textEn": "Politeness is accused of being a lie, and rightly so: I am not always delighted to see you. But who is fooled? [[These phrases do not claim to describe my feelings; they assure you that I will not inflict them on you.]] Frankness, which people value so highly, is often only the flattering name for a laziness: that of not holding oneself back. Between strangers, a little theatre is still the surest form of respect.",
    "question": "Quelle fonction l'auteur attribue-t-il à la politesse ?",
    "questionEn": "What function does the author give to politeness?",
    "options": [
      "Ménager autrui en taisant ses humeurs",
      "Dissimuler des intentions malhonnêtes",
      "Exprimer une affection véritable",
      "Marquer la distance entre les classes sociales"
    ],
    "optionsEn": [
      "To spare others by keeping one's moods quiet",
      "To hide dishonest intentions",
      "To express real affection",
      "To mark the distance between social classes"
    ],
    "answer": 0,
    "why": "\"Je ne vous les infligerai pas\" = I will not make you suffer my feelings. So politeness protects the other person (\"ménager autrui\").",
    "whyNot": "B: he agrees it is a kind of lie, but nobody is fooled and the aim is respect. C: the phrases do not describe his feelings. D: social class is not mentioned.",
    "vocab": [
      [
        "la politesse",
        "politeness"
      ],
      [
        "un mensonge",
        "a lie"
      ],
      [
        "ravi",
        "delighted"
      ],
      [
        "se tromper",
        "to be mistaken"
      ],
      [
        "prétendre",
        "to claim"
      ],
      [
        "infliger",
        "to inflict"
      ],
      [
        "la franchise",
        "frankness"
      ],
      [
        "flatteur",
        "flattering"
      ],
      [
        "la paresse",
        "laziness"
      ],
      [
        "ménager autrui",
        "to spare others"
      ]
    ]
  },
  {
    "text": "On félicite le traducteur de son invisibilité, comme on louerait une vitre d'être propre. L'image est trompeuse. Une vitre ne choisit rien ; lui tranche à chaque ligne. Un jeu de mots résiste ? Il en invente un autre, ailleurs, pour que l'on rie au même endroit du livre. [[Celui qui s'interdirait ces libertés par scrupule rendrait chaque mot et perdrait l'œuvre.]] Sa fidélité se mesure moins à ce qu'il conserve qu'à ce qu'il ose.",
    "textEn": "Translators are congratulated on being invisible, as one might praise a window for being clean. The image is misleading. A window chooses nothing; the translator decides at every line. A pun resists? He invents another, elsewhere, so that readers laugh at the same point in the book. [[Anyone who refused these liberties out of scruple would give back every word and lose the work.]] His faithfulness is measured less by what he keeps than by what he dares.",
    "question": "Que soutient l'auteur à propos de la traduction ?",
    "questionEn": "What does the author argue about translation?",
    "options": [
      "Le traducteur doit s'effacer derrière l'auteur",
      "La traduction mot à mot est la plus honnête",
      "L'humour est impossible à traduire",
      "Être fidèle suppose de s'écarter du texte"
    ],
    "optionsEn": [
      "The translator must disappear behind the author",
      "Word-for-word translation is the most honest",
      "Humour is impossible to translate",
      "Being faithful means moving away from the text"
    ],
    "answer": 3,
    "why": "Without \"ces libertés\" you keep every word but lose the work. So you must move away from the words (\"s'écarter du texte\") to be faithful.",
    "whyNot": "A: the author says the invisible window image is \"trompeuse\". B: word for word \"perdrait l'œuvre\". C: the translator finds another joke.",
    "vocab": [
      [
        "féliciter",
        "to congratulate"
      ],
      [
        "louer",
        "to praise"
      ],
      [
        "une vitre",
        "a window pane"
      ],
      [
        "trompeur",
        "misleading"
      ],
      [
        "trancher",
        "to decide"
      ],
      [
        "un jeu de mots",
        "a pun"
      ],
      [
        "par scrupule",
        "out of scruple"
      ],
      [
        "rendre",
        "to give back, to render"
      ],
      [
        "la fidélité",
        "faithfulness"
      ],
      [
        "oser",
        "to dare"
      ],
      [
        "s'écarter de",
        "to move away from"
      ]
    ]
  }
];

export default questions;
