# Brief photo

Suivi des visuels du site : ce qui est en place, où chaque fichier est utilisé, et les contraintes à
respecter pour toute nouvelle photo.

---

## 1. État des lieux

**Tous les emplacements du site sont pourvus.** 21 visuels d'origine, plus 11 photos réelles de
l'entreprise, listées dans [`public/images/README.md`](../public/images/README.md).

| Emplacement               | Fichier                                        | Format       | État     |
| ------------------------- | ---------------------------------------------- | ------------ | -------- |
| Visuel d'accroche         | `hero-accueil.jpg`                             | Portrait 4:5 | En place |
| Mosaïque, vitre           | `expertise-vitre.jpg`                          | Portrait 3:4 | En place |
| Mosaïque, lit préparé     | `expertise-lit-prepare.jpg`                    | Portrait 3:4 | En place |
| Mosaïque, matériel        | `materiel.jpg`                                 | Paysage 4:3  | En place |
| Univers, appartement      | `univers-appartement.jpg`                      | Paysage 16:9 | En place |
| Univers, bureau           | `univers-bureau.jpg`                           | Paysage 16:9 | En place |
| Univers, commerce         | `univers-commerce.jpg`                         | Paysage 16:9 | En place |
| Univers, Airbnb           | `univers-airbnb.jpg`                           | Paysage 16:9 | En place |
| Univers, industriel       | `univers-industriel.jpg`                       | Paysage 16:9 | En place |
| Univers, fin de chantier  | `univers-fin-chantier.jpg`                     | Paysage 16:9 | En place |
| Avant / après, séjour     | `avant-apres-sejour-avant.jpg` + `-apres.jpg`  | Paysage 4:3  | En place |
| Avant / après, cuisine    | `avant-apres-cuisine-avant.jpg` + `-apres.jpg` | Paysage 4:3  | En place |
| Avant / après, sol        | `avant-apres-sol-avant.jpg` + `-apres.jpg`     | Paysage 4:3  | En place |
| Cas client, Airbnb        | `cas-airbnb.jpg`                               | Portrait 3:4 | En place |
| Cas client, après travaux | `cas-apres-travaux.jpg`                        | Portrait 3:4 | En place |
| Cas client, bureaux       | `cas-bureaux.jpg`                              | Portrait 3:4 | En place |
| Bloc contact, véhicule    | `vehicule.jpg`                                 | Paysage 4:3  | En place |

Deux visuels envisagés au départ ont été abandonnés, et le site a été adapté en conséquence :

- **`equipe.jpg`**, une photo de l'équipe. Aucun emplacement ne lui était réservé, il n'y a donc
  rien à combler.
- **`meaux.jpg`**, une vue de la ville. L'emplacement de la page locale a été remplacé par quatre
  repères chiffrés : code postal, nombre de communes desservies, absence de frais de déplacement et
  délai de réponse. Ils informent davantage qu'une vue de ville générique.

La salle de réunion (`design/references/expertise-salle-reunion.jpg`) a quitté la mosaïque au profit
du chariot de matériel : elle faisait doublon avec le visuel « bureau » des univers d'intervention.

---

## 1 bis. Lot de photos du 1er décembre 2026

Le client a transmis 89 photos de téléphone par messagerie. **Sept ont été retenues**, converties en
WebP et mises en ligne sous le préfixe `rapport-photo-` : quatre dans la galerie de résultat de
`/nettoyage-maison` (salle de bains, paroi de douche, cuisine, chambre), trois dans celle de
`/nettoyage-bureau` (deux salles de réunion, un espace collectif).

Trois limites de ce lot, à connaître avant la prochaine demande de photos :

1. **1024 px sur le grand côté au maximum.** Le brief en demande 1600, 2000 de préférence. Ces
   photos ne tiennent donc que dans les galeries 9:16, pas dans le visuel d'accroche ni dans les
   vignettes d'univers. Demander les originaux plutôt que des envois par messagerie, qui
   recompressent systématiquement.
