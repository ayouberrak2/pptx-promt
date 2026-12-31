# Prompt & Context Engineering

Présentation de 13 diapositives en français sur les bonnes pratiques d’utilisation des grands modèles de langage.

- [Version HTML autonome](Prompt-Context.html) avec les notes pour l’oral et les références. Ouvrir ce fichier dans un navigateur, sans installation.
- [Version PDF](Prompt-Context.pdf) pour la projection ou l’impression.

## Plan

Les diapositives 2 à 7 expliquent le Prompt Engineering, les éléments d’un prompt, les quatre techniques de formulation et les paramètres de génération. Les diapositives 8 à 12 définissent le Context Engineering, le comparent au Prompt Engineering et détaillent les sources du contexte, leur gestion et la fenêtre de contexte. La dernière diapositive récapitule les bonnes pratiques.

## Utilisation

| Commande | Action |
| --- | --- |
| ← et → | Changer de diapositive |
| Début et Fin | Accéder à la première ou à la dernière diapositive |
| P | Afficher le plan |
| N | Consulter les notes et les références |
| F | Passer en plein écran si le navigateur le permet |
| Échap | Fermer le panneau ou quitter le plein écran |

Sur téléphone, balayer horizontalement pour changer de diapositive. Les vues longues défilent verticalement. Les notes apparaissent sur l’écran de la présentation.

La diapositive 4 permet de copier un exemple de prompt. Les diapositives 7 et 12 contiennent des simulations pédagogiques locales. Les probabilités et les budgets de tokens sont donnés à titre d’illustration.

## Modification

Modifier le contenu dans [index.html](index.html), la mise en page dans [styles.css](styles.css) et les notes ou les interactions dans [presentation.js](presentation.js). Les polices et leurs licences sont incluses dans [assets](assets).

Pour reconstruire le fichier autonome, lancer `node export.mjs`. Pour obtenir le PDF, imprimer la présentation depuis Chrome avec les arrière-plans activés, sans marges ni en-têtes.
