# Visuels du site

Toutes les images affichées sur le site vivent ici. Le détail des formats et des sujets attendus est
dans **[docs/brief-photo.md](../../docs/brief-photo.md)**, à la racine du projet.

## Où chaque fichier est utilisé

| Fichier                         | Emplacement                          | Déclaré dans                        |
| ------------------------------- | ------------------------------------ | ----------------------------------- |
| `hero-accueil.jpg`              | Visuel d'accroche, haut de page      | `components/sections/Hero.tsx`      |
| `expertise-*.jpg`               | Mosaïque de la section services      | `components/sections/Expertise.tsx` |
| `univers-*.jpg`                 | Les 6 vignettes d'univers            | `data/univers.ts`                   |
| `avant-apres-*-avant/apres.jpg` | Comparatifs de résultats             | `data/realisations.ts`              |
| `cas-*.jpg`                     | Les 3 cas clients                    | `data/cas-clients.ts`               |
| `materiel.jpg`                  | Mosaïque de la section services      | `components/sections/Expertise.tsx` |
| `vehicule.jpg`                  | Bloc contact, à côté des coordonnées | `components/sections/CtaDevis.tsx`  |
| `rapport-photo-*.jpg/.webp`     | Galeries de résultat des prestations | `data/landings.ts`                  |

## Photos réelles : le préfixe `rapport-photo-`

Les visuels générés ci-dessus illustrent une prestation, ils ne documentent aucune intervention.
Les **photos réellement prises par l'entreprise** portent donc un préfixe réservé,
`rapport-photo-`, et ce sont les seules que `tests/landings.test.ts` autorise dans une galerie de
section éditoriale, c'est-à-dire dans un bloc qui prétend montrer un résultat.

| Fichier                                           | Affiché sur         |
| ------------------------------------------------- | ------------------- |
| `rapport-photo-chambre-double.jpg`                | `/menage-airbnb`    |
| `rapport-photo-lits-superposes.jpg`               | `/menage-airbnb`    |
| `rapport-photo-salle-de-bain.jpg`                 | `/menage-airbnb`    |
| `rapport-photo-cuisine.jpg`                       | `/menage-airbnb`    |
| `rapport-photo-salle-de-bain-carrelage.webp`      | `/nettoyage-maison` |
| `rapport-photo-paroi-de-douche-vitree.webp`       | `/nettoyage-maison` |
| `rapport-photo-cuisine-ilot.webp`                 | `/nettoyage-maison` |
| `rapport-photo-chambre-lit-fait.webp`             | `/nettoyage-maison` |
| `rapport-photo-salle-de-reunion-baie-vitree.webp` | `/nettoyage-bureau` |
| `rapport-photo-salle-de-reunion-table.webp`       | `/nettoyage-bureau` |
| `rapport-photo-salle-de-reception-carrelage.webp` | `/nettoyage-bureau` |

Les sept fichiers `.webp` viennent du lot envoyé par le client le 1er décembre 2026. Ce sont des
photos de téléphone transmises par messagerie : **1024 px sur le grand côté au maximum**. Elles ne
sont donc placées que dans les galeries 9:16, où l'emplacement affiché ne dépasse pas le quart de
la largeur de page. Les mettre en visuel d'accroche ou en vignette d'univers, qui attendent 1600 px
et plus, les afficherait étirées.

## Remplacer une image

Déposer le nouveau fichier sous le même nom : rien d'autre à faire. Pour ajouter une image à un
emplacement encore vide, renseigner la prop `src` du `MediaSlot` correspondant, ou le champ `src`
dans le fichier de données indiqué ci-dessus.

Tant qu'un emplacement n'a pas de `src`, il affiche un aplat graphique aux couleurs de la marque,
jamais une image cassée. En développement, la description de la photo attendue s'affiche par-dessus.

## Consignes techniques

- **Format** : JPEG qualité 85 ou WebP (`cwebp -q 82`). Next.js reconvertit à la volée en AVIF et
  WebP.
- **Poids** : viser moins de 400 Ko par fichier. La vitesse de chargement est un critère de
  classement Google.
- **Nommage** : minuscules, sans accent ni espace, mots séparés par des tirets. Le nom de fichier
  compte pour le référencement des images.
- **Texte alternatif** : toujours renseigné dans le code, jamais vide. C'est une obligation
  d'accessibilité autant qu'un signal de référencement.

## Droits

N'utiliser que des photos prises par l'entreprise ou dont les droits commerciaux sont acquis. Toute
personne reconnaissable doit avoir signé une autorisation de droit à l'image.

Les visuels `hero-`, `univers-`, `avant-apres-`, `cas-`, `expertise-`, `materiel` et `vehicule` sont
générés par intelligence artificielle : ils illustrent les prestations mais ne documentent aucune
intervention réelle. Les fichiers `rapport-photo-` sont, eux, de vraies photos de l'entreprise.

Aucune photo fournie à ce jour ne montre un commerce : ni vitrine, ni surface de vente, ni salon.
La page `/nettoyage-commerce` est donc illustrée par le visuel d'univers générique en attendant un
lot de photos prises chez un client commerçant.
