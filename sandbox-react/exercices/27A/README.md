# Exercice 27A · Piloter trois LED

Fichier de travail · `exercices/27A/main.jsx`

Créez un panneau avec trois LED. Une seule est allumée à la fois. Au départ, c’est la rouge.

« Suivant » passe du rouge au jaune, puis au vert, puis revient au rouge. « Précédent » parcourt les couleurs en sens inverse. « Réinitialiser » rallume la rouge.

Gérez les trois actions avec `useReducer`. Affichez aussi le nom de la couleur active.

**Essai** — Au départ, cliquez deux fois sur « Précédent ». Vous devez voir le vert, puis le jaune. Réinitialisez le panneau, puis cliquez sur « Suivant ». La LED jaune s’allume.
