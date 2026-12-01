import Link from "next/link";

type Lien = { texte: string; slug: string };

/**
 * Paragraphe dont une expression porte un lien interne.
 *
 * Un lien posé dans une phrase qui parle du sujet pèse davantage qu'un lien de
 * liste : son texte décrit la page d'arrivée et son contexte la qualifie. Les
 * pages villes (`villes.ts`) et les pages de prestation (`landings.ts`)
 * déclarent ce lien de la même façon, par un couple texte + slug, et le texte
 * existe déjà dans le paragraphe : le lien ne réécrit rien.
 *
 * Seule la première occurrence est transformée. Deux liens identiques dans le
 * même paragraphe n'apportent rien de plus, ni au lecteur ni au moteur.
 */
export function ParagrapheAvecLien({ paragraphe, lien }: { paragraphe: string; lien: Lien }) {
  const debut = paragraphe.indexOf(lien.texte);

  // Texte introuvable : le paragraphe a été réécrit sans le lien. On rend le
  // texte tel quel plutôt que de produire un lien vide, invisible et cliquable.
  if (debut === -1) return <>{paragraphe}</>;

  const fin = debut + lien.texte.length;

  return (
    <>
      {paragraphe.slice(0, debut)}
      <Link
        href={`/${lien.slug}`}
        className="text-ink-soft decoration-brand/40 hover:text-brand hover:decoration-brand underline underline-offset-4 transition-colors"
      >
        {lien.texte}
      </Link>
      {paragraphe.slice(fin)}
    </>
  );
}

/** Index du premier paragraphe qui contient le texte du lien, ou -1. */
export function indexDuLien(corps: readonly string[], lien?: Lien): number {
  if (!lien) return -1;
  return corps.findIndex((paragraphe) => paragraphe.includes(lien.texte));
}
