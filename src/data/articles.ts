/**
 * Articles de conseil.
 *
 * Ouverts le 30/11/2026 sur demande de Cyril. Le site n'avait aucune rubrique
 * d'articles, le seul des sept sites suivis dans ce cas : il ne captait donc
 * rien des recherches que font les clients avant d'appeler, celles qui
 * commencent par « comment », « faut-il » ou « à quelle fréquence ».
 *
 * Le tableau est volontairement vide au départ. Un blog qui affiche une page de
 * liste sans article se voit, et ne sert à rien : tant qu'il n'y a pas d'article,
 * `/blog` renvoie un 404 et n'entre pas au sitemap. Tout s'allume au premier.
 *
 * Les articles sont écrits par la chaîne de préparation en cinq étapes
 * (`/var/www/process/06-seo/agent-clients/prompts/blog.md`) : mots-clés croisés
 * avec la Search Console, intention réelle vérifiée sur la page de résultats,
 * concurrents de la première page, questions à traiter, plan. Jamais l'inverse.
 *
 * Interdits de ce site, à respecter au mot : aucun prix, aucun avis ni
 * témoignage inventé, aucun chantier présenté comme réel sans accord du client,
 * aucune certification non confirmée, aucun tiret long dans le texte visible.
 */

export type SectionArticle = {
  /** Titre de niveau 2. Il reprend une question que se pose le lecteur. */
  titre: string;
  paragraphes: readonly string[];
  /** Liste à puces, affichée après les paragraphes. */
  liste?: readonly string[];
  /**
   * Tableau à recopier, affiché après la liste. Sur mobile, chaque ligne
   * devient une carte dont les cellules portent le nom de leur colonne : un
   * tableau de trois colonnes ne se lit pas sur 360 px.
   */
  tableau?: {
    /** Résumé du tableau, lu par les lecteurs d'écran (`caption`). */
    legende: string;
    colonnes: readonly string[];
    /** Chaque ligne a exactement autant de cellules que de colonnes. */
    lignes: readonly (readonly string[])[];
  };
  /** Paragraphes affichés après la liste ou le tableau. */
  suite?: readonly string[];
  /**
   * Lien interne posé sur la première occurrence de `texte` dans les
   * paragraphes de la section, même mécanisme que `lienContextuel` des pages
   * de prestation : l'ancre nomme la page d'arrivée. `slug` est le chemin sans
   * barre initiale (`nettoyage-bureau`, `blog/autre-article`).
   */
  lien?: { texte: string; slug: string };
};

export type Article = {
  /** Slug, donc URL sous `/blog/`. Il porte le mot-clé, jamais la date. */
  slug: string;
  /** Requête visée, telle qu'elle est tapée dans Google. */
  requete: string;
  /** Libellé court, pour les listes et le fil d'Ariane. */
  libelleCourt: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Réponse autonome, citable hors contexte par un moteur génératif. */
  lede: string;
  /** Date de première publication, au format AAAA-MM-JJ. */
  datePublication: string;
  /** Renseignée seulement si le contenu a vraiment changé, sinon Google s'en méfie. */
  dateModification?: string;
  sections: readonly SectionArticle[];
  /** Questions et réponses, reprises en données structurées. */
  faq?: readonly { question: string; reponse: string }[];
  /** Slugs de pages du site à lier depuis l'article, avec l'ancre à utiliser. */
  liensInternes?: readonly { slug: string; ancre: string }[];
  /**
   * Textes officiels cités, avec leur version. Une règle citée sans sa source
   * et sans sa date se périme sans que personne ne s'en aperçoive.
   */
  sources?: readonly { titre: string; url: string }[];
  /** Texte du bloc de devis en bas d'article, adapté au lecteur. */
  appel?: { titre: string; texte: string; prestation?: string };
};

