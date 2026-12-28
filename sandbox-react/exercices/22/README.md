# Exercice 22 · Prédire la réponse du serveur

Fichier de travail · `exercices/22/reponses.md`

Le support reçoit deux signalements. Une personne ne peut pas se connecter, une autre se connecte mais ne peut pas consulter la liste. Faut-il leur proposer la même action ?

**Objectif** — Distinguer authentification et autorisation en lisant les réponses HTTP.

**Départ** — Les comptes fictifs `prof` et `visiteur` utilisent le code `atelier`. Seul `prof` peut lire la liste. Une connexion réussie renvoie 200 et un jeton valable cinq minutes. Une identité invalide ou expirée donne 401. Un compte reconnu sans autorisation reçoit 403.

1. Prévoyez la réponse à une connexion de `prof` avec un mauvais code.
2. Prévoyez la réponse à une connexion de `visiteur` avec le bon code.
3. Ce visiteur demande aussitôt la liste. Prévoyez la réponse à cette autre requête.
4. Un professeur s’est connecté correctement. Il demande la liste six minutes plus tard avec le jeton reçu à la connexion.

**Vérification** — Relisez chaque ligne du tableau. Pour une connexion, vérifiez l’identité. Pour une lecture, vérifiez la durée de validité du jeton et le droit d’accès. Comparez vos prévisions en binôme sans utiliser de jeton réel.

**À rendre** — Quatre lignes dans `reponses.md`. Indiquez l’opération, le code attendu et l’action à proposer. Expliquez les deux réponses du visiteur.
