<img src="app/icon.svg" width="46" alt="Atelier Mac" />

# Atelier Mac

Configurateur indépendant en français, réalisé avec Next.js. Les prix sont fictifs et aucun achat n’est proposé.

Ce dépôt public temporaire sert à tester le déploiement depuis GitHub dans Ploydok.

## Installation

Sélectionner le [Dockerfile](Dockerfile) à la racine, le port `8080` et le contrôle de santé `/`. Définir `CATALOG_ORIGIN` et `QUOTE_ORIGIN` à l’exécution avec les origines respectives de l’API Python et de l’API Hono. Les URL restent côté serveur.

## Utilisation

La [page](app/page.tsx) affiche les options du catalogue et le devis initial. Changer la taille, la finition, la mémoire et le stockage, puis ouvrir le récapitulatif pour télécharger l’estimation.

## Vérification

`bun install --frozen-lockfile --ignore-scripts`, puis `bunx --no-install tsc --noEmit`. Une fois le site déployé, vérifier le changement de prix et le téléchargement sur ordinateur et sur mobile.

Aucun workflow de CI n’est configuré dans ce dépôt.
