# Exercice 26A · Annuler une recherche de villes

Fichier de travail · `exercices/26A/main.jsx`

Le champ affiche les villes dont le nom commence par le texte saisi. Le serveur répond volontairement plus lentement pour « L » que pour « Lyon ».

**Observer.** Tapez « L », puis terminez rapidement « Lyon ». Attendez deux secondes. Pourquoi Lille réapparaît-elle ?

**Extraire.** Créez un Hook `useCities(query)`. Déplacez-y l’état de la liste et l’effet. Dans `App`, gardez la saisie et récupérez les résultats avec `const cities = useCities(query)`.

**Annuler.** Pour chaque recherche, créez un `AbortController` dans l’effet. Passez son signal à `fetchCities` et annulez la requête dans le nettoyage. Ignorez `AbortError` et signalez les autres erreurs dans la console. Si le champ est vide, effacez la liste sans envoyer de requête.

**Essai** — Retapez rapidement « Lyon ». Seule Lyon doit rester affichée. Dans l’onglet Réseau du navigateur, vérifiez que les requêtes encore en cours ont été annulées. Tapez « L » puis effacez-le aussitôt. La liste doit rester vide.
