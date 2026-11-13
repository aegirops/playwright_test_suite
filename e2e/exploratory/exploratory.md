# Exploration — Nuxt Dashboard Template (http://localhost:3001)

> Exploration réalisée avec le navigateur intégré à VS Code (date : 2026-11-13).
> Objectif : reconstruire la spec fonctionnelle de l'application et noter les écarts avec le document `exploratory copy.md`
> (qui décrit le déploiement public `dashboard-template.nuxt.dev`).

## 1. Vue d'ensemble

- Titre de page : "Nuxt Dashboard Template".
- Utilisateur connecté (sans écran de login) : **Benjamin Canac** (`@benjamincanac`, email `ben@nuxtlabs.com`).
- Layout commun : sidebar à gauche + zone de contenu avec `h1` = titre de la section.
- Bandeau cookies présent au chargement de chaque page : texte "We use first-party cookies to enhance your experience on our website." avec **Accept** et **Opt out**.
- Temps de chargement affiché en bas à gauche (ex. 632 ms au premier chargement, 91 à 184 ms ensuite).

## 2. Sidebar

- Sélecteur d'équipe en haut : bouton "Nuxt Nuxt".
- Bouton de recherche "Search…" avec raccourci `⌘ K`.
- Navigation :
  - **Home** → `/`
  - **Inbox** → `/inbox`, badge de non-lus = **4**
  - **Customers** → `/customers`
  - **Settings** (sous-menu déplié par défaut) → **General** `/settings`, **Members** `/settings/members`, **Notifications** `/settings/notifications`, **Security** `/settings/security`
- Liens externes en bas : **Feedback** et **Help & Support** (pointent vers `github.com/nuxt-ui-templates/dashboard`).
- Bouton utilisateur en bas : "Benjamin Canac".
- Bouton **Collapse sidebar** dans l'en-tête de chaque page.

## 3. Home (`/`)

- `h1` : "Home".
- Sélecteur de période : bouton de date **"Oct 30, 2026 - Nov 13, 2026"** (plage par défaut : 15 derniers jours) et combobox de granularité, valeur par défaut **daily**.
- 4 cartes KPI, chacune cliquable et redirigeant vers `/customers` :

| KPI | Valeur observée | Variation observée |
|---|---|---|
| Customers | 438 | -11 % |
| Conversions | 1381 | +7 % |
| Revenue | $247,539 | +30 % |
| Orders | 266 | +13 % |

- Bloc graphique "Revenue" : le contenu est rendu côté client (`HomeChart.client.vue`), la snapshot n'expose qu'un paragraphe "---". Le graphique est donc à vérifier visuellement ou via un test d'attribut.
- Tableau des dernières ventes (5 lignes, pas de pagination) :
  - Colonnes : **ID** (`#4597`…), **Date** (ex. "Nov 13, 02:49"), **Status** (badge `paid` / `failed`), **Email**, **Amount** (en **€**, ex. "€398.00").
  - Les lignes observées sont `#4597`, `#4596`, `#4598`, `#4599`, `#4600`. Les IDs ne sont pas dans l'ordre chronologique.

## 4. Customers (`/customers`)

- `h1` : "Customers".
- Bouton **New customer** dans l'en-tête → ouvre une modale.
  - Titre : "New customer", sous-titre : "Add a new customer to the database".
  - Champs : **Name** et **Email** (pas de champ Username ni Status, contrairement au cahier des charges de référence).
  - Boutons : **Cancel** et **Create**.
- Barre d'outils :
  - Champ **"Filter emails..."**.
  - Bouton **Delete** avec compteur de sélection (ex. "Delete 1"). Il est actif car une ligne est cochée par défaut.
  - Combobox **All** (filtre de statut).
  - Bouton **Display** (gestion des colonnes).
