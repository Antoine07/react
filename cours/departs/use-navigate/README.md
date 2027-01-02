# useNavigate · Supprimer un produit

Décompressez l’archive puis ouvrez `index.html` dans un navigateur. La simulation fonctionne hors ligne. Elle ne modifie aucune donnée réelle.

Cochez « Simuler un refus du serveur », puis cliquez sur « Supprimer le produit ». La fiche reste ouverte. Décochez la case et réessayez. Après la confirmation, la liste apparaît. Utilisez « Recommencer la simulation » pour retrouver la fiche.

Lisez `handleDelete` dans `main.jsx`. Après le clic, `setTimeout` attend deux secondes avant de simuler la réponse. En cas de refus, `return` interrompt la fonction avant l’appel à `navigate`. L’historique de TanStack Router reste en mémoire. La route actuelle apparaît donc dans le bandeau de la page.

Le fichier HTML contient déjà le JavaScript compilé et les styles. Les fichiers JSX et CSS sont fournis pour étudier le code.
