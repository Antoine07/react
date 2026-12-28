## Fiche de révision · La qualité
- Vérifiez les règles pures et les actions accessibles de l’interface.
- Attendez les résultats asynchrones observables.
- Complétez les simulations par une recette réelle au clavier.
- Reproduisez le projet avec son fichier de verrouillage et son README.

**À l’oral** — Quelle régression détecte votre test préféré ? Que faudrait-il encore vérifier avant un usage réel ?
? Comment cibler le bouton de Lin dans un test ?
Par son ordre dans la liste|Par sa couleur|*Par son rôle et son nom accessible|Par une classe générée
Le rôle et le nom correspondent à la manière dont le bouton est présenté à l’utilisateur.
? Quelle méthode attend l’apparition d’un texte ?
*findByText|getByText|queryByText|JSON.stringify
findByText fournit une promesse à attendre. Les deux autres requêtes sont synchrones.
? À quoi sert vi.fn() dans le test de la carte ?
Compiler le JSX|*Observer les appels à une fonction|Lancer le serveur|Créer une route
La fonction espionne permet de compter les appels et de contrôler les arguments.
? Quel point faut-il vérifier dans un vrai navigateur, même si les tests jsdom passent ?
La présence du bouton dans le DOM|La réponse du reducer|Le nombre d’appels simulés|*La lisibilité à un zoom de 200 % dans le navigateur
Un DOM simulé ne garantit pas la mise en page effective. Faites aussi une recette visuelle.
? Que produit npm run build dans le projet ?
Un serveur de comptes permanent|Un résultat de soutenance|*Les fichiers client compilés dans dist|Un jeu de données réel
La construction prépare le client. Le serveur du TP est fourni séparément par la configuration Vite.
