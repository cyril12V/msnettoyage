import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/pages/ArticlePage";
import { articleSlugs, getArticle } from "@/data/articles";
import { buildMetadata } from "@/lib/seo";

type PageParams = { params: Promise<{ slug: string }> };

/**
 * Un article de conseil.
 *
 * Les articles vivent sous `/blog/` et non à la racine, contrairement aux
 * prestations et aux villes : ils ne visent pas une requête commerciale, et les
 * séparer évite qu'un article entre en concurrence avec la page de prestation
 * qui doit, elle, capter l'intention d'achat.
 */
export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

/** Toute URL hors de cette liste renvoie un 404, jamais une page vide. */
export const dynamicParams = false;

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  return {
    ...buildMetadata({
      title: article.metaTitle,
      description: article.metaDescription,
      path: `/blog/${slug}`,
    }),
    title: { absolute: article.metaTitle },
  };
}

export default async function Page({ params }: PageParams) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  return <ArticlePage article={article} />;
}
