# SFE — Plateforme de Vente et d'Achat entre Particuliers

Application full-stack de **marketplace entre particuliers** permettant de publier, rechercher et acheter des articles de seconde main. Le projet se compose d'un **backend Django REST**, d'une **application mobile React Native / Expo** et d'un **tableau de bord d'administration React**.

---

## Aperçu

<p align="center">
  <img src="screenshots/app.png" width="500" alt="Application mobile"/>
  &nbsp;&nbsp;
  <img src="screenshots/dashboard.png" width="500" alt="Dashboard administrateur"/>
  &nbsp;&nbsp;
  <img src="screenshots/pendingProducts.png" width="500" alt="Pendig products"/>
  &nbsp;&nbsp;
</p>
---

## Sommaire

- [Architecture du projet](#architecture-du-projet)
- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Prérequis](#prérequis)
- [Installation et lancement](#installation-et-lancement)
- [Configuration](#configuration)
- [Structure du projet](#structure-du-projet)
- [API — Endpoints](#api--endpoints)
- [Modèle de données](#modèle-de-données)

---

## Architecture du projet

```
sfe-master/
├── backend/              ← API REST Django
├── application/          ← Application mobile (React Native / Expo)
├── site/                 ← Dashboard admin (React + Vite + Tailwind)
└── screenshots/          ← Captures d'écran
```

L'architecture repose sur un modèle **client-serveur** :
- Le backend expose une API REST sécurisée par **JWT** et gère les WebSockets via Django Channels
- L'application mobile consomme l'API avec **Axios** et gère le rafraîchissement automatique du token
- Le dashboard admin est une SPA React qui se connecte à la même API

---

## Fonctionnalités

### Application mobile (React Native / Expo — Utilisateur)

- Inscription et connexion (JWT avec rafraîchissement automatique du token)
- Réinitialisation du mot de passe via OTP par e-mail
- Authentification à deux facteurs (2FA)
- Modification du mot de passe et gestion de la sécurité du compte
- Parcours des articles par catégorie avec filtres (ville, catégorie, prix)
- Fiche détaillée d'un article avec galerie photos et profil du vendeur
- Publication d'annonces avec plusieurs photos, description, prix et localisation
- Modification et suppression de ses propres annonces
- Système de favoris pour sauvegarder des articles
- Messagerie instantanée entre acheteur et vendeur (liée à un article spécifique)
- Évaluation des vendeurs (1 à 5 étoiles + commentaire)
- Notifications en temps réel (via WebSocket)
- Profil utilisateur avec photo, liste des annonces et historique d'achats
- Page d'aide et support intégré

### Dashboard d'administration (React — Admin)

- **Tableau de bord** : statistiques globales (utilisateurs, annonces, transactions)
- **Gestion des utilisateurs** : liste, recherche, bannissement, consultation du profil
- **Gestion des catégories** : création, modification, suppression
- **Modération de contenu** : signalement et traitement des annonces inappropriées
- **Produits en attente** : validation ou rejet des annonces avant publication
- **Résolution des litiges** : gestion des problèmes entre acheteurs et vendeurs
- **Analytiques** : graphiques des ventes, activité des utilisateurs, tendances
- **Paramètres** : configuration globale de la plateforme

---

## Technologies utilisées

| Composant | Technologie |
|---|---|
| Backend | Python / Django 5.1 / Django REST Framework |
| Authentification | JWT (SimpleJWT) avec blacklist et refresh token |
| WebSockets | Django Channels (InMemoryChannelLayer) |
| Base de données | MySQL |
| Documentation API | drf-yasg (Swagger) |
| Application mobile | React Native 0.76 / Expo 52 / TypeScript |
| Navigation mobile | Expo Router (file-based routing) |
| Requêtes HTTP | Axios avec intercepteurs pour auto-refresh du token |
| Stockage local | AsyncStorage (tokens JWT) |
| Dashboard admin | React 18 / Vite / TypeScript / Tailwind CSS |
| Graphiques admin | Chart.js / react-chartjs-2 |
| Routing admin | React Router v6 |
| Animations mobile | Lottie, Moti, react-native-reanimated |

---

## Prérequis

- **Python 3.10+**
- **MySQL Server 5.7+**
- **Node.js 18+** et **npm**
- **Expo CLI** : `npm install -g expo-cli`
- Un appareil mobile ou un émulateur (iOS / Android) avec **Expo Go**

---

## Installation et lancement

### 1. Backend Django

```bash
cd backend

# Créer et activer un environnement virtuel
python -m venv venv
source venv/bin/activate        # Linux/macOS
venv\Scripts\activate           # Windows

# Installer les dépendances
pip install -r requirements.txt

cd django

# Appliquer les migrations
python manage.py migrate

# Créer un superutilisateur (administrateur)
python manage.py createsuperuser

# Lancer le serveur
python manage.py runserver 0.0.0.0:8000
```

L'API sera disponible sur `http://localhost:8000/app/`
La documentation Swagger sur `http://localhost:8000/app/swagger/`

### 2. Application mobile (Expo)

```bash
cd application

npm install

# Démarrer le serveur de développement
npm start
```

Scanner le QR code avec **Expo Go** (iOS / Android), ou appuyer sur `a` pour Android / `i` pour iOS en émulateur.

> **Important :** Mettre à jour l'adresse IP du serveur dans `application/app/api.ts` :
> ```typescript
> export const IP = 'http://VOTRE_IP_LOCALE:8000';
> export const W  = 'ws://VOTRE_IP_LOCALE:8000';
> ```

### 3. Dashboard d'administration (React)

```bash
cd site

npm install

npm run dev
```

Le dashboard sera accessible sur `http://localhost:5173`

---

## Configuration

### Base de données (`backend/django/project/settings.py`)

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'sfe',           # Créer cette base dans MySQL
        'USER': 'root',
        'PASSWORD': '123456789', # Adapter selon votre config
        'HOST': '127.0.0.1',
        'PORT': '3306',
    }
}
```

Créer la base de données MySQL :
```sql
CREATE DATABASE sfe CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### JWT

Les tokens sont configurés ainsi par défaut :
- **Access token** : valide 3 heures
- **Refresh token** : valide 1 jour
- Rotation automatique des refresh tokens activée

### Sécurité (avant mise en production)

```python
SECRET_KEY = 'votre-cle-secrete-longue-et-aleatoire'
DEBUG = False
ALLOWED_HOSTS = ['votre-domaine.com']
CORS_ALLOW_ALL_ORIGINS = False
CORS_ALLOWED_ORIGINS = ['https://votre-dashboard.com']
```

---

## Structure du projet

```
backend/django/
├── project/
│   ├── settings.py              # Configuration globale
│   ├── urls.py                  # Routage principal
│   └── asgi.py                  # ASGI / WebSockets
└── API/
    ├── models.py                # Modèles de données
    ├── serializers.py           # Sérialisation DRF
    ├── urls.py                  # Endpoints de l'API
    ├── AuthenticationViews.py   # Inscription, connexion, OTP, 2FA
    ├── userViews.py             # Vues utilisateur (profil, annonces, messages...)
    ├── views.py                 # Vues publiques (produits, catégories, vendeurs)
    ├── consumers.py             # WebSocket consumer
    ├── signals.py               # Suppression automatique des fichiers médias
    └── auth_middleware.py       # Middleware d'authentification JWT

application/
├── app/
│   ├── (tabs)/                  # Onglets (accueil, post, recherche, messages, profil)
│   ├── auth/                    # Écrans d'authentification (login, register, 2FA, OTP...)
│   ├── product/[id].tsx         # Fiche détaillée d'un article
│   ├── conversation/[id].tsx    # Messagerie
│   ├── profiles/                # Favoris, annonces, achats, aide, paramètres
│   └── api.ts                   # Instance Axios centralisée
├── components/                  # Composants réutilisables
├── context/AppContext.tsx        # État global (auth, favoris, conversations...)
├── types/index.ts               # Types TypeScript
└── constants/theme.ts           # Thème (couleurs, polices)

site/src/
├── pages/                       # Pages du dashboard admin
│   ├── Dashboard.tsx
│   ├── UserManagement.tsx
│   ├── CategoryManagement.tsx
│   ├── ContentModeration.tsx
│   ├── PendingProducts.tsx
│   ├── IssueResolution.tsx
│   ├── Analytics.tsx
│   └── Settings.tsx
└── components/
    ├── layout/                  # Header, Sidebar, MobileSidebar
    └── ui/                      # DataTable, Modal, StatsCard
```

---

## API — Endpoints

Tous les endpoints sont préfixés par `/app/`.

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/register/` | Inscription |
| POST | `/login/` | Connexion (retourne JWT) |
| POST | `/token/refresh/` | Rafraîchissement du token |
| GET/PUT | `/profile/` | Profil de l'utilisateur connecté |
| GET | `/seller/<id>/` | Profil public d'un vendeur |
| GET | `/categories/` | Liste des catégories |
| GET | `/products/` | Liste des annonces (filtres : `ville`, `categorie`) |
| GET | `/product/<id>/` | Détail d'une annonce |
| GET/POST/PUT/DELETE | `/user-products/` | Gestion des annonces de l'utilisateur |
| DELETE | `/user-products-image/<id>/` | Suppression d'une image d'annonce |
| GET/POST/DELETE | `/user-favorites/` | Favoris de l'utilisateur |
| GET/POST/DELETE | `/favorites/<product_id>/` | Ajout/suppression d'un favori |
| GET/POST | `/user-evaluation/<seller_id>/` | Évaluation d'un vendeur |
| GET | `/get-messages/<receiver_id>/` | Messages avec un utilisateur |
| POST | `/send-messages/` | Envoyer un message |
| GET | `/conversations/` | Liste des conversations |
| GET | `/conversation/<seller_id>/` | Détail d'une conversation |
| PATCH | `/mark-messages-read/<seller_id>/` | Marquer les messages comme lus |
| GET/PATCH | `/notifications/` | Notifications de l'utilisateur |
| POST | `/password-reset/send-otp/` | Envoi OTP par e-mail |
| POST | `/password-reset/verify-otp/` | Vérification de l'OTP |
| POST | `/password-reset/reset/` | Réinitialisation du mot de passe |
| POST | `/change-password/` | Changement du mot de passe |

---

## Modèle de données

| Table | Description |
|---|---|
| `User` | Utilisateurs avec photo de profil, note moyenne, rôle (admin/standard) |
| `Category` | Catégories d'articles |
| `Products` | Annonces (titre, description, prix, état, localisation, statut vendu) |
| `ProductImage` | Images associées à une annonce (plusieurs par article) |
| `Favorites` | Articles mis en favoris par un utilisateur |
| `Evaluation` | Notes et commentaires laissés sur un vendeur |
| `Historique` | Historique des achats et ventes par utilisateur |
| `Message` | Messages entre utilisateurs (liés optionnellement à un article) |
| `Notification` | Notifications en temps réel envoyées aux utilisateurs |
| `PasswordResetOTP` | OTP temporaires (validité 10 minutes) pour la réinitialisation |

Les fichiers médias (images produits et photos de profil) sont **automatiquement supprimés** du disque lors de la suppression d'un article ou d'un utilisateur, grâce aux signals Django.

---

> Projet de Fin d'Études — Plateforme de vente entre particuliers — Django + React Native + React
