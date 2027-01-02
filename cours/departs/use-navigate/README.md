# useNavigate · Supprimer un produit

Décompressez l’archive puis ouvrez `index.html` dans un navigateur. La simulation fonctionne hors ligne. Elle ne modifie aucune donnée réelle.

Cochez « Simuler un refus du serveur », puis cliquez sur « Supprimer le produit ». La fiche reste ouverte. Décochez la case et réessayez. Après la confirmation, la liste apparaît. Utilisez « Recommencer la simulation » pour retrouver la fiche.

Lisez `handleDelete` dans `main.jsx`. La fonction `deleteProduct` imite l’attente et la réponse du serveur. L’historique de TanStack Router reste en mémoire. La route actuelle apparaît donc dans le bandeau de la page.

Le fichier HTML contient déjà le JavaScript compilé et les styles. Les fichiers JSX et CSS sont fournis pour étudier le code.
