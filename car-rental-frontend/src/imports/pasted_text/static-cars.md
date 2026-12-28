IMPORTANT:
Les véhicules ne doivent PAS être gérés comme un CRUD dans le Dashboard.
Le catalogue des véhicules est STATIC et doit être défini UNE SEULE FOIS dans le code.
Il ne faut PAS créer une table "vehicles" dans la base de données et il ne faut PAS ajouter/modifier/supprimer les voitures depuis le Dashboard.

==================================================
1. CATALOGUE FIXE DES VOITURES
==================================================

Créer une liste statique de véhicules dans le code de l'application.

Cette liste doit contenir environ 10 à 12 voitures adaptées au marché marocain de la location de voitures.

Utiliser principalement des modèles très courants et demandés au Maroc, par exemple:

1. Dacia Logan
2. Dacia Sandero
3. Dacia Duster
4. Renault Clio 5
5. Renault Express
6. Peugeot 208
7. Peugeot 301
8. Citroën C3
9. Hyundai Tucson
10. Kia Sportage
11. Volkswagen Golf
12. Toyota Corolla

IMPORTANT:
Ce ne sont pas des données créées par l'admin.
Ce sont des données statiques intégrées au projet.

Chaque voiture doit avoir:

- id
- marque
- modèle
- nom complet
- année
- carburant
- transmission
- nombre de places
- nombre de bagages
- prix de location par jour en DH
- description courte
- description détaillée
- caractéristiques
- liste d'images
- éventuellement une catégorie (Économique, Compacte, SUV, Berline, Premium)

Utiliser des prix réalistes pour le marché marocain de location.
Ne pas copier aveuglément le prix d'un seul site.
Les prix doivent être cohérents avec la catégorie du véhicule.

==================================================
2. IMAGES DES VOITURES
==================================================

Chaque véhicule doit avoir ses propres images correspondant exactement au modèle.

Ne pas utiliser une image BMW pour une autre voiture.
Ne pas utiliser des images génériques qui ne correspondent pas au modèle.

Chaque voiture doit avoir plusieurs images afin de conserver le système de carousel déjà présent dans l'application.

Le carousel doit fonctionner comme actuellement:

< image précédente | image principale | image suivante >

avec les indicateurs en bas.

==================================================
3. PAGE "VOITURES"
==================================================

La page /cars (Voitures) doit afficher automatiquement tous les véhicules du catalogue statique.

Ne pas créer les voitures depuis le Dashboard.

Conserver le design actuel des cards.

Chaque card doit afficher:

- image
- marque + modèle
- année
- carburant
- transmission
- nombre de places
- prix en DH/jour
- bouton "Détails"
- bouton "Louer"

Les informations doivent provenir du même catalogue statique.

Ne pas dupliquer manuellement les informations dans plusieurs composants.

==================================================
4. PAGE DETAILS D'UNE VOITURE
==================================================

La page de détails /cars/:id doit utiliser le même objet véhicule du catalogue statique.

Afficher:

- nom du véhicule
- image principale
- galerie photos
- année
- carburant
- transmission
- places
- bagages
- kilométrage si nécessaire
- prix/jour
- caractéristiques techniques
- description
- confort
- sécurité
- bouton "Réserver ce véhicule"

Ne pas créer une deuxième source de données.

==================================================
5. "VOITURES POPULAIRES"
==================================================

La section "Voitures populaires" doit utiliser EXACTEMENT le même catalogue statique que la page "Voitures".

NE PAS créer une deuxième liste de voitures.

La différence est seulement dans la sélection.

Les voitures populaires doivent correspondre aux voitures les plus demandées/louées.

Si le système de réservation contient déjà des données permettant de compter les réservations, utiliser ces données pour déterminer automatiquement les voitures populaires.

Exemple:

Dacia Logan → 20 réservations
Renault Clio 5 → 17 réservations
Peugeot 208 → 14 réservations

Alors ces voitures apparaissent dans "Voitures populaires".

Si aucune donnée de réservation n'est encore disponible pour calculer les statistiques, utiliser une valeur/order statique initiale afin que la section fonctionne correctement.

IMPORTANT:
"Voitures populaires" ne doit jamais devenir une liste indépendante.

==================================================
6. DASHBOARD → VEHICULES
==================================================

