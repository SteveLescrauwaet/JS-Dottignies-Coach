const THEMES=['Échauffement','Maniement du ballon','Dribble','Passes','Shoot','Lay-up','Défense individuelle','Défense de zone','Attaque placée','Contre-attaque','Rentrée de jeu','Rebond','Pick and roll','Démarquage','Jeu sans ballon','1 contre 1','2 contre 2','3 contre 3','5 contre 5','Transition défensive','Coordination','Condition physique','Lancers francs','Prise de décision'];
const STYLES=['Ludique','Technique','Physique','Réflexion','Compétition','Tactique'];
const TEAMS=['U6','U8','U10','U12','U14','U16','U18','U21','Senior P4','Senior P3','Senior P2'];
// title, theme, movement, setup, instructions, correction, min age, style
const RAW=[
['Les feux tricolores',0,'dribble','Un ballon par joueur, espace délimité.','Vert : avancer en dribblant. Orange : ralentir. Rouge : arrêt équilibré.','Regarder devant soi, ne pas courir dans les autres.',6,0],
['Le miroir',0,'defense','Par deux, sans contact.','Un joueur guide par petits déplacements, son partenaire imite. Changer les rôles.','Appuis souples et espace de sécurité.',6,0],
['Le tour du monde',1,'handle','Un ballon par joueur.','Faire circuler le ballon autour de la taille, des jambes puis en huit. Alterner les sens.','Garder le ballon proche du corps.',6,1],
['Les portes colorées',2,'dribble','Plots formant des portes espacées.','Traverser les portes en dribble, changer de main à chaque porte.','Lever la tête avant de changer de direction.',6,0],
['Slalom et accélération',2,'dribble','Trois plots par couloir.','Dribbler entre les plots puis accélérer sur quelques mètres. Revenir par le côté.','Pousser le ballon latéralement, contrôler les appuis.',8,2],
['Passe et suis',3,'pass','Trois files en triangle, un ballon.','Passer au joueur suivant puis suivre sa passe. Inverser le sens.','Montrer les mains et viser la poitrine.',6,1],
['Passe avec choix',3,'choice','Un passeur, deux partenaires, un défenseur passif.','Choisir le partenaire libre, puis prendre sa place.','Observer avant la réception.',10,3],
['Tir près du panier',4,'shoot','Petits groupes sous un panier adapté.','Tirer de près après réception, récupérer son ballon puis tourner.','Équilibre, coude dirigé vers le panier, finition souple.',6,1],
['Cinq spots',4,'shoot','Cinq positions à distance adaptée.','Tirer depuis un spot, récupérer puis changer de position.','Ne pas augmenter la distance au détriment de la technique.',10,4],
['Réception et tir',4,'passShoot','Deux files, une au passage et une au tir.','Passer à un joueur en déplacement, réception équilibrée puis tir.','Préparer les mains et les pieds.',10,1],
['Double pas progressif',5,'layup','Une file sur chaque côté du panier.','Commencer sans ballon, puis avec ballon : deux appuis et finition. Alterner les côtés.','Respecter les appuis et utiliser la main extérieure.',8,1],
['Le miroir défensif',6,'defense','Deux joueurs face à face dans un couloir.','L’attaquant se déplace latéralement, le défenseur reste devant sans contact.','Ne pas croiser les pieds.',8,2],
['Fermer le tir',6,'closeout','Un attaquant à l’aile, un défenseur dans la raquette.','Sur réception, le défenseur approche vite puis freine et conteste sans contact.','Petits pas à l’approche, ne pas sauter sur le tireur.',12,1],
['Zone : déplacement collectif',7,'zone','Trois attaquants extérieurs et deux défenseurs pour un atelier réduit.','Faire circuler le ballon, les défenseurs coulissent ensemble et protègent l’espace intérieur.','Communiquer et ne pas suivre tous le ballon.',14,5],
['Passe et coupe',8,'cut','Trois attaquants espacés sur demi-terrain.','Passer à l’aile, couper vers le panier puis ressortir à l’opposé.','Libérer l’espace et ne pas rester immobile.',10,5],
['Écran et ouverture',8,'screen','Deux attaquants et un défenseur.','Poser un écran immobile, laisser passer le porteur puis ouvrir vers le panier.','Écran légal, contact évité, bon timing.',14,5],
['Deux contre un rapide',9,'choice','Deux attaquants et un défenseur, départ éloigné du panier.','Avancer en largeur, fixer le défenseur puis passer ou finir selon sa position.','Ne pas passer trop tôt, garder les couloirs.',10,3],
['Relance et couloirs',9,'passShoot','Un relanceur et deux coureurs.','Relancer vers un côté, courir dans les couloirs, finir près du panier.','Passes devant le partenaire, pas de collision.',10,2],
['Remise en jeu : coupe',10,'inbound','Un passeur derrière la ligne de fond, deux receveurs.','Un receveur coupe vers le panier, l’autre ouvre une solution extérieure.','Ne pas bouger avant le signal du passeur.',10,5],
['Rebond et protection',11,'rebound','Deux joueurs près du panier et un tireur.','Au tir, identifier le ballon, se placer entre adversaire et panier, capter puis protéger.','Pas de poussée, réception stable.',10,1],
['Pick and roll guidé',12,'screen','Deux attaquants, un défenseur passif.','Écran immobile, dribble autour de l’écran, ouverture du poseur vers le panier.','Lire le défenseur avant la passe.',14,5],
['Coupe en V',13,'cut','Un passeur et un receveur à l’aile.','S’approcher du panier puis changer de direction pour recevoir.','Changement de vitesse net.',10,1],
['Passer et remplacer',14,'cut','Trois joueurs autour de la raquette.','Après chaque passe, couper et remplacer la place libre.','Garder des distances entre partenaires.',10,5],
['Duel du couloir',15,'choice','Un attaquant et un défenseur.','Au signal, tenter de dépasser le défenseur et finir au panier.','Changer de rythme, défendre sans les mains.',8,4],
['Deux contre deux : espace',16,'screen','Deux attaquants et deux défenseurs.','Jouer en conservant de l’espace, utiliser une coupe ou un écran si adapté à l’âge.','Éviter de se rapprocher inutilement.',10,3],
['Trois contre trois : passe et coupe',17,'cut','Deux équipes de trois, demi-terrain.','Marquer après une passe et un déplacement. Rotation des équipes après quelques possessions.','Tous les joueurs participent.',10,4],
['Cinq contre cinq à thème',18,'zone','Deux équipes de cinq, si effectif suffisant.','Jouer avec une consigne liée au thème principal, puis jouer librement.','Arrêter brièvement pour corriger une seule priorité.',14,4],
['Repli après tir',19,'transition','Deux attaquants et deux défenseurs.','Après le tir, changer de rôle rapidement et protéger le panier opposé.','Identifier ballon et panier à défendre.',12,2],
['Parcours des appuis',20,'dribble','Plots espacés, sans ballon au départ.','Alterner pas latéraux, petits sauts bas et course légère.','Réception souple, rythme adapté.',6,0],
['Relais courts',21,'transition','Deux couloirs libres, petits groupes.','Courir sur une courte distance, revenir en marchant puis passer le relais.','Prévoir des récupérations, arrêter en cas de douleur.',10,2],
['Routine de lancer franc',22,'shoot','Un ballon et un panier par groupe.','Respirer, choisir une routine, tirer, puis passer au suivant.','Conserver la même routine sans forcer.',10,1],
['Lire le défenseur',23,'choice','Deux attaquants et un défenseur.','Le défenseur ferme une option ; le porteur choisit passe ou pénétration.','Regarder le défenseur et non seulement le ballon.',10,3],
['Ballon au trésor',1,'handle','Ballons et plots, sans opposition physique.','Transporter le ballon en dribble ou en marchant selon le niveau, puis revenir.','Encourager le contrôle plutôt que la vitesse.',6,0],
['Passe aux portes',3,'pass','Paires et portes en plots.','Passer à travers une porte, se déplacer vers la suivante.','Recevoir avec deux mains.',6,0],
['Chasse aux paniers',4,'shoot','Petits groupes, paniers adaptés.','Chaque joueur tire de près et rapporte un point collectif si réussi.','Respecter la file et le rebond.',6,0],
['Retour au calme',0,'handle','En cercle avec un ballon par groupe.','Marcher lentement, respirer, faire quelques passes souples et partager une réussite.','Hydratation et retour progressif au calme.',6,0]
];
const DRILLS=RAW.map((r,i)=>({id:i,title:r[0],theme:THEMES[r[1]],motion:r[2],setup:r[3],instruction:r[4],correction:r[5],age:r[6],style:STYLES[r[7]]}));
if(typeof module!=='undefined')module.exports={DRILLS,THEMES,STYLES,TEAMS};
