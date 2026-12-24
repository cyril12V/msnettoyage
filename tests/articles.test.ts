import { describe, expect, it } from "vitest";
import { articles, articleSlugs, getArticle } from "@/data/articles";
import { getLanding, landings } from "@/data/landings";
import { footerNav } from "@/data/navigation";
import { getVille } from "@/data/villes";

/**
 * Garde-fous des articles de conseil.
 *
 * Un article se dégrade sans rien casser : un lien posé sur un texte réécrit
 * disparaît, un tableau perd une cellule, un délai ou un prix se glisse dans
 * une relecture. Ces tests rendent ces défauts visibles avant la mise en ligne.
 */

/** Tout le texte visible d'un article, pour les contrôles de rédaction. */
function texteVisible(slug: string): string {
  const article = getArticle(slug);
  if (!article) return "";

  return [
    article.h1,
    article.metaTitle,
    article.metaDescription,
    article.lede,
    ...article.sections.flatMap((section) => [
      section.titre,
      ...section.paragraphes,
      ...(section.liste ?? []),
      ...(section.suite ?? []),
      section.tableau?.legende ?? "",
      ...(section.tableau?.colonnes ?? []),
      ...(section.tableau?.lignes.flat() ?? []),
    ]),
    ...(article.faq ?? []).flatMap((item) => [item.question, item.reponse]),
    ...(article.liensInternes ?? []).map((lien) => lien.ancre),
    ...(article.sources ?? []).map((source) => source.titre),
    article.appel?.titre ?? "",
    article.appel?.texte ?? "",
  ].join(" ");
}

describe("articles de conseil", () => {
  it("n'a aucun slug en double, en minuscules séparées par des tirets", () => {
    expect(new Set(articleSlugs).size).toBe(articleSlugs.length);
    for (const slug of articleSlugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("garde un titre de balise sous 65 caractères et une méta entre 110 et 165", () => {
    for (const article of articles) {
      expect(article.metaTitle.length, article.slug).toBeLessThanOrEqual(65);
      expect(article.metaTitle.endsWith("| MS Nettoyages"), article.slug).toBe(true);
      expect(article.metaDescription.length, article.slug).toBeGreaterThanOrEqual(110);
      expect(article.metaDescription.length, article.slug).toBeLessThanOrEqual(165);
    }
  });

  it("date chaque article au format AAAA-MM-JJ", () => {
    for (const article of articles) {
      expect(article.datePublication).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (article.dateModification) {
        expect(article.dateModification >= article.datePublication).toBe(true);
      }
    }
  });

  it("n'écrit aucun tiret long dans le texte visible", () => {
    for (const slug of articleSlugs) expect(texteVisible(slug)).not.toMatch(/[—–]/);
  });

  it("n'annonce ni prix, ni délai, ni avis", () => {
    // Interdits du site : le seul montant admis est un seuil légal cité avec
    // son article (5 000 euros hors taxes, article R8222-1).
    for (const slug of articleSlugs) {
      const texte = texteVisible(slug).replaceAll("5 000 euros hors taxes", "");
      expect(texte, slug).not.toMatch(/€|\beuros?\b/i);
      expect(texte, slug).not.toMatch(
        /sous \d+ ?h\b|en \d+ ?h\b|\d+ ?h chrono|avis clients?|étoiles/i,
      );
    }
  });

  it("donne à chaque ligne de tableau autant de cellules que de colonnes", () => {
    for (const article of articles) {
      for (const section of article.sections) {
        if (!section.tableau) continue;
        for (const ligne of section.tableau.lignes) {
          expect(ligne, `${article.slug} : ${ligne[0]}`).toHaveLength(
            section.tableau.colonnes.length,
          );
        }
        const premieres = section.tableau.lignes.map((ligne) => ligne[0]);
        expect(new Set(premieres).size, article.slug).toBe(premieres.length);
      }
    }
  });

  it("pose chaque lien de section sur un texte présent, vers une page existante", () => {
    for (const article of articles) {
      for (const section of article.sections) {
        if (!section.lien) continue;
        const { texte, slug } = section.lien;
        const paragraphes = [...section.paragraphes, ...(section.suite ?? [])];

        expect(
          paragraphes.some((paragraphe) => paragraphe.includes(texte)),
          `« ${texte} » absent de « ${section.titre} »`,
        ).toBe(true);

        const cible = slug.startsWith("blog/")
          ? getArticle(slug.slice("blog/".length))
          : (getLanding(slug) ?? getVille(slug));
        expect(cible, `${article.slug} → ${slug}`).toBeDefined();
      }
    }
  });

  it("ne déclare en liens liés que des pages existantes", () => {
    for (const article of articles) {
      for (const lien of article.liensInternes ?? []) {
        expect(getLanding(lien.slug) ?? getVille(lien.slug), lien.slug).toBeDefined();
        expect(lien.ancre.toLowerCase()).not.toMatch(/en savoir plus|cliquez ici/);
      }
    }
  });

  it("cite ses sources officielles en https, avec leur date", () => {
    for (const article of articles) {
      for (const source of article.sources ?? []) {
        expect(source.url).toMatch(/^https:\/\//);
        expect(source.titre, source.url).toMatch(/\b(19|20)\d{2}\b/);
      }
    }
  });
});

describe("maillage des articles", () => {
  it("fait pointer une page de prestation vers chaque article, sur un texte présent", () => {
    // Sans ce lien, un article n'a pour lien entrant que la page /blog.
    for (const article of articles) {
      const sources = landings.filter((landing) => landing.lienArticle?.slug === article.slug);
      expect(sources.length, `aucune prestation ne lie ${article.slug}`).toBeGreaterThan(0);

      for (const landing of sources) {
        const { texte } = landing.lienArticle!;
        const index = landing.corps.findIndex((paragraphe) => paragraphe.includes(texte));
        expect(index, `« ${texte} » absent du corps de ${landing.slug}`).toBeGreaterThanOrEqual(0);

        // Un paragraphe ne porte qu'un lien : celui du lien contextuel garde la priorité.
        const contexte = landing.lienContextuel;
        if (contexte) {
          const indexContexte = landing.corps.findIndex((p) => p.includes(contexte.texte));
          expect(index, `${landing.slug} : deux liens dans le même paragraphe`).not.toBe(
            indexContexte,
          );
        }
      }
    }
  });

  it("ne déclare de lien d'article que vers un article publié", () => {
    for (const landing of landings) {
      if (!landing.lienArticle) continue;
      expect(getArticle(landing.lienArticle.slug), landing.slug).toBeDefined();
    }
  });

  it("met la rubrique conseils dans le pied de page dès qu'un article existe", () => {
    const present = footerNav.some((lien) => lien.href === "/blog");
    expect(present).toBe(articles.length > 0);
  });
});