Le menu "Véhicules" du Dashboard ne doit PAS être un CRUD.

Supprimer:

- Ajouter une voiture
- Modifier
- Supprimer

Il n'y a PAS besoin de gérer le catalogue depuis le Dashboard.

Le catalogue est fixe dans le code.

À la place, transformer cette page en:

"Liste des véhicules"

Elle sert uniquement à visualiser les véhicules de l'agence et leur état actuel.

Afficher par exemple:

-----------------------------------------
Véhicule        Catégorie      Statut
-----------------------------------------
Dacia Logan     Économique     Disponible
Renault Clio 5 Compacte       Réservée
Dacia Duster    SUV            Disponible
Peugeot 208     Compacte       Disponible
-----------------------------------------

Les statuts doivent être:

🟢 Disponible
🔴 Réservée

Le statut doit dépendre des réservations existantes.

IMPORTANT:
La voiture elle-même est STATIC.
Seul son statut peut être déterminé à partir des réservations.

==================================================
7. RELATION AVEC LES RESERVATIONS
==================================================

NE PAS mettre les informations permanentes des voitures dans la base de données.

La réservation peut continuer à utiliser:

- reservation_id
- customer_id / customer information
- car_id
- pickup date
- return date
- status
- price
etc.

Le "car_id" doit simplement correspondre à l'id du véhicule dans le catalogue statique.

Exemple:

Reservation:
car_id = 3

Cela signifie que la réservation concerne:

Dacia Duster (id = 3)

Ne pas créer une table "vehicles" uniquement pour cela.

==================================================
8. ETAT DES VEHICULES
==================================================

Lorsqu'une réservation active concerne une voiture:

La voiture doit apparaître:

"Réservée"

Lorsqu'il n'existe plus de réservation active pour cette voiture:

"Disponible"

Ne pas modifier manuellement le catalogue statique.

==================================================
9. DESIGN
==================================================

Conserver le design actuel du projet.

Ne pas refaire complètement l'interface.

Conserver:

- navbar
- sidebar
- cards
- couleurs
- boutons
- carousel
- responsive design
- typography
- structure générale

Améliorer uniquement ce qui est nécessaire pour intégrer le nouveau système.

==================================================
10. ORDRE DES VOITURES
==================================================

Dans la page "Voitures", afficher les véhicules dans un ordre logique.

Commencer par les véhicules les plus courants et accessibles au Maroc.

Exemple:

Dacia Logan
Dacia Sandero
Renault Clio 5
Peugeot 208
Peugeot 301
Dacia Duster
Citroën C3
Renault Express
Hyundai Tucson
Kia Sportage
Volkswagen Golf
Toyota Corolla

==================================================
11. IMPORTANT - NE PAS CASSER L'APPLICATION
==================================================

Avant de modifier le code:

- analyser la structure actuelle du projet
- identifier le framework utilisé
- identifier les composants existants
- identifier le système actuel de réservation
- identifier les routes
- identifier les données déjà utilisées

Ne pas supprimer les fonctionnalités existantes.

Ne pas modifier inutilement la base de données.

Ne pas créer de nouveaux systèmes qui remplacent le système de réservation existant.

Le résultat doit être intégré au projet actuel.

==================================================
OBJECTIF FINAL
==================================================

Je veux obtenir cette architecture:

STATIC CAR CATALOG
        ↓
     /cars
        ↓
  Car Details
        ↓
   Reservation
        ↓
   Database

Et:

STATIC CAR CATALOG
        ↓
Voitures populaires
        ↑
  Reservation statistics

Et:

STATIC CAR CATALOG
        ↓
Dashboard → Véhicules
        ↓
Visualisation uniquement
        ↓
Disponible / Réservée

Donc:

❌ Pas de CRUD pour les voitures
❌ Pas de "Ajouter une voiture"
❌ Pas de "Modifier"
❌ Pas de "Supprimer"
❌ Pas de table vehicles obligatoire

✅ Catalogue statique
✅ Environ 10-12 voitures
✅ Informations réalistes pour le marché marocain
✅ Images correspondant aux vrais modèles
✅ Même catalogue utilisé partout
✅ Voitures populaires basées sur les réservations si possible
✅ Dashboard uniquement pour visualiser l'état des voitures
✅ Réservations toujours enregistrées dans la base de données