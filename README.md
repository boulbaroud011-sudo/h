# TCM deco — site web boutique

Site vitrine et boutique pour la marque de decoration d'interieur **TCM deco** :
page d'accueil, catalogue produits par categorie, fiche produit avec galerie
photo, avis clients (avec photos envoyees par les clients), commande via
WhatsApp, et un espace administrateur simple pour tout gerer sans toucher au
code.

## Demarrage

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Pour un usage reel, copiez `.env.example` en `.env.local` et changez le mot de
passe administrateur :

```bash
cp .env.example .env.local
```

```
ADMIN_PASSWORD=votre-mot-de-passe
```

## Espace administrateur

Rendez-vous sur `/admin/login` et connectez-vous avec `ADMIN_PASSWORD`
(par defaut `tcmdeco2026`, a changer avant mise en ligne).

Depuis l'espace admin vous pouvez :

- **Changer la photo** de chaque produit directement sur la fiche produit
  (bouton qui apparait sur chaque image), ajouter ou supprimer des photos.
- Modifier les informations d'un produit : nom, reference, categorie, prix,
  description, disponibilite.
- Ajouter ou supprimer des **avis clients** (nom, note, commentaire, photo
  envoyee par le client apres reception de sa commande).
- Ajouter ou supprimer des produits.

## WhatsApp

Le numero WhatsApp de la boutique se configure a un seul endroit :
`src/lib/whatsapp.ts` (constante `WHATSAPP_NUMBER`, format international,
chiffres uniquement). Le bouton flottant WhatsApp est present sur toutes les
pages, et chaque fiche produit ouvre WhatsApp avec un message de commande
pre-rempli (nom du produit, reference, prix).

**A verifier avant mise en ligne : le numero actuellement configure est
`2127115235104`, derive du numero fourni pendant la mise en place. Confirmez
qu'il est correct dans `src/lib/whatsapp.ts`.**

## Donnees et photos

- Le catalogue (categories, produits, avis) est stocke dans `data/store.json`.
- Les photos de depart sont des illustrations placeholder (`public/products`,
  `public/categories`, `public/reviews`) generees par
  `scripts/gen-placeholders.mjs` — a remplacer par vos vraies photos via
  l'espace admin.
- Les photos televersees depuis l'admin sont enregistrees dans
  `public/uploads/`.

### Important — hebergement

Cette gestion de contenu (photos, produits, avis) fonctionne en ecrivant
directement sur le disque du serveur (`data/store.json` et
`public/uploads/`). Cela necessite un hebergement avec un systeme de fichiers
persistant et un process Node qui reste allume (VPS, serveur dedie, conteneur
Docker long-vivant). Ce mode d'edition ne fonctionnera **pas** correctement
sur un hebergement serverless en lecture seule (ex. Vercel) : les
modifications faites depuis l'admin seraient perdues au redemarrage. Pour ce
type d'hebergement il faudrait migrer vers une base de donnees et un service
de stockage de fichiers (S3 ou equivalent).

## Stack technique

Next.js (App Router) + TypeScript + Tailwind CSS. Les mutations admin
(photos, produits, avis) passent par des Server Actions (`src/app/actions.ts`).