- Table :
  - Colonnes : case à cocher (en-tête à l'état "mixed"), **ID**, **Name** (nom + `@username`), **Email** (bouton de tri), **Location**, **Status** (badge), colonne d'actions (bouton kebab par ligne).
  - Ligne 2 (Jordan Brown) cochée par défaut.
  - Statuts observés : `subscribed` (vert), `unsubscribed` (rouge), `bounced` (jaune).
  - Données de la première page : 1 Alex Smith (New York, USA, subscribed), 2 Jordan Brown (London, UK, unsubscribed), 3 Taylor Green (Paris, France, bounced), 4 Morgan White (Berlin, Germany, subscribed), 5 Casey Gray (Tokyo, Japan, subscribed), 6 Jamie Johnson (Sydney, Australia, subscribed), 7 Riley Davis (New York, USA, subscribed), 8 Kelly Wilson (London, UK, subscribed), 9 Drew Moore (Paris, France, bounced), 10 Jordan Taylor (Berlin, Germany, subscribed).
- Pied de table : "1 of 20 row(s) selected." et pagination **First page / Previous page / Page 1 / Page 2 / Next page / Last page**. Il y a 10 lignes par page et 20 clients au total.

## 5. Inbox (`/inbox`)

- `h1` : "Inbox", suivi d'un compteur total **"20"**.
- Onglets : **All** (sélectionné par défaut) et **Unread**.
- Liste des messages (panneau de gauche, cliquable). Chaque entrée affiche : expéditeur, date/heure, objet, extrait du corps.
  - Format de date mixte : heure seule pour le jour courant ("15:48", "15:41", "12:48"), puis "12Nov", "08Nov", "13Oct", "09Oct", "28Sep", etc.
  - Premiers messages : Alex Smith "Meeting Schedule: Q1 Marketing Strategy Review", Jordan Brown "RE: Project Phoenix - Sprint 3 Update", Taylor Green "Lunch Plans", Morgan White "New Proposal: Project Horizon".
- Le panneau de lecture (détail d'un mail, `InboxMail.vue`) n'a pas été ouvert pendant l'exploration.

## 6. Settings

Sous-navigation commune à tous les sous-écrans : **General**, **Members**, **Notifications**, **Security**, et lien externe **Documentation** (ui4.nuxt.com).

### 6.1 General (`/settings`)

- `h1` : "Settings".
- Carte **Profile** ("These informations will be displayed publicly.") avec bouton **Save changes**.
- Champs :
  - **Name\*** : valeur "Benjamin Canac".
  - **Email\*** : valeur "ben@nuxtlabs.com".
  - **Username\*** : valeur "benjamincanac".
  - **Avatar** : aperçu "BC" et bouton **Choose**. Texte d'aide : "JPG, GIF or PNG. 1MB Max."
  - **Bio** : zone de texte vide. Texte d'aide : "Brief description for your profile. URLs are hyperlinked."

### 6.2 Members (`/settings/members`)

- Carte **Members** : "Invite new members by email address." avec bouton **Invite people**.
- Champ **Search members**.
- Liste (`Anthony Fu` @antfu, `Baptiste Leproux` @larbish, `Benjamin Canac` @benjamincanac, `Céline Dumerc` @celinedumerc, …) :
  - Chaque ligne : avatar, nom, `@username`, combobox de rôle (**member** ou **owner**), bouton d'action.
  - Benjamin Canac est **owner**, les autres observés sont **member**.

### 6.3 Notifications (`/settings/notifications`)

- Groupe **Notification channels** ("Where can we notify you?") :
  - **Email** : "Receive a daily email digest." → activé.
  - **Desktop** : "Receive desktop notifications." → désactivé.
- Groupe **Account updates** ("Receive updates about Nuxt UI.") :
  - **Weekly digest** → désactivé.
  - **Product updates** → activé.
  - **Important updates** → activé.
- Chaque préférence est un switch accessible (rôle `switch`, nom = libellé).

### 6.4 Security (`/settings/security`)

- Carte **Password** : "Confirm your current password before setting a new one."
  - Champs **Current password** et **New password**, bouton **Update**.
- Carte **Account** : "No longer want to use our service? You can delete your account here. This action is not reversible…"
  - Bouton **Delete account** (action destructive).

## 7. Transverse

- **Bandeau cookies** : affiché sur toutes les pages. Boutons **Accept** et **Opt out**. Le choix n'a pas été vérifié pour la persistance.
- **Notifications (F8)** : région toast présente dans le DOM (liste vide au chargement hors bandeau cookies).
- **Modale New customer** : ouverte avec succès. La fermeture (Cancel, croix X) et la création n'ont pas été testées.
- **Console** : un avertissement Unovis ("Crosshair: Y accessors have not been configured") apparaît sur Home. Il n'est pas bloquant.

## 8. Anomalies et points d'attention

- **Inbox, rendu intermittent** : lors d'une navigation directe vers `/inbox` (après une navigation vers `/customers`), la snapshot ne contenait plus que la sidebar et le bandeau cookies, sans en-tête ni liste. Après rechargement, la page s'affiche correctement. Possible problème d'hydratation ou de timing, à reproduire avant de le considérer comme un bug.
- **Customers, clic sur "New customer"** : la première tentative a échoué sur une référence de snapshot obsolète. Le clic par sélecteur a fonctionné après rechargement de la page.
- **Customers, sélection par défaut** : la ligne 2 est cochée au chargement, ce qui active le bouton Delete. Un test de suppression doit en tenir compte.
- **Formats de date hétérogènes** dans l'Inbox (heure seule pour le jour courant, `DDMon` sinon).

## 9. Écarts avec `exploratory copy.md`

| Sujet | Document de référence | Application locale |
|---|---|---|
| URL | `dashboard-template.nuxt.dev` | `localhost:3001` |
| Période Home | Aug 31 - Sep 14, 2026 | Oct 30 - Nov 13, 2026 |
| KPI Customers | 452 | 438 (variation -11 %) |
| Modale New customer | Nom, email, etc. | Name et Email uniquement |
| Sélection par défaut Customers | Non mentionnée | Ligne 2 cochée |
| Inbox, nombre de messages | 20 | 20 (conforme) |
| Pagination Customers | 10 par page, 20 au total | 10 par page, 20 au total (conforme) |
| Notifications, Important updates | Non désactivable | Activé, non testé |

## 10. Pistes de tests E2E (mises à jour)

- Navigation sidebar vers les 4 sections principales et les 4 sous-pages Settings, vérification du `h1`.
- Home : 4 KPI présents, ouverture du date range picker, changement de granularité, tableau des ventes à 5 lignes, clic sur un KPI qui mène à `/customers`.
- Customers : filtre par email, sélection et compteur, ouverture et annulation de la modale New customer, tri sur Email, pagination (page 2).
- Inbox : onglets All / Unread, compte de 20 messages, ouverture d'un message.
- Settings/General : champs pré-remplis, bouton Save changes.
- Settings/Members : recherche, changement de rôle.
- Settings/Notifications : bascule des switches.
- Settings/Security : formulaire de mot de passe, bouton Delete account (à tester avec précaution).
- Bandeau cookies : Accept / Opt out.