2. **Aucune photo de commerce.** Pas de vitrine, pas de surface de vente, pas de salon ni de
   restaurant : le lot ne contient que des logements et des espaces collectifs. La page
   `/nettoyage-commerce` reste donc illustrée par un visuel générique. C'est la demande photo la
   plus utile à formuler maintenant : une vitrine avant ouverture, un sol de surface de vente, des
   sanitaires ouverts à la clientèle.
3. **Écartées pour confidentialité.** Quatre photos montraient une information appartenant au
   client final : un écran d'ordinateur allumé, un tableau de clés étiquetées, un sac à main et des
   effets personnels sur un plan de travail, une fiche imprimée lisible. Elles ne peuvent pas
   figurer sur le site, même floutées. Rappeler la règle 3 ci-dessous au moment de la prise de vue.

---

## 2. Point de vigilance sur le lot actuel

Les 21 visuels d'origine sont **générés par intelligence artificielle**. Ils sont cohérents,
correctement cadrés et au bon format, mais ils ne montrent aucune intervention réelle de
l'entreprise.

Deux conséquences à connaître :

1. **Les comparatifs avant / après ne documentent aucun chantier réel.** Tant que la section
   affiche des visuels générés, elle illustre une promesse plutôt qu'elle ne prouve un résultat.
   Les remplacer par de vraies paires reste l'action qui augmente le plus la crédibilité du site.
2. **Aucune contrainte légale n'est enfreinte** tant que ces images illustrent une prestation sans
   prétendre documenter une intervention précise. Les présenter comme des réalisations de
   l'entreprise le serait.

Les 14 photos du premier envoi sont conservées dans `design/photos-client/` ; quatre d'entre elles
sont affichées sur `/menage-airbnb` sous le préfixe `rapport-photo-`. Sept photos du lot du
1er décembre 2026 les ont rejointes sur `/nettoyage-maison` et `/nettoyage-bureau`. Ce sont les
onze seuls visuels authentiques du site, et les seuls autorisés dans un bloc qui montre un
résultat.

---

## 3. Règles techniques, valables pour toute nouvelle photo

| Critère           | Consigne                                                                        |
| ----------------- | ------------------------------------------------------------------------------- |
| Format de fichier | JPEG qualité 85, ou WebP. Le site reconvertit automatiquement en AVIF/WebP      |
| Largeur minimale  | 1600 px sur le grand côté, 2000 px de préférence                                |
| Poids             | Moins de 400 Ko par fichier après compression                                   |
| Colorimétrie      | Balance des blancs neutre, pas de dominante jaune ni bleue                      |
| Retouche          | Correction d'exposition et de perspective autorisée, pas de suppression d'objet |
| Nommage           | Minuscules, sans accent ni espace, mots séparés par des tirets                  |

### Ce qui fait qu'une photo de propreté fonctionne

1. **Lumière naturelle, de jour**, volets ouverts. Une pièce éclairée au plafonnier paraît sale.
2. **Surfaces sèches et sans reflet.** Un sol qui brille de flaques donne l'impression d'un travail
   en cours, pas terminé.
3. **Aucun objet personnel** dans le champ : produits d'entretien, sacs, câbles, chaussures.
4. **Lignes droites.** Appareil tenu de niveau, à hauteur de poitrine. Une contre-plongée déforme
   les murs.
5. **Un point de netteté clair**, pas de flou de bougé.
6. Éviter le grand-angle du téléphone à moins de 1 m d'un mur : il courbe les perspectives.

### Cas particulier des paires avant / après

Les deux prises de vue doivent être faites **du même point, à la même hauteur, avec la même
focale**, et si possible sous la même lumière. Repérer la position au sol avant de commencer, ou
marquer l'emplacement du trépied.

Une paire dont une seule photo est fournie est refusée automatiquement par les tests du site : une
comparaison à moitié illustrée ne démontre rien.

---

## 4. Livraison

Déposer les fichiers dans `public/images/`, en respectant exactement les noms indiqués. Chaque
emplacement non pourvu affiche un aplat graphique aux couleurs de la marque, jamais une image
cassée : le site reste présentable pendant toute la durée de production.
