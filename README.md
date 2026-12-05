# JS Dottignies Coach Studio – V1 locale

## Tester
Extraire le ZIP. Ouvrir index.html dans Chrome ou Edge. Pour une expérience PWA complète, lancer `python -m http.server 8000` dans ce dossier puis visiter http://localhost:8000. La mise en ligne statique est possible via GitHub Pages (branche main, dossier racine). Aucun build ni dépendance externe.

## Ce qui fonctionne
Profils locaux, 11 catégories, sélection de thèmes, styles et niveau, séances de 90 minutes, bibliothèque de 36 exercices, animations SVG indicatives, notes, avis, historique, chronomètre, remplacement quand un autre exercice compatible existe, bilan de minutes travaillées. La sélection privilégie les favoris et évite les exercices de la dernière séance si possible. Les contraintes d'âge sont des choix pédagogiques initiaux et non une certification AWBB. Les coachs doivent adapter le contenu aux joueurs et aux règlements applicables.

## Limites de cette V1
Les profils ne sont pas des comptes sécurisés : toute personne utilisant le même navigateur peut les ouvrir. Les données restent dans le navigateur, sans synchronisation entre appareils, sans sauvegarde distante. Ne pas saisir de données sensibles. Le moteur est algorithmique, sans Gemini ; le champ consignes est un mémo. Les animations représentent des mouvements types, pas une simulation exhaustive de chaque exercice. Les effectifs et le matériel nécessitent une adaptation sur le terrain. Le niveau modifie les consignes générales. La bibliothèque est finie, donc aucune garantie d'unicité sur toute la saison. Les séances ne sont pas partagées entre coachs. La version club devra connecter une authentification, un stockage distant avec règles d'accès et une génération IA côté serveur. Le service worker requiert HTTPS ou localhost. Aucune infrastructure distante n'a été créée.
