# JS Dottignies Coach V4

Déploiement : décompresser puis importer les fichiers à la racine du dépôt GitHub existant. Ouvrir le site HTTPS GitHub Pages après déploiement. Ne pas ouvrir index.html directement pour tester Gemini (CORS).

Prérequis Supabase : script SQL déjà installé, Edge Function generate-training déployée, secret GEMINI_API_KEY enregistré, compte Auth créé et confirmé. Désactiver les inscriptions publiques dans Authentication si les comptes sont créés par le club. La clé publique est intégrée dans cloud.js ; aucune clé secrète n'est fournie au navigateur.

La connexion crée le profil coach si nécessaire. Les séances sont envoyées vers Gemini et enregistrées sur Supabase en cliquant Enregistrer. Les exercices générés, avis et notes sont sauvegardés dans les tables existantes. En cas d'erreur IA, une confirmation permet d'utiliser la bibliothèque V3. Les données V1-V3 locales ne sont pas migrées. Le remplacement individuel des exercices IA n'est pas encore implémenté. Le nombre de paniers n'est pas sauvegardé dans le schéma actuel (2 affichés lors de la réouverture). La consultation hors ligne authentifiée n'est pas garantie. Les limites d'usage IA côté serveur restent à implémenter avant diffusion au club. Les animations IA sont contrôlées structurellement côté client mais doivent être relues par un coach.

Test : se connecter avec le compte confirmé, choisir U18 / Fort / 10 joueurs / Pick and roll, générer, vérifier le label Généré par Gemini, ouvrir les animations, enregistrer, se déconnecter et revenir dans l'historique. En cas d'erreur, vérifier Logs de generate-training et le modèle GEMINI_MODEL. Ne pas transmettre de mot de passe ni de clé secrète.

V5 : tableau tactique par action, identifiants Gemini conservés, départs pointillés, flèches distinctes, animation sur demande et durée de trame. Aucun changement SQL ni Edge Function. Les données Gemini existantes ne sont pas corrigées automatiquement.
