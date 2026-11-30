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
};

export const articles: readonly Article[] = [];

export const articleSlugs: readonly string[] = articles.map((article) => article.slug);

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
