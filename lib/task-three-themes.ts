/**
 * Task 3 themes, in the order learners see them. The API does not send a theme
 * with each topic, so topics are matched by title. Titles are listed in display
 * order; topics that are not listed yet are matched by their wording.
 */
export type TaskThreeThemeSlug =
  | "education"
  | "environnement"
  | "sante"
  | "travail"
  | "famille"
  | "internet"
  | "immigration"
  | "autres";

type TaskThreeTheme = {
  slug: TaskThreeThemeSlug;
  name: string;
  titles: string[];
  wording?: RegExp;
};

export const taskThreeThemes: TaskThreeTheme[] = [
  {
    slug: "education",
    name: "Éducation",
    titles: [
      "Est-il bon de faire plusieurs métiers dans sa carrière ?",
      "Est-ce que les sorties pédagogiques sont bénéfiques pour les enfants ?",
      "Certains parents retirent leur enfant de l'école et font la classe à la maison. Qu'en pensez-vous ?",
      "La langue étrangère est-elle nécessaire pour vivre dans différents pays ?",
      "La priorité de l'école, c'est d'enseigner le programme scolaire. Qu'en pensez-vous ?",
      "Faire des études aide à réussir sa vie professionnelle. Qu'en pensez-vous ?",
      "Est-il facile de vivre loin de sa famille ? Qu'en pensez-vous ?",
      "Les personnes sportives gagnent beaucoup d'argent. Qu'en pensez-vous ?",
      "Apprendre une langue étrangère est difficile. Êtes-vous d'accord ?",
      "Les enfants doivent avoir leur propre téléphone portable. Qu'en pensez-vous ?",
      "Quelles étaient vos matières préférées à l'école ?",
      "Les matières artistiques sont importantes à l'école. Qu'en pensez-vous ?",
    ],
    wording: /[eé]cole|scolaire|[eé]tudes|universit|mati[eè]re|enseign|p[eé]dagog/,
  },
  {
    slug: "environnement",
    name: "Environnement",
    titles: [
      "Tout le monde peut réduire ses déchets. Qu'en pensez-vous ?",
      "Quel est votre avis sur les mesures prises dans votre pays pour réduire la pollution ?",
      "Est-ce que le développement durable est possible ?",
      "Que pensez-vous du développement de l'agriculture biologique ?",
      "La voiture est indispensable dans notre vie. Êtes-vous d'accord avec cette affirmation ?",
      "Faut-il interdire l'utilisation des voitures dans les centres-villes ?",
      "Pour protéger la planète, les transports publics devraient être gratuits. Qu'en pensez-vous ?",
      "Les parcs zoologiques ont-ils une utilité ? Pourquoi ?",
      "Le tourisme détruit certaines régions. Qu'en pensez-vous ?",
      "Quelles sont les actions citoyennes que vous jugez admirables ? Pourquoi ?",
      "Quel problème mondial est le plus important aujourd'hui ? Pourquoi ?",
      "Pour protéger la planète, faut-il acheter des aliments produits localement et selon les saisons ?",
      "Les ONG jouent-elles un rôle important dans notre société ?",
      "Les voyages dans l'espace coûtent trop cher et sont inutiles. Qu'en pensez-vous ?",
    ],
    wording: /environnement|plan[eè]te|climat|pollution|d[eé]chet|durable/,
  },
  {
    slug: "sante",
    name: "Santé",
    titles: [
      "Pour être en bonne santé, faut-il arrêter de manger de la viande ?",
      "Vivre sans médicaments est impossible. Qu'en pensez-vous ?",
      "Consommer des produits bio est réservé aux personnes les plus riches. Qu'en pensez-vous ?",
      "Est-ce que vous pensez que l'État devrait interdire la vente de tabac et d'alcool ?",
      "Qui doit aider les personnes en difficulté ? L'État ou les citoyens ?",
      "Pour une personne âgée, il est plus facile de vivre en ville qu'à la campagne. Qu'en pensez-vous ?",
      "Faut-il gagner beaucoup d'argent pour pouvoir vivre ?",
      "Pensez-vous que faire travailler les gens jusqu'à 70 ans est une mesure acceptable ?",
      "Travailler et étudier en même temps est difficile. Êtes-vous d'accord ?",
      "Est-il important de favoriser le bien-être au travail ?",
      "Le stress peut-il encourager une personne à donner le meilleur d'elle-même ?",
      "De nombreuses personnes se tournent vers la chirurgie esthétique pour sembler plus jeunes. Qu'en pensez-vous ?",
      "De nos jours, tout le monde veut paraître beau. Que pensez-vous de la beauté ?",
    ],
    wording: /sant[eé]|m[eé]dicament|m[eé]decin|stress|maladie/,
  },
  {
    slug: "travail",
    name: "Travail",
    titles: [
      "Dans une entreprise, tout le monde devrait avoir le même salaire. Qu'en pensez-vous ?",
      "Les employeurs doivent-ils autoriser la sieste au travail ?",
      "Tout le monde est capable d'occuper les métiers difficiles. Qu'en pensez-vous ?",
      "Est-ce que vous préférez travailler sous la responsabilité d'un homme ou d'une femme ?",
      "Pensez-vous que l'État peut tout contrôler ?",
      "L'université devrait-elle être accessible à tous ? Qu'en pensez-vous ?",
      "Pensez-vous que le téléphone portable devrait être interdit au travail ?",
      "Pensez-vous que le travail à distance aide vraiment à mieux équilibrer la vie professionnelle et la vie privée ?",
      "Selon vous, que doit faire un jeune pour trouver un emploi ?",
      "À votre avis, les métiers les plus difficiles devraient-ils être mieux payés ?",
      "Quel travail souhaitez-vous essayer un jour ? Justifiez.",
      "Est-il nécessaire que les entreprises offrent des formations régulières à leur personnel ?",
      "Pour quelles raisons le métier de professeur peut-il paraître difficile ?",
    ],
    wording: /travail|emploi|employ[eé]|m[eé]tier|salaire|entreprise/,
  },
  {
    slug: "famille",
    name: "Famille",
    titles: [
      "Quand on habite à l'étranger avec ses enfants, faut-il leur parler dans la langue maternelle ?",
      "Les personnes âgées donnent toujours de bons conseils. Qu'en pensez-vous ?",
      "Est-ce que tous les membres de la famille doivent faire des tâches domestiques ?",
      "Certaines personnes pensent qu'il faut éviter de travailler avec un membre de sa famille. Qu'en pensez-vous ?",
      "Il n'est pas nécessaire d'avoir des ami(e)s pour être heureux(se). Qu'en pensez-vous ?",
      "Que pensez-vous des personnes qui choisissent de voyager seules ?",
      "Pensez-vous que les jeunes devraient s'intéresser davantage à la politique ?",
      "Les personnes gentilles ne sont pas fortes. Qu'en pensez-vous ?",
    ],
    wording: /famille|parent|mariage|couple|\bami/,
  },
  {
    slug: "internet",
    name: "Internet et technologie",
    titles: [
      "Internet rend les jeunes solitaires. Qu'en pensez-vous ?",
      "Les réseaux sociaux permettent de rencontrer de nouveaux amis plus facilement. Qu'en pensez-vous ?",
      "Que pensez-vous des journaux télévisés ?",
      "L'usage des lettres et courriers écrits à la main semble être devenu obsolète. Quelle est votre opinion ?",
      "Comment les jeux vidéo influencent-ils les enfants ?",
      "Le développement des achats sur Internet pourrait-il entraîner la disparition des magasins physiques ?",
      "Les caméras dans les lieux publics permettent-elles réellement d'améliorer la sécurité ?",
      "Est-il important d'apprendre à utiliser les nouvelles technologies dès l'enfance ?",
      "Pensez-vous qu'on devrait interdire les jeux d'argent et de hasard ?",
      "Passer du temps devant la télévision est-il du temps perdu ?",
      "Préférez-vous regarder des films ou aller au théâtre ? Pourquoi ?",
    ],
    wording: /internet|technolog|num[eé]rique|r[eé]seaux sociaux|en ligne/,
  },
  {
    slug: "immigration",
    name: "Immigration",
    titles: [
      "Quelle est l'importance de la langue maternelle ?",
      "Quel est le rôle des immigrants dans un pays ?",
      "Quelles sont les trois questions importantes à se poser avant de commencer des démarches d'immigration au Québec ?",
      "Quelles sont les motivations des personnes qui émigrent dans d'autres pays ?",
      "Les livres aident-ils à comprendre une culture ? Qu'en pensez-vous ?",
      "Le code vestimentaire est-il important pour comprendre une culture ? Qu'en pensez-vous ?",
      "À votre avis, vivre de longues années à l'étranger fait-il oublier sa culture d'origine ?",
      "Partir vivre à l'étranger avec ses proches est-ce moins difficile que de s'y rendre seul(e) ?",
      "À votre avis, à quel âge est-il préférable d'émigrer ?",
      "À notre époque, le livre n'a plus d'utilité. Partagez-vous cette opinion ?",
      "Est-il important que tout le monde puisse profiter de la culture sans frais (musées, livres, spectacles) ?",
    ],
    wording: /immigr|[eé]migr|[eé]tranger|langue maternelle/,
  },
  { slug: "autres", name: "Autres sujets", titles: [] },
];

