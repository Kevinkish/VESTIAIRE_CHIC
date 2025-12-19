Projet : Vestiaire Chic

Vestiaire Chic est une application web de e-commerce moderne, conçue pour une boutique de mode qui propose des vêtements et accessoires élégants. L'application offre une expérience utilisateur soignée pour les clients et un tableau de bord complet pour les administrateurs.

## Fonctionnalités

### 1. Interface Client (Boutique)

- **Page d'accueil** : Affiche une grille de tous les produits disponibles, invitant à la découverte.
- **Page de détail du produit** : Chaque produit dispose de sa propre page avec une galerie d'images, une description détaillée, le prix, et des options pour sélectionner la taille et la couleur.
- **Panier d'achat** : Un panier entièrement fonctionnel où les utilisateurs peuvent ajouter des produits, ajuster les quantités ou retirer des articles. Le total est mis à jour en temps réel.
- **Filtres de produits** : Sur la page d'accueil, des filtres permettent d'affiner la recherche par prix, couleur et taille.
- **Authentification** : Les utilisateurs peuvent créer un compte et se connecter, ce qui est nécessaire pour de futures fonctionnalités comme le suivi de commande.

### 2. Interface d'Administration

Un tableau de bord sécurisé, accessible uniquement aux utilisateurs avec le rôle "admin".

- **Gestion des commandes** : Visualisez toutes les commandes passées par les clients, avec leur statut (En attente, Expédiée, etc.), le montant et la date.
- **Gestion des produits** : Consultez la liste de tous les produits de la boutique, avec leur image, leur nom, leur prix et leur statut.
- **Gestion des catégories** : Affichez et gérez les différentes catégories de produits.

## Technologies Utilisées

Ce projet est construit avec une stack technique moderne, performante et maintenable.

