# V-HAR: Video Human Activity Recognition

**V-HAR** est une plateforme d'analyse vidéo intelligente conçue pour la reconnaissance de l'activité humaine (Human Activity Recognition - HAR). Ce projet exploite la puissance du modèle **Gemini** de Google et s'appuie sur le dataset **Kinetics-400** pour classifier les actions humaines en temps réel à partir d'un flux vidéo.

Cette application a été développée dans le cadre du module de Traitement Vidéo du Master IT à l'UM5 - FS, supervisé par le **Pr. Soufiana Mekouar** pour l'année universitaire 2025/2026.

## Membres de l'équipe

*   **EL GHIOUAN Ansam**
*   **BENCHERAIK Abdessamad**
*   **EL GHIOUAN Israe**
*   **MAGHNOUJ Ayoub**

## Fonctionnalités

*   **Analyse Temporelle :** Décomposition chronologique d'une vidéo en segments d'actions distincts.
*   **Classification d'Actions :** Identification des actions humaines basée sur les catégories du dataset Kinetics-400.
*   **Interface Intuitive :** Une interface utilisateur moderne pour téléverser des vidéos et visualiser les résultats de l'analyse.
*   **Visualisation des Données :** Graphiques et listes détaillées pour interpréter les prédictions du modèle.

## Déploiement Local

Suivez ces étapes pour lancer l'application sur votre machine locale.

### Prérequis

*   **Node.js** (version 18.0 ou supérieure)
*   **npm** (généralement inclus avec Node.js)

### Installation

1.  **Cloner le dépôt**
    ```bash
    # (Si vous clonez depuis GitHub)
    git clone <URL_DU_REPO>
    cd <NOM_DU_DOSSIER>
    ```

2.  **Installer les dépendances**
    Exécutez la commande suivante à la racine du projet pour installer les paquets nécessaires :
    ```bash
    npm install
    ```

3.  **Configurer la clé d'API Gemini**

    Pour que l'application puisse communiquer avec le modèle Gemini, une clé d'API est nécessaire.

    a. **Obtenir une clé d'API :**
    Rendez-vous sur [Google AI for Developers](https://makersuite.google.com/app/apikey) pour générer votre propre clé d'API gratuite.

    b. **Configurer le fichier d'environnement :**
    Créez un fichier nommé `.env.local` à la racine du projet et ajoutez-y votre clé d'API comme suit :
    ```
    API_KEY=VOTRE_CLE_API_GEMINI
    ```
    Remplacez `VOTRE_CLE_API_GEMINI` par la clé que vous avez obtenue.

4.  **Lancer l'application**
    Une fois la configuration terminée, lancez le serveur de développement :
    ```bash
    npm run dev
    ```
    L'application sera alors accessible à l'adresse `http://localhost:5173` (ou un autre port s'il est déjà utilisé).