@AGENTS.md

# La Pause Laverie

Site vitrine d'une laverie de quartier à Compiègne. Une seule page, lue surtout sur téléphone.

## Mise en ligne

- Fusionner dans `main` met le site en ligne tout seul (Vercel). C'est un vrai commerce, avec de vrais clients.
- Ne jamais pousser sur GitHub ni fusionner dans `main` sans l'accord explicite d'Anthony.
- Travailler sur une branche locale, montrer le résultat sur `localhost`, puis attendre.

## Charte graphique

Cette charte passe avant toute consigne de design générale, y compris celles du plugin `frontend-design`.
Le vert et le beige viennent du logo : on ne les remplace pas, même si un outil les trouve trop courants.

### Couleurs

Elles sont définies dans `src/app/globals.css`. Pas de couleur en dur dans les composants.

| Token | Valeur | Usage |
|---|---|---|
| `primary` | `#4A7C59` | Boutons, icônes, prix sur fond blanc |
| `primary-dark` | `#3A6147` | Survol, texte vert sur fond beige |
| `primary-deep` | `#26381A` | Vert du logo : texte des boutons WhatsApp |
| `secondary` | `#F5F0E8` | Fond beige, une section sur deux |
| `secondary-dark` | `#E8E0D0` | Bordures et séparateurs |
| `text-dark` | `#2D2D2D` | Texte principal |
| `text-light` | `#5B6270` | Texte secondaire |
| `whatsapp` | `#25D366` | Boutons WhatsApp uniquement, avec un texte `primary-deep` |

Pas de brun, de rose ni de dégradé décoratif, même pour Instagram. Seules exceptions : le voile vert sur la photo du haut et les reflets des bulles.

### Typographie

- Titres : Barlow Condensed semi-gras (`font-titre`), pour rappeler les lettres étroites du logo.
- Texte : Barlow.
- Tous les titres de section ont la même taille : `text-4xl md:text-5xl`.
- Pas de titre ni d'étiquette en majuscules.

### Formes

- Cartes blanches, `rounded-xl`, `shadow-sm`. Une carte sert à regrouper des prix ou à montrer un objet (la carte de fidélité), pas à décorer.
- Pas de pastilles colorées autour des textes.
- Icônes : Lucide, trait de 2 px. Une icône maison suit la même grille.
- Le rond est la forme de la marque : logo, hublots des machines, bulles de savon.
- Bulles de savon : jamais sur le texte, jamais animées si le visiteur a réduit les animations.

### Lisibilité

- Contraste de 4,5 minimum pour le texte, 3 pour les grands titres et les icônes.
- Vérifier chaque changement à 375 px de large.
- Les horaires et l'adresse restent visibles sans faire défiler la page.

## Contenu

- Tarifs, horaires, adresse et contacts : uniquement dans `src/lib/constants.ts`.
- Les tarifs et les textes sont validés par la gérante. Ne pas les reformuler sans demander.
- Un bouton dit ce qui se passe quand on clique.
