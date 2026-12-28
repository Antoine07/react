# Exercice 32 · Vérifier que le sixième clic est impossible

Fichiers de travail · `exercices/32/counter.test.jsx` · `exercices/32/Counter.jsx`

Un étudiant qui a déjà cinq validations ne doit pas pouvoir en demander une sixième. Un test doit protéger ce comportement.

**Objectif** — Vérifier à la fois l’état d’un bouton et les appels qu’un clic peut déclencher.

**Départ** — `counter.test.jsx` contient un test qui clique sur « Valider pour Ada » à 4 / 5. Les imports et le nettoyage sont prêts. `Counter.jsx` contient le composant testé.

1. Ajoutez un test distinct pour Ada à 5 / 5. Vérifiez le bouton puis simulez un clic et contrôlez si la fonction de validation a été appelée.
2. Lancez les deux tests avec la commande fournie.
3. Changez temporairement `value >= 5` en `value > 5` dans le composant. Relancez les tests, puis restaurez la condition et recommencez.

**Vérification** — À 4 / 5, un clic déclenche un appel. À 5 / 5, le bouton est désactivé et aucun appel ne doit partir. Le changement de seuil fait échouer le nouveau test.

**À rendre** — Le second test et le message observé lors de l’échec volontaire. Pourquoi faut-il aussi contrôler la limite sur le serveur ?

```bash
docker compose exec sandbox npm test -- exercices/32
```

## Indices

1. Quelle fonction de test permet de compter les appels ?
2. Comment retrouver le bouton à partir du texte accessible à l’utilisateur ?
