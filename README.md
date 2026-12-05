# JS Dottignies Coach V4

Déploiement : décompresser puis importer les fichiers à la racine du dépôt GitHub existant. Ouvrir le site HTTPS GitHub Pages après déploiement. Ne pas ouvrir index.html directement pour tester Gemini (CORS).

Prérequis Supabase : script SQL déjà installé, Edge Function generate-training déployée, secret GEMINI_API_KEY enregistré, compte Auth créé et confirmé. Désactiver les inscriptions publiques dans Authentication si les comptes sont créés par le club. La clé publique est intégrée dans cloud.js ; aucune clé secrète n'est fournie au navigateur.

La connexion crée le profil coach si nécessaire. Les séances sont envoyées vers Gemini et enregistrées sur Supabase en cliquant Enregistrer. Les exercices générés, avis et notes sont sauvegardés dans les tables existantes. En cas d'erreur IA, une confirmation permet d'utiliser la bibliothèque V3. Les données V1-V3 locales ne sont pas migrées. Le remplacement individuel des exercices IA n'est pas encore implémenté. Le nombre de paniers n'est pas sauvegardé dans le schéma actuel (2 affichés lors de la réouverture). La consultation hors ligne authentifiée n'est pas garantie. Les limites d'usage IA côté serveur restent à implémenter avant diffusion au club. Les animations IA sont contrôlées structurellement côté client mais doivent être relues par un coach.

Test : se connecter avec le compte confirmé, choisir U18 / Fort / 10 joueurs / Pick and roll, générer, vérifier le label Généré par Gemini, ouvrir les animations, enregistrer, se déconnecter et revenir dans l'historique. En cas d'erreur, vérifier Logs de generate-training et le modèle GEMINI_MODEL. Ne pas transmettre de mot de passe ni de clé secrète.

V5 : tableau tactique par action, identifiants Gemini conservés, départs pointillés, flèches distinctes, animation sur demande et durée de trame. Aucun changement SQL ni Edge Function. Les données Gemini existantes ne sont pas corrigées automatiquement.

## V6 — lecteur de démonstrations tactiques
- Lecture continue, mise en pause, défilement, vitesse et chapitres.
- Joueurs illustrés orientés suivant le déplacement, couleurs attaque/défense, terrain proportionné, trajectoires et ballon synchronisé.
- Texte et narration française (voix de l'appareil si disponible, désactivée par défaut).
- Les scénarios locaux et Gemini sont conservés. Une simulation n'est pas une vidéo filmée : le contenu des scénarios reste à valider par le coach, notamment les trajectoires IA.
- Aucun changement des identifiants de connexion ni des tables Supabase.
- Tester le rendu dans le navigateur, puis les nouvelles séances IA. Les contrôles de rendu ont été effectués sur une page Chromium de test avec les 65 scénarios locaux et un scénario IA simulé ; pas d'appel réel à Gemini.
