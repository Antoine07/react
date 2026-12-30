# Exercice 10 · Protéger la page du profil

Migrez le client HTTP et les composants du tableau de bord vers TypeScript strict. Ajoutez au menu une page privée /profile qui affiche l’e-mail vérifié avec Zod. Conservez le renouvellement automatique du JWT.

**Essai** — Avec demo@example.com et Demo123456!, ouvrez le profil, attendez plus de 30 secondes et rechargez la page. L’e-mail reste visible. Après déconnexion, l’adresse directe renvoie au formulaire. Une panne affiche une erreur distincte.
