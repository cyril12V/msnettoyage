import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaDevis } from "@/components/sections/CtaDevis";
import { GarantiesSection } from "@/components/sections/GarantiesSection";
import { SectionEditorialeBloc } from "@/components/sections/SectionEditorialeBloc";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { indexDuLien, ParagrapheAvecLien } from "@/components/ui/ParagrapheAvecLien";
import { Section } from "@/components/ui/Section";
import { getArticle } from "@/data/articles";
import { type Landing, landings } from "@/data/landings";
import { villes } from "@/data/villes";
import { zones } from "@/data/zones";
import { breadcrumbJsonLd, faqJsonLd, prestationLocaleJsonLd } from "@/lib/schema";
import { site, telHref } from "@/lib/site";

/**
 * Page d'une prestation.
 *
 * Elle vise la prestation, pas la ville : la géographie est portée par les
 * pages villes, vers lesquelles la section « Où intervenons-nous » renvoie. Ce
 * maillage croisé prestation ↔ ville est ce qui permet à Google d'associer
 * chaque service à chaque commune sans créer une page par combinaison.
 */
export function PrestationPage({ landing }: { landing: Landing }) {
  const fil = [
    { label: "Accueil", href: "/" },
    { label: landing.libelleCourt, href: `/${landing.slug}` },
  ];

  const autres = landings.filter((item) => item.slug !== landing.slug);

  // La zone `base` de `zones.ts` est la ville de Meaux, pas un département :
  // elle a sa propre page ville et n'a rien à faire dans une liste de
  // départements.
  const departements = zones.filter((zone) => !zone.base);

  // Les fonds alternent à partir de la première section qui suit le corps de
  // page. Le rang est calculé plutôt qu'écrit en dur : le nombre de sections
  // éditoriales varie d'une page à l'autre, et deux sections voisines sur le
  // même fond se confondraient à l'écran.
  const sections = landing.sectionsEditoriales ?? [];
  const ton = (rang: number): "surface" | "white" => (rang % 2 === 0 ? "surface" : "white");
  const rangTarifs = sections.length;

  // Lien vers la prestation voisine, posé dans le corps de page plutôt que dans
  // la liste de fin : il est lu dans une phrase qui explique en quoi les deux
  // prestations diffèrent, ce qui est exactement ce que le visiteur cherche à
  // savoir quand il hésite entre les deux.
  const lien = landing.lienContextuel;
  const indexLien = indexDuLien(landing.corps, lien);

  // Lien vers l'article de conseil, seulement s'il est publié : un lien vers un
  // article retiré mènerait à un 404.
  const lienArticle =
    landing.lienArticle && getArticle(landing.lienArticle.slug)
      ? { texte: landing.lienArticle.texte, slug: `blog/${landing.lienArticle.slug}` }
      : undefined;
  const indexArticle = indexDuLien(landing.corps, lienArticle);

  return (
    <>
      <PageHeader title={landing.h1} lede={landing.lede} breadcrumbs={fil}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/#contact" icon="arrowRight">
            Demander un devis
          </Button>
          <Button href={telHref} variant="secondary" icon="phone" iconPosition="left">
            {site.contact.phoneDisplay}
          </Button>
        </div>
      </PageHeader>

      <Section tone="white">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="text-ink text-2xl font-bold tracking-tight sm:text-3xl">
              Ce que comprend la prestation
            </h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {landing.inclus.map((element) => (
                <li key={element} className="flex items-start gap-3">
                  <Icon name="checkCircle" className="text-brand mt-0.5 size-5 shrink-0" />
                  <span className="text-ink-soft text-[0.95rem] leading-relaxed">{element}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-col gap-5">
              {landing.corps.map((paragraphe, index) => (
                <p key={paragraphe.slice(0, 40)} className="text-muted leading-relaxed">
                  {lien && index === indexLien ? (
                    <ParagrapheAvecLien paragraphe={paragraphe} lien={lien} />
                  ) : lienArticle && index === indexArticle ? (
                    <ParagrapheAvecLien paragraphe={paragraphe} lien={lienArticle} />
                  ) : (
                    paragraphe
                  )}
                </p>
              ))}
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <MediaSlot
              src={landing.image}
              alt={landing.requete}
              className="aspect-4/3 rounded-2xl"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />

            <dl className="border-line bg-surface grid grid-cols-1 gap-4 rounded-2xl border p-6">
              {landing.faits.map((fait) => (
                <div key={fait.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-muted text-xs">{fait.label}</dt>
                  <dd className="text-ink text-base font-semibold">{fait.value}</dd>
                </div>
              ))}
            </dl>

            <div className="border-line rounded-2xl border p-6">
              <h2 className="text-ink text-sm font-semibold">Pour qui ?</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {landing.pourQui.map((profil) => (
                  <li key={profil} className="text-muted flex items-start gap-2.5 text-sm">
                    <Icon name="check" className="text-brand mt-0.5 size-4 shrink-0" />
                    {profil}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </Section>

      {sections.map((section, index) => (
        <SectionEditorialeBloc key={section.id} section={section} tone={ton(index)} />
      ))}

      {/*
        Tarification.

        « Combien ça coûte » est la requête la plus tapée après le nom de la
        prestation elle-même. Le H2 la reprend mot pour mot et la réponse
        directe est placée juste dessous : c'est le format qu'un moteur
        génératif extrait, et celui que Google remonte en position zéro.
      */}
      <Section tone={ton(rangTarifs)}>
        <Container>
          <h2 className="text-ink text-2xl font-bold tracking-tight sm:text-3xl">
            {landing.tarification.question}
          </h2>
          <p className="text-ink-soft mt-4 max-w-3xl leading-relaxed">
            {landing.tarification.reponse}
          </p>

          <h3 className="text-ink mt-10 text-sm font-semibold">Ce qui fait varier le prix</h3>
          <dl className="border-line divide-line mt-5 divide-y rounded-xl border bg-white">
            {landing.tarification.facteurs.map((facteur) => (
              <div key={facteur.label} className="grid gap-1.5 px-5 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-ink text-[0.95rem] font-medium">{facteur.label}</dt>
                <dd className="text-muted text-sm leading-relaxed sm:col-span-2">
                  {facteur.effet}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <GarantiesSection tone={ton(rangTarifs + 1)} />

      {/*
        Couverture géographique.

        Deux niveaux, parce qu'ils répondent à deux recherches différentes : la
        commune, pour « nettoyage de bureaux à Créteil », et le département,
        pour « nettoyage de bureaux dans le 94 ».

        Chaque lien de ville annonce ce que traite la page de destination :
        le nettoyage dans cette commune, toutes prestations confondues. Une
        ancre « Nettoyage de bureaux à Créteil » promettrait une page dédiée à
        cette combinaison, qui n'existe pas et ne doit pas exister.
      */}
      <Section tone={ton(rangTarifs + 2)}>
        <Container>
          <h2 className="text-ink text-2xl font-bold tracking-tight sm:text-3xl">
            Notre zone d&apos;intervention : Paris et toute l&apos;Île-de-France
          </h2>
          <p className="text-muted mt-4 max-w-3xl leading-relaxed">
            {site.name} couvre les huit départements franciliens depuis {site.address.city}. Les
            communes ci-dessous disposent d&apos;une page dédiée qui détaille les délais, les
            contraintes d&apos;accès et les prestations les plus demandées sur place.
          </p>

          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {villes.map((ville) => (
              <li key={ville.slug}>
                <Link
                  href={`/${ville.slug}`}
                  className="border-line hover:border-brand/40 hover:text-brand text-ink-soft flex items-center justify-between gap-3 rounded-lg border bg-white px-4 py-3 text-sm transition-colors"
                >
                  <span>Nettoyage à {ville.nom}</span>
                  <span className="text-muted text-xs">{ville.departement}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {departements.map((zone) => (
              <section key={zone.slug} className="border-line rounded-xl border p-6">
                <h3 className="text-ink text-[0.95rem] font-semibold">
                  {landing.libelleCourt} {zone.avecPreposition} ({zone.departement})
                </h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{zone.lede}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {zone.communes.map((commune) => (
                    <li
                      key={commune}
                      className="bg-surface text-ink-soft rounded-md px-2.5 py-1 text-xs"
                    >
                      {commune}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone={ton(rangTarifs + 3)}>
        <Container>
          <h2 className="text-ink text-2xl font-bold tracking-tight sm:text-3xl">
            Questions fréquentes
          </h2>

          <div className="divide-line border-line mt-8 divide-y rounded-xl border bg-white">
            {landing.faq.map((item) => (
              <details key={item.question} className="group px-5 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-ink text-[0.95rem] font-medium">{item.question}</h3>
                  <Icon
                    name="plus"
                    className="text-brand size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="text-muted pb-5 text-sm leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone={ton(rangTarifs + 4)} spacing="compact">
        <Container>
          <h2 className="text-ink text-sm font-semibold">Nos autres prestations</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {autres.map((autre) => (
              <li key={autre.slug}>
                <Link
                  href={`/${autre.slug}`}
                  className="border-line text-ink-soft hover:border-brand/40 hover:text-brand inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm transition-colors"
                >
                  <Icon name={autre.icon} className="text-brand size-4" />
                  {autre.libelleCourt}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/*
        Seule l'initiale passe en minuscule : un `toLowerCase()` sur tout le
        libellé écrivait « ménage airbnb », avec le nom de marque en minuscule.
      */}
      <CtaDevis
        titre={`Un devis pour votre ${landing.libelleCourt.charAt(0).toLowerCase()}${landing.libelleCourt.slice(1)} ?`}
      />

      {/* Sources officielles des règles citées dans le corps de page. */}
      {landing.sources ? (
        <Section tone="white" spacing="compact">
          <Container>
            <h2 className="text-ink text-sm font-semibold">Sources utiles</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {landing.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-brand inline-flex items-center gap-2 text-sm transition-colors"
                  >
                    <Icon name="arrowRight" className="text-brand size-3.5" />
                    {source.titre}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <JsonLd
        data={[prestationLocaleJsonLd(landing), faqJsonLd(landing.faq), breadcrumbJsonLd(fil)]}
      />
    </>
  );
}
