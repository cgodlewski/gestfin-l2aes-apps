# Applications interactives - Gestion financiere L2 AES

Mini-site statique pour publier les applications HTML du cours.

## Avertissement

Ces applications sont diffusees a des fins exclusivement pedagogiques dans le cadre du cours de Gestion financiere en L2 AES.

Les donnees, exemples, visualisations et parametres presentes sont des instantanes indicatifs ou des illustrations simplifiees. Ils peuvent etre incomplets, approximatifs ou non actualises.

Ces contenus ne constituent ni un conseil financier, ni une recommandation d'investissement, ni une information de marche en temps reel.

Contenu :
- `index.html` : page d'accueil avec liens vers les applications
- `gestfin_theorie-financiere_v2.html`
- `gestfin_financement_v2.html`
- `gestfin_investissement_v2.html`

Realise par C.J. Godlewski assiste par IA-LLM.


## Mise à jour du 28 novembre 2026

Site : https://cgodlewski.github.io/gestfin-l2aes-apps/
Dépôt : https://github.com/cgodlewski/gestfin-l2aes-apps (branche main, publication à la racine).

Avant modification, les cinq fichiers locaux correspondaient exactement au dépôt après normalisation des fins de ligne.

Le contenu du cours et les trois applications sont conservés. Corrections : calcul du TRI avec détection des flux non conventionnels, respect des flux nuls saisis, cas de variance minimale indéterminée et égalité TRI/coût du capital. Le simulateur TRI démarre avec les 6 000 k€ de l’exemple Ada. Ajouts : consignes facultatives courtes, retour à l’accueil, liens directs vers les rubriques et historique de navigation, quiz au clavier et menu mobile. Chart.js 4.5.1 est fourni dans assets avec sa licence ; les polices utilisent les alternatives locales du navigateur.

Le calculateur ne recherche pas les TRI des séries ayant plusieurs changements de signe : il affiche un tiret et demande une analyse distincte. Ce choix évite de présenter une racine isolée comme un taux unique.

Contrôle local : `node scripts/check_apps.cjs` depuis le dossier du projet parent. Tests numériques et de liens, plus vérifications dans le navigateur du flux nul, du cas indéterminé du portefeuille, du quiz au clavier et de l’affichage à 390 px. Ce contrôle ciblé ne constitue pas une revue exhaustive du contenu historique.

La source de publication est publish_apps ; les trois HTML et assets sont recopiés dans appli pour garder la copie de travail cohérente. Le module de rappel statistique dans appli ne fait pas partie du site publié.
