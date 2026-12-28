# Atelier 24 · Enregistrer une validation sur le serveur

Fichier de travail · `exercices/24/App.jsx`

Le formateur valide un exercice, se déconnecte et découvre que le point a disparu à sa prochaine connexion. La progression doit être conservée par le serveur local.

**Objectif** — Enregistrer un changement distant et traiter une réponse incertaine sans compter deux fois le même clic.

**Départ** — La connexion et la lecture fonctionnent déjà. `validateExercise` ne change que la copie locale. L’API accepte `POST /api/eleves/:id/validation` avec le jeton de session et renvoie la fiche mise à jour. `:id` désigne l’étudiant. Les comptes `prof` et `visiteur` utilisent `atelier`.

1. Envoyez une seule validation par clic et empêchez tout nouvel envoi pendant l’attente.
2. Après confirmation, mettez d’accord la carte, la fiche et le bilan. Si la réponse se perd, proposez une relecture avant tout nouvel envoi.
3. Vérifiez que le visiteur ne voit aucune progression et que la déconnexion ferme l’accès à la liste.

**Vérification** — Connectez-vous comme `prof`. Notez la progression de Lin et le total. Si Lin est déjà à 5, choisissez une fiche sous le plafond. Si les deux scores sont à 5, la commande `docker compose restart sandbox` réinitialise les données fictives de toute la sandbox et ferme les sessions. Validez une fois, déconnectez-vous puis reconnectez-vous sans redémarrer le serveur. Les deux valeurs doivent avoir augmenté d’un point. Avec les données initiales, Lin passe de 0 à 1 et le total de 2 à 3.

**À rendre** — Le gestionnaire et un relevé des méthodes, chemins et statuts HTTP, sans jeton. Pourquoi relire après une réponse perdue ?

## Indices

1. Quel préfixe la fonction `http` ajoute-t-elle déjà au chemin ?
2. Quelle réponse permet de connaître la progression effectivement enregistrée ?