- **Framework principal** : **Next.js 15** (avec l'App Router) pour le rendu côté serveur (SSR) et la génération de sites statiques (SSG), garantissant des performances optimales et un bon référencement.
- **Langage** : **TypeScript** pour un code plus sûr, plus robuste et plus facile à maintenir.
- **Base de données** : **Firebase Firestore** est utilisé comme base de données NoSQL en temps réel pour stocker et synchroniser toutes les données de l'application (produits, catégories, commandes, profils utilisateurs).
- **Authentification** : **Firebase Authentication** gère l'inscription et la connexion des utilisateurs de manière sécurisée, avec un système basé sur l'email et le mot de passe.
- **Styling** : **Tailwind CSS** pour un design rapide et sur mesure directement dans le balisage.
- **Composants d'interface** : **shadcn/ui**, une collection de composants réutilisables et accessibles (boutons, cartes, tableaux, etc.) construits sur Tailwind CSS.
- **Gestion d'état (Panier)** : **React Context API** combiné avec le hook `useReducer` pour une gestion d'état locale et efficace du panier d'achat.
- **Icônes** : **Lucide React** pour une bibliothèque d'icônes légères et cohérentes.
- **Déploiement** : Prêt à être déployé sur des plateformes comme **Firebase App Hosting** ou Vercel.

## Structure du Projet

Le projet suit une structure organisée et logique, typique d'une application Next.js moderne.

/
├── src/
│   ├── app/                    # Routes de l'application (App Router)
│   │   ├── (public)/           # Routes accessibles à tous
│   │   │   ├── cart/           # Page du panier
│   │   │   ├── products/[slug]/# Page de détail d'un produit
│   │   │   └── page.tsx        # Page d'accueil
│   │   ├── admin/              # Routes protégées du tableau de bord
│   │   │   ├── categories/
│   │   │   ├── orders/
│   │   │   └── products/
│   │   ├── login/              # Page de connexion
│   │   ├── signup/             # Page d'inscription
│   │   ├── seed/               # Page pour initialiser la base de données
│   │   ├── layout.tsx          # Layout principal de l'application
│   │   └── globals.css         # Styles globaux et variables de thème
│   │
│   ├── components/             # Composants React réutilisables
│   │   ├── ui/                 # Composants de base (shadcn/ui)
│   │   ├── footer.tsx
│   │   ├── header.tsx
│   │   ├── product-card.tsx
│   │   └── ...
│   │
│   ├── firebase/               # Configuration et hooks Firebase
│   │   ├── auth/use-user.tsx   # Hook pour obtenir l'utilisateur connecté
│   │   ├── firestore/          # Hooks pour interagir avec Firestore
│   │   ├── client-provider.tsx # Provider Firebase pour le côté client
│   │   ├── config.ts           # Fichier de configuration Firebase (À MODIFIER)
│   │   ├── index.ts            # Point d'entrée pour les modules Firebase
│   │   └── provider.tsx        # Provider React pour le contexte Firebase
│   │
│   ├── hooks/                  # Hooks React personnalisés
│   │   ├── use-cart.tsx        # Logique de gestion du panier
│   │   └── ...
│   │
│   └── lib/                    # Utilitaires, types et données
│       ├── data.ts             # Données de démonstration
│       ├── types.ts            # Définitions des types TypeScript
│       └── utils.ts            # Fonctions utilitaires (ex: cn)
│
├── docs/
│   └── backend.json            # Définition de la structure des données Firestore
│
├── firestore.rules             # Règles de sécurité pour la base de données Firestore
├── next.config.ts              # Configuration de Next.js
└── package.json                # Dépendances et scripts du projet

## Démarrage

1.  **Installer les dépendances** :
    npm install

2.  **Configurer Firebase** :
    - Créez un projet sur la console Firebase (https://console.firebase.google.com/).
    - Activez **Firestore Database** et **Firebase Authentication** (avec le fournisseur Email/Mot de passe).
    - Dans les paramètres de votre projet, créez une application web et copiez l'objet de configuration `firebaseConfig`.
    - Collez cet objet dans `src/firebase/config.ts`.

3.  **Lancer le serveur de développement** :
    npm run dev
    
    4.  **Peupler la base de données** :
        - Une fois l'application lancée, visitez la page `/seed`.
            - Cliquez sur le bouton pour ajouter les produits, catégories et commandes de démonstration à votre base de données Firestore.

## Modélisation des Données

Ce tableau décrit la structure des collections principales dans la base de données Firestore.

| Champ de données  | Format/Type       | Description                                                 | Entité        |
|-------------------|-------------------|-------------------------------------------------------------|---------------|
| **Produit**       |                   |                                                             |               |
| `id`              | string            | Identifiant unique du produit (généralement le slug)        | `Product`     |
| `name`            | string            | Nom du produit affiché dans la boutique                     | `Product`     |
| `slug`            | string            | Version du nom optimisée pour les URL                       | `Product`     |
| `description`     | string            | Description détaillée du produit                            | `Product`     |
| `price`           | number            | Prix du produit                                             | `Product`     |
| `images`          | array (of object) | Liste des images du produit (URL, alt, etc.)                | `Product`     |
| `sizes`           | array (of string) | Tailles disponibles pour le produit (ex: "S", "M")          | `Product`     |
| `colors`          | array (of string) | Couleurs disponibles pour le produit (ex: "Noir")           | `Product`     |
| `category`        | string            | Nom de la catégorie à laquelle le produit est associé       | `Product`     |
|                   |                   |                                                             |               |
| **Catégorie**     |                   |                                                             |               |
| `id`              | string            | Identifiant unique de la catégorie                          | `Category`    |
| `name`            | string            | Nom de la catégorie (ex: "Robes")                           | `Category`    |
| `slug`            | string            | Version du nom optimisée pour les URL                       | `Category`    |
|                   |                   |                                                             |               |
| **Commande**      |                   |                                                             |               |
| `id`              | string            | Identifiant unique de la commande (ex: "ORD-001")           | `Order`       |
| `customerName`    | string            | Nom du client qui a passé la commande                       | `Order`       |
| `total`           | number            | Montant total de la commande                                | `Order`       |
| `status`          | string            | Statut actuel de la commande (En attente, Expédiée, etc.)   | `Order`       |
| `date`            | string (date)     | Date à laquelle la commande a été passée                    | `Order`       |
| `items`           | integer           | Nombre d'articles dans la commande                          | `Order`       |
|                   |                   |                                                             |               |
| **Profil Utilisateur**|               |                                                             |               |
| `uid`             | string            | Identifiant unique de l'utilisateur (fourni par Firebase Auth)| `UserProfile` |
| `email`           | string (email)    | Adresse email de l'utilisateur                              | `UserProfile` |
| `name`            | string            | Nom de l'utilisateur                                        | `UserProfile` |
| `role`            | string (enum)     | Rôle de l'utilisateur ("client" or "admin")                 | `UserProfile` |
| `createdAt`       | timestamp         | Date et heure de création du compte                         | `UserProfile` |

## Cardinalités et Relations

Ce tableau décrit les relations entre les différentes entités du système.

| Entité A    | Cardinalité | Entité B      | Description de la relation                                  |
|-------------|:-----------:|---------------|-------------------------------------------------------------|
| Catégorie   | **1 , N**   | Produit       | Une catégorie peut contenir plusieurs produits.               |
| Produit     | **1 , 1**   | Catégorie     | Un produit appartient à une seule catégorie.                  |
| Utilisateur | **0 , N**   | Commande      | Un utilisateur (client) peut passer zéro ou plusieurs commandes.|
| Commande    | **1 , 1**   | Utilisateur   | Une commande est passée par un et un seul utilisateur.      |
| Commande    | **1 , N**   | Produit       | Une commande est composée d'au moins un produit.            |
| Produit     | **0 , N**   | Commande      | Un produit peut être présent dans plusieurs commandes.        |
