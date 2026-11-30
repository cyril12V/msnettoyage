import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaDevis } from "@/components/sections/CtaDevis";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { articles } from "@/data/articles";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

const FIL = [
  { label: "Accueil", href: "/" },
  { label: "Conseils", href: "/blog" },
];

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Conseils entretien et nettoyage | MS Nettoyages",
    description:
      "Nos conseils sur l'entretien des bureaux, des commerces et des locaux professionnels, "
      + "par une entreprise de nettoyage installée à Meaux.",
    path: "/blog",
  }),
  title: { absolute: "Conseils entretien et nettoyage | MS Nettoyages" },
};

/**
 * Liste des articles de conseil.
 *
 * Tant qu'aucun article n'est écrit, la page renvoie un 404 et reste hors du
 * sitemap. C'est voulu : une rubrique annoncée et vide se voit, et elle dit au
 * visiteur comme à Google que le site est à l'abandon. Tout s'allume au premier
 * article, sans rien avoir à modifier ici.
 */
export default function Page() {
  if (articles.length === 0) notFound();

  const liste = [...articles].sort((a, b) =>
    b.datePublication.localeCompare(a.datePublication),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Conseils entretien et nettoyage",
    url: absoluteUrl("/blog"),
    inLanguage: site.locale,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: liste.length,
      itemListElement: liste.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/blog/${article.slug}`),
        name: article.h1,
      })),
    },
  };

  return (
    <>
      <JsonLd data={[schema, breadcrumbJsonLd(FIL)]} />

      <PageHeader
        title="Conseils entretien et nettoyage"
        lede="Ce qu'il faut savoir avant de confier l'entretien de ses locaux : les fréquences, les méthodes, et ce qui se joue vraiment sur le terrain."
        breadcrumbs={FIL}
      />

      <Section>
        <Container>
          <ul className="grid list-none gap-6 sm:grid-cols-2">
            {liste.map((article) => (
              <li
                key={article.slug}
                className="border-line-soft bg-surface border p-6"
              >
                <h2 className="text-ink text-xl leading-tight font-bold tracking-tight">
                  <Link href={`/blog/${article.slug}`} className="underline">
                    {article.h1}
                  </Link>
                </h2>
                <p className="text-muted mt-3 text-base leading-relaxed">{article.lede}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaDevis />
    </>
  );
}