function normalizeTitle(title: string) {
  return title
    .toLocaleLowerCase("fr")
    .replace(/[’‘`´]/g, "'")
    .replace(/[^\p{L}\p{N}']+/gu, " ")
    .trim();
}

const positions = new Map(
  taskThreeThemes.flatMap((theme) =>
    theme.titles.map(
      (title, index) => [normalizeTitle(title), { theme, index }] as const,
    ),
  ),
);

export function taskThreeTheme(topic: {
  title: string;
  category?: string | null;
}) {
  const chosen = topic.category && normalizeTitle(topic.category);
  const title = normalizeTitle(topic.title);
  return (
    (chosen &&
      taskThreeThemes.find((theme) => normalizeTitle(theme.name) === chosen)) ||
    positions.get(title)?.theme ||
    taskThreeThemes.find((theme) => theme.wording?.test(title)) ||
    taskThreeThemes[taskThreeThemes.length - 1]
  );
}

/** Topics in theme order, then in the order set for each theme. */
export function sortByTaskThreeTheme<
  Topic extends { title: string; category?: string | null },
>(topics: Topic[]) {
  const rank = new Map(
    topics.map((topic) => [
      topic,
      [
        taskThreeThemes.indexOf(taskThreeTheme(topic)),
        positions.get(normalizeTitle(topic.title))?.index ?? Infinity,
      ],
    ]),
  );
  return [...topics].sort((left, right) => {
    const [leftTheme, leftIndex] = rank.get(left)!;
    const [rightTheme, rightIndex] = rank.get(right)!;
    if (leftTheme !== rightTheme) return leftTheme - rightTheme;
    return leftIndex === rightIndex ? 0 : leftIndex - rightIndex;
  });
}