export const articles: readonly Article[] = [
  {
    // Préparation en cinq étapes : sites/ms-nettoyages.com/livrables/blog/
    // 2026-12-24-cahier-des-charges-nettoyage-bureaux/ (dossier de l'agence,
    // hors dépôt). Textes du Code du travail lus le 24/12/2026.
    slug: "cahier-des-charges-nettoyage-bureaux",
    requete: "cahier des charges nettoyage bureaux",
    libelleCourt: "Cahier des charges nettoyage bureaux",
    h1: "Que mettre dans un cahier des charges de nettoyage de bureaux pour comparer les devis ?",
    metaTitle: "Cahier des charges nettoyage bureaux : la trame | MS Nettoyages",
    metaDescription:
      "Trame de cahier des charges de nettoyage de bureaux pour comparer les devis : zones, tâches, fréquences, accès, et ce que le Code du travail impose déjà.",
    lede: "Un cahier des charges de nettoyage de bureaux décrit vos locaux, les tâches attendues zone par zone, leur fréquence, le créneau d'intervention et les conditions d'accès. Envoyé identique à chaque entreprise consultée, il permet de comparer les devis ligne par ligne, au lieu de comparer des hypothèses. Voici la trame à recopier, et ce que le Code du travail impose déjà.",
    datePublication: "2026-12-24",
    sections: [
      {
        titre: "À quoi sert un cahier des charges de nettoyage ?",
        paragraphes: [
          "Sans document écrit, chaque entreprise de nettoyage que vous consultez visite vos bureaux, imagine sa propre liste de tâches et chiffre ce qu'elle a compris. Vous recevez alors des devis qui ne décrivent pas la même prestation : l'un compte les vitres, l'autre non, un troisième passe moins souvent dans les sanitaires. Le moins cher n'est pas forcément le plus avantageux : c'est parfois celui qui en prévoit le moins.",
          "Le cahier des charges inverse la logique. C'est vous qui fixez le périmètre, les tâches, la fréquence de chaque zone et les conditions d'intervention, et vous envoyez le même document à chaque entreprise. Les réponses deviennent comparables. Le document sert ensuite de référence pendant toute la prestation : quand un point fait débat, on relit ce qui a été écrit.",
          "Ce n'est pas le contrat. Le cahier des charges dit ce que vous attendez ; le contrat fixe la durée, le préavis, la révision du prix et les conditions de résiliation. Annexez le cahier des charges au contrat ou au devis signé, pour que les deux documents renvoient l'un à l'autre.",
          "Une norme française existe sur le sujet : la NF X50-791, « aide à l'élaboration d'un cahier des charges techniques pour une prestation de propreté », publiée en septembre 2006 et indiquée en vigueur par la boutique de l'AFNOR (consultée le 24 décembre 2026), où elle est payante. Sa table des matières, consultable gratuitement, couvre les rubriques de la trame ci-dessous : description des locaux, prestations et leurs limites, qualité attendue et contrôle, organisation du travail sur le site.",
        ],
      },
      {
        titre: "Quelles informations sur vos locaux relever d'abord ?",
        paragraphes: [
          "Une entreprise de nettoyage chiffre un temps de travail, et ce temps dépend moins de la surface totale que de la manière dont elle est découpée et occupée. Les informations suivantes sont celles qui font varier un devis. Les écrire évite que chaque entreprise les estime à sa façon.",
        ],
        liste: [
          "La surface, pièce par pièce si possible. Un open space se traite plus vite que la même surface découpée en bureaux individuels et en salles de réunion.",
          "Le nombre de postes de travail, et le nombre de personnes réellement présentes chaque jour. Des bureaux à moitié occupés ne se salissent pas comme des bureaux pleins.",
          "Le nombre de sanitaires (cabinets, urinoirs, lavabos), et la présence d'un coin repas ou d'une cuisine avec ses équipements : réfrigérateur, micro-ondes, lave-vaisselle.",
          "Les revêtements de sol, pièce par pièce : moquette, parquet, carrelage, sol souple. Ils ne se traitent ni avec le même matériel ni avec les mêmes produits.",
          "L'accueil de visiteurs ou de clients, et dans quelles pièces.",
          "Les jours et les heures d'occupation, y compris les jours de fermeture et les périodes creuses.",
        ],
        suite: [
          "Joignez un plan, même sommaire, avec le nom de chaque pièce. C'est le moyen le plus simple pour que tout le monde parle des mêmes zones, et pour vérifier qu'aucune n'a été oubliée.",
          "Si une partie de vos locaux reçoit du public, comme une boutique, une agence ou un showroom, elle relève d'une autre logique que les bureaux : elle se traite avant l'ouverture des portes, et la vitrine y compte autant que les sols. C'est l'objet d'un nettoyage de commerce, à décrire dans une partie distincte du document.",
        ],
        lien: { texte: "nettoyage de commerce", slug: "nettoyage-commerce" },
      },
      {
        titre: "Quelles tâches écrire, zone par zone ?",
        paragraphes: [
          "Le cœur du document est un tableau : une ligne par zone, les tâches attendues, et la fréquence que vous retenez. Voici la trame à recopier. La dernière colonne ne donne pas de fréquence toute faite : elle dit ce qui doit la décider, parce qu'une fréquence reprise d'un modèle correspond rarement aux locaux de celui qui la reprend.",
        ],
        tableau: {
          legende:
            "Trame d'un cahier des charges de nettoyage de bureaux : tâches à écrire et critères de fréquence pour chaque zone",
          colonnes: ["Zone", "Tâches à écrire", "Ce qui décide la fréquence"],
          lignes: [
            [
              "Sanitaires",
              "Nettoyage et désinfection des cuvettes, urinoirs et lavabos ; miroirs, sols, poignées et interrupteurs ; vidage des poubelles ; réapprovisionnement en papier, savon et essuie-mains si vous le confiez à l'entreprise.",
              "La loi fixe un minimum : nettoyage et désinfection des cabinets d'aisance et des urinoirs au moins une fois par jour (article R4228-13 du Code du travail).",
            ],
            [
              "Coin repas ou cuisine",
              "Plans de travail, tables, évier, façades des appareils, intérieur du micro-ondes, sol ; réfrigérateur à nettoyer, en précisant qui le vide.",
              "La loi fixe un principe : après chaque repas, l'employeur veille au nettoyage du local ou de l'emplacement de restauration et de ses équipements (article R4228-24). Écrivez qui s'en charge entre deux passages.",
            ],
            [
              "Postes de travail",
              "Dépoussiérage des bureaux dégagés, désinfection des points de contact (téléphones, accoudoirs), vidage des corbeilles.",
              "L'occupation réelle des postes. Écrivez aussi une règle : l'entreprise touche-t-elle aux bureaux encombrés, ou les laisse-t-elle ?",
            ],
            [
              "Salles de réunion",
              "Tables essuyées, sièges remis en place, sol, écran et tableau dépoussiérés, corbeilles.",
              "Le taux de réservation : une salle occupée chaque jour ne se traite pas comme une salle utilisée une fois par semaine.",
            ],
            [
              "Accueil et circulations",
              "Sols, portes et parois vitrées à hauteur de main, poignées, mobilier d'accueil.",
              "Le passage des visiteurs et des équipes. Par temps de pluie, l'entrée se salit la première.",
            ],
            [
              "Sols",
              "Aspiration des moquettes, lavage des sols durs, avec une méthode adaptée à chaque revêtement.",
              "Le revêtement et la circulation. Les traitements de fond (shampooing de moquette, décapage) se décrivent sur une ligne à part, avec leur périodicité.",
            ],
            [
              "Vitrerie",
              "Faces intérieures des vitres et des cloisons vitrées accessibles sans matériel d'accès.",
              "La surface vitrée et son exposition. Les vitres en hauteur et les faces extérieures s'écrivent sur une ligne séparée : elles demandent un matériel et une organisation à part.",
            ],
            [
              "Déchets et tri",
              "Vidage des corbeilles et des bacs de tri, dépôt au local de l'immeuble, respect des consignes de tri.",
              "Le volume produit, et les jours de collecte de l'immeuble.",
            ],
          ],
        },
        suite: [
          "Ajoutez à la fin du tableau les interventions ponctuelles : après un déménagement interne, un événement ou des travaux. Les écrire à part évite qu'elles soient diluées dans le prix de chaque passage, ou oubliées par une entreprise et comptées par une autre.",
        ],
      },
      {
        titre: "Comment décider de la fréquence de chaque zone ?",
        paragraphes: [
          "Deux règles du Code du travail fixent un rythme. Pour les sanitaires, l'article R4228-13 prévoit que « l'employeur fait procéder au nettoyage et à la désinfection des cabinets d'aisance et des urinoirs au moins une fois par jour ». Pour le coin repas, l'article R4228-24 prévoit qu'« après chaque repas, l'employeur veille au nettoyage du local de restauration ou de l'emplacement permettant de se restaurer et des équipements qui y sont installés ». Les vestiaires, les lavabos et les douches sont, eux, « tenus en état constant de propreté » (articles R4228-3 et R4228-9). Ces textes sont en vigueur dans leur version du 1er mai 2008.",
          "Selon le jour et l'heure de ses passages, l'entreprise de nettoyage ne tient pas forcément seule ces obligations : si elle ne vient pas chaque jour d'ouverture, ou si plusieurs repas se succèdent dans la journée, le cahier des charges doit dire qui s'en occupe entre deux passages.",
          "Le texte général est moins précis. L'article R4224-18 (version en vigueur depuis le 1er janvier 2018) prévoit que « les locaux de travail et leurs annexes sont régulièrement entretenus et nettoyés » et qu'ils sont « exempts de tout encombrement ». C'est au cahier des charges de traduire ce « régulièrement » en jours.",
          "Pour les autres zones, il n'existe pas de bonne fréquence valable pour tous les bureaux. Elle se décide zone par zone, avec quatre questions : combien de personnes utilisent la zone chaque jour ? Reçoit-elle des visiteurs ? Un défaut s'y voit-il tout de suite ? Le gestionnaire de l'immeuble impose-t-il des créneaux ? Une zone fréquentée et visible, comme l'accueil ou le coin repas, appelle des passages rapprochés ; un bureau individuel peu occupé peut en recevoir moins.",
          "Écrivez la fréquence sous une forme que l'on peut vérifier, par exemple « chaque jour d'ouverture », « le mardi et le vendredi » ou « le premier lundi du mois ». Le mot « régulièrement » ne se contrôle pas, et deux entreprises ne le chiffreront pas de la même façon.",
        ],
      },
      {
        titre: "Quand intervenir, et comment entrer dans vos locaux ?",
        paragraphes: [
          "Le créneau se choisit en fonction de vos équipes : avant leur arrivée, après leur départ, ou en journée pour certaines tâches comme le réapprovisionnement des sanitaires. Écrivez-le en heures, avec les jours concernés, et dites s'il peut bouger.",
          "Les contraintes d'accès comptent autant que le créneau, en particulier dans les immeubles de bureaux de la région parisienne : badge nominatif, enregistrement des intervenants au poste de sécurité, plage horaire fixée par le gestionnaire de l'immeuble, monte-charge à réserver pour le matériel. Une entreprise qui ne les connaît pas peut les découvrir le premier soir, et perdre l'intervention sur un refus d'accès. Écrites dans le cahier des charges, elles sont prises en compte dans chaque devis.",
          "Ajoutez les consignes propres à vos locaux : alarme et procédure de mise en service, fenêtres et lumières à fermer en partant, pièces où l'entreprise n'entre pas, documents confidentiels auxquels elle ne touche pas.",
        ],
      },
      {
        titre: "Que mettez-vous à disposition, et qui fournit quoi ?",
        paragraphes: [
          "Cette rubrique est souvent absente des modèles. Elle change pourtant l'organisation de chaque passage. Dites si vous mettez à disposition :",
        ],
        liste: [
          "un local ou un placard fermé pour ranger le matériel et les produits entre deux passages ;",
          "un point d'eau accessible, et des prises électriques pour l'aspirateur ou la machine de lavage ;",
          "les clés, les badges et le code d'alarme, avec le nom de la personne qui les remet et les récupère ;",
          "un contact joignable en cas d'imprévu : porte bloquée, alarme déclenchée, dégât constaté.",
        ],
        suite: [
          "Écrivez ensuite qui fournit quoi. Précisez si les produits et le matériel sont apportés par l'entreprise ou par vous, et si vous imposez des produits particuliers, par exemple sans parfum. Pour les consommables (papier toilette, essuie-mains, savon, sacs poubelle), dites s'ils sont fournis par l'entreprise ou s'ils restent à votre charge parce que vous avez déjà un fournisseur. Les deux formules se chiffrent différemment : demandez-les sur des lignes séparées.",
        ],
      },
      {
        titre: "Comment contrôler la prestation sans être sur place ?",
        paragraphes: [
          "Le cahier des charges sert aussi après la signature. Prévoyez comment le travail sera vérifié : une fiche ou un cahier de passage rempli à chaque intervention, un interlocuteur désigné de chaque côté, un point à intervalle fixe, et la manière de signaler un manquement.",
          "Le contrôle se fait plus facilement sur un résultat que sur des heures. « Sanitaires propres et approvisionnés à l'arrivée des équipes » se constate ; « deux heures de présence » ne dit rien de ce qui a été fait. Demandez tout de même à chaque entreprise le temps qu'elle prévoit par passage : il sert à comparer les devis, et à savoir si le seuil du plan de prévention, présenté ci-dessous, est atteint.",
        ],
      },
      {
        titre: "Quels documents prévoir avec l'entreprise retenue ?",
        paragraphes: [
          "Une entreprise de nettoyage qui intervient dans vos locaux est, pour le Code du travail, une entreprise extérieure. Avant le début de la prestation, il est procédé à une inspection commune des lieux (article R4512-2), puis à une analyse commune des risques ; lorsque des risques existent, les deux entreprises arrêtent d'un commun accord un plan de prévention (article R4512-6). Ces deux articles, comme le suivant, sont en vigueur dans leur version du 1er mai 2008.",
          "Ce plan doit être écrit, et arrêté avant le début des travaux, dès que l'opération représente au moins 400 heures de travail prévisibles sur une période de douze mois au plus, que les travaux soient continus ou discontinus (article R4512-7). Un contrat d'entretien qui se répète toute l'année peut atteindre ce seuil : faites le calcul avec le temps par passage et le nombre de passages annoncés dans les devis.",
          "Pour un contrat d'au moins 5 000 euros hors taxes, vous devez vérifier, à la signature puis périodiquement, que l'entreprise remplit ses obligations d'immatriculation et de déclarations sociales (articles L8222-1 et R8222-1, versions en vigueur depuis le 18 juin 2011 et le 1er mai 2015). Vous êtes considéré comme l'ayant fait si elle vous remet, à la signature puis tous les six mois jusqu'à la fin du contrat, une attestation de l'Urssaf datant de moins de six mois, dont vous vérifiez l'authenticité auprès de l'Urssaf, et un justificatif d'immatriculation lorsque celle-ci est obligatoire, comme un extrait Kbis ou du Registre national des entreprises (article D8222-5, version en vigueur depuis le 1er janvier 2023).",
          "Écrivez ces pièces dans le cahier des charges : chaque entreprise consultée sait ainsi, dès le départ, ce qu'elle devra fournir.",
        ],
      },
      {
        titre: "Les erreurs qui rendent les devis impossibles à comparer",
        paragraphes: [
          "Avant de comparer deux montants, vérifiez que les deux devis décrivent la même prestation. Six oublis rendent cette comparaison impossible :",
        ],
        liste: [
          "un périmètre flou : « nettoyage des bureaux », sans liste des zones ;",
          "les vitres en hauteur ou extérieures mêlées à la ligne des vitres courantes ;",
          "des fréquences reprises d'un modèle, sans regard sur l'occupation réelle ;",
          "des contraintes d'accès découvertes après la signature ;",
          "des consommables ni inclus ni exclus, que chacun compte à sa façon ;",
          "une zone oubliée : local poubelles, archives, escalier privatif, vestiaire.",
        ],
        suite: [
          "Envoyez le même document, le même jour, à chaque entreprise, et demandez-leur de répondre en suivant ses lignes. Une réponse qui ne suit pas la trame se compare mal, et c'est là qu'une tâche manquante passe inaperçue.",
          "Pour faire chiffrer l'entretien de bureaux à Paris ou en Île-de-France, envoyez votre cahier des charges avec votre demande de devis : notre page nettoyage de bureaux détaille ce que comprend la prestation.",
        ],
        lien: { texte: "nettoyage de bureaux", slug: "nettoyage-bureau" },
      },
    ],
    faq: [
      {
        question: "Que doit contenir un cahier des charges de nettoyage ?",
        reponse:
          "La description des locaux (surfaces, découpage, occupation, revêtements), les tâches attendues zone par zone avec leur fréquence, le créneau d'intervention, les conditions d'accès, ce que vous mettez à disposition, qui fournit les produits et les consommables, la manière dont la prestation sera contrôlée, et les pièces demandées à l'entreprise retenue.",
      },
      {
        question: "Quelle différence entre un cahier des charges et un protocole de nettoyage ?",
        reponse:
          "Le cahier des charges est écrit par le client : il dit ce qu'il attend, où, et à quelle fréquence. Le protocole décrit la manière de faire : l'ordre des opérations, les produits, le matériel. Le premier sert à consulter puis à contrôler, le second à exécuter. Vous pouvez demander à l'entreprise retenue son protocole pour les zones sensibles, comme les sanitaires.",
      },
      {
        question: "Le nettoyage des locaux de travail est-il obligatoire ?",
        reponse:
          "Oui. L'article R4224-18 du Code du travail prévoit que les locaux de travail et leurs annexes sont régulièrement entretenus et nettoyés, l'article R4228-13 impose le nettoyage et la désinfection des cabinets d'aisance et des urinoirs au moins une fois par jour, et l'article R4228-24 le nettoyage du coin repas après chaque repas. Pour les autres zones, aucune fréquence n'est fixée : c'est au cahier des charges de la préciser.",
      },
      {
        question: "Faut-il un cahier des charges pour de petits bureaux ?",
        reponse:
          "Oui, même d'une page. Pour quelques pièces, le tableau des zones avec leurs tâches et leur fréquence, le créneau et les conditions d'accès suffisent pour recevoir des devis comparables.",
      },
      {
        question: "Faut-il écrire un nombre d'heures dans le cahier des charges ?",
        reponse:
          "Mieux vaut décrire le résultat attendu et les tâches, puis demander à chaque entreprise le temps qu'elle prévoit. Ce temps aide à comparer les devis, et à savoir si l'opération atteint les 400 heures sur douze mois qui rendent obligatoire un plan de prévention écrit (article R4512-7 du Code du travail).",
      },
    ],
    liensInternes: [
      { slug: "nettoyage-bureau", ancre: "Nettoyage de bureaux à Paris et en Île-de-France" },
      {
        slug: "nettoyage-commerce",
        ancre: "Nettoyage de commerce : boutiques, agences et locaux recevant du public",
      },
    ],
    sources: [
      {
        titre:
          "Code du travail, article R4224-18 (entretien et nettoyage des locaux), version du 1er janvier 2018",
        url: "https://code.travail.gouv.fr/code-du-travail/r4224-18",
      },
      {
        titre: "Code du travail, article R4228-13 (cabinets d'aisance), version du 1er mai 2008",
        url: "https://code.travail.gouv.fr/code-du-travail/r4228-13",
      },
      {
        titre:
          "Code du travail, article R4228-24 (nettoyage après chaque repas), version du 1er mai 2008",
        url: "https://code.travail.gouv.fr/code-du-travail/r4228-24",
      },
      {
        titre:
          "Code du travail, articles R4228-3 et R4228-9 (vestiaires, lavabos, douches), version du 1er mai 2008",
        url: "https://code.travail.gouv.fr/code-du-travail/r4228-3",
      },
      {
        titre:
          "Code du travail, article R4512-2 (inspection commune préalable), version du 1er mai 2008",
        url: "https://code.travail.gouv.fr/code-du-travail/r4512-2",
      },
      {
        titre: "Code du travail, article R4512-6 (plan de prévention), version du 1er mai 2008",
        url: "https://code.travail.gouv.fr/code-du-travail/r4512-6",
      },
      {
        titre:
          "Code du travail, article R4512-7 (plan de prévention écrit, 400 heures), version du 1er mai 2008",
        url: "https://code.travail.gouv.fr/code-du-travail/r4512-7",
      },
      {
        titre:
          "Code du travail, article L8222-1 (obligation de vigilance), version du 18 juin 2011",
        url: "https://code.travail.gouv.fr/code-du-travail/l8222-1",
      },
      {
        titre:
          "Code du travail, article R8222-1 (seuil de 5 000 euros hors taxes), version du 1er mai 2015",
        url: "https://code.travail.gouv.fr/code-du-travail/r8222-1",
      },
      {
        titre:
          "Code du travail, article D8222-5 (pièces à se faire remettre), version du 1er janvier 2023",
        url: "https://code.travail.gouv.fr/code-du-travail/d8222-5",
      },
      {
        titre:
          "AFNOR, norme NF X50-791, aide à l'élaboration d'un cahier des charges de propreté (septembre 2006)",
        url: "https://www.boutique.afnor.org/fr-fr/norme/nf-x50791/activites-de-services-de-nettoyage-industriel-aide-a-lelaboration-dun-cahier-/fa148312/27854",
      },
    ],
    appel: {
      titre: "Faire chiffrer l'entretien de vos bureaux",
      texte:
        "Décrivez vos locaux en quelques lignes dans le formulaire. Si votre cahier des charges est déjà écrit, envoyez-le à notre adresse e-mail. Nous revenons vers vous avec un devis gratuit et sans engagement.",
      prestation: "bureaux-et-commerces",
    },
  },
];

export const articleSlugs: readonly string[] = articles.map((article) => article.slug);

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
