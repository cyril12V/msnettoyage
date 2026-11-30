import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaDevis } from "@/components/sections/CtaDevis";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { type Article, articles } from "@/data/articles";
import { getLanding } from "@/data/landings";
import { getVille } from "@/data/villes";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { absoluteUrl, site } from "@/lib/site";

/**
 * Page d'un article de conseil.
 *
 * Un article répond à une question que le lecteur se pose avant d'appeler. Il ne
 * vend pas : il explique, et c'est le maillage vers les pages de prestation et
 * de ville qui fait le reste. Un article qui se lit comme une page commerciale
 * ne sert ni le lecteur ni le référencement.
 *
 * Les liens internes sont déclarés dans la donnée, avec leur ancre, parce qu'une
 * ancre doit nommer sa destination : jamais « en savoir plus ».
 */
export function ArticlePage({ article }: { article: Article }) {
  const fil = [
    { label: "Accueil", href: "/" },
    { label: "Conseils", href: "/blog" },
    { label: article.libelleCourt, href: `/blog/${article.slug}` },
  ];

  const autres = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  // Les liens déclarés peuvent viser une prestation ou une ville : les deux
  // familles vivent à la racine, donc le slug suffit à construire l'URL.
  const liens = (article.liensInternes ?? []).filter(
    (lien) => getLanding(lien.slug) ?? getVille(lien.slug),
  );

  const schemaArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.metaDescription,
    inLanguage: site.locale,
    datePublished: article.datePublication,
    ...(article.dateModification ? { dateModified: article.dateModification } : {}),
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
    author: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
    publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
  };

  return (
    <>
      <JsonLd
        data={[
          schemaArticle,
          breadcrumbJsonLd(fil),
          ...(article.faq?.length
            ? [
                faqJsonLd(
                  // `faqJsonLd` attend `answer` ; la donnée du site dit `reponse`.
                  article.faq.map((item) => ({ question: item.question, answer: item.reponse })),
                ),
              ]
            : []),
        ]}
      />

      <PageHeader title={article.h1} lede={article.lede} breadcrumbs={fil} />

      <Section>
        <Container className="max-w-3xl">
          {article.sections.map((bloc) => (
            <div key={bloc.titre} className="mt-10 first:mt-0">
              <h2 className="text-ink text-2xl leading-tight font-bold tracking-tight">
                {bloc.titre}
              </h2>
              {bloc.paragraphes.map((paragraphe) => (
                <p key={paragraphe} className="text-muted mt-4 text-base leading-relaxed">
                  {paragraphe}
                </p>
              ))}
            </div>
          ))}

          {article.faq?.length ? (
            <div className="mt-14">
              <h2 className="text-ink text-2xl leading-tight font-bold tracking-tight">
                Questions fréquentes
              </h2>
              <dl className="mt-6">
                {article.faq.map((item) => (
                  <div key={item.question} className="border-line-soft mt-6 border-t pt-6 first:mt-0 first:border-t-0 first:pt-0">
                    <dt className="text-ink text-base font-semibold">{item.question}</dt>
                    <dd className="text-muted mt-2 text-base leading-relaxed">{item.reponse}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {liens.length ? (
            <div className="border-line-soft mt-14 border-t pt-8">
              <h2 className="text-ink text-lg font-semibold">Nos prestations liées</h2>
              <ul className="mt-4 grid list-none gap-3">
                {liens.map((lien) => (
                  <li key={lien.slug}>
                    <Link href={`/${lien.slug}`} className="text-ink font-medium underline">
                      {lien.ancre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {autres.length ? (
            <div className="border-line-soft mt-10 border-t pt-8">
              <h2 className="text-ink text-lg font-semibold">À lire aussi</h2>
              <ul className="mt-4 grid list-none gap-3">
                {autres.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}`} className="text-ink font-medium underline">
                      {item.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </Section>

      <CtaDevis />
    </>
  );
}
