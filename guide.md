# 🚀 Next.js + Django (DRF) + TanStack Query — User Management Starter

Ce projet met en place une **application complète de gestion d’utilisateurs** :
- Interface **admin** (CRUD utilisateurs : ajout, édition, suppression)
- Interface **user** (visualisation de ses infos personnelles)
- Stack : **Next.js (App Router)** + **TanStack Query** + **Django REST Framework**
- Auth simple par **Token DRF** (remplaçable plus tard par JWT/Sessions)

---

## 🧱 Structure du projet

nextjs-django-users-starter/
│
├── backend/ → Django + DRF + Spectacular + API /users/
└── frontend/ → Next.js + TanStack Query + UI d’administration

yaml
Copier le code

---

## ⚙️ Étape 1 — Lancer le **backend (Django)**

1️⃣ Ouvre un terminal dans le dossier `backend`  
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
# (Windows : .venv\Scripts\activate)
2️⃣ Installe les dépendances Python

bash
Copier le code
pip install -r requirements.txt
3️⃣ Crée la base de données et ton compte admin

bash
Copier le code
python manage.py migrate
python manage.py createsuperuser
4️⃣ Génére un token d’accès pour ton compte admin

bash
Copier le code
python manage.py drf_create_token <ton_username>
➡️ Copie le token affiché dans le terminal.

5️⃣ Lance le serveur Django

bash
Copier le code
python manage.py runserver 8000
✅ L’API tourne sur :

API : http://127.0.0.1:8000/api/users/

Docs Swagger : http://127.0.0.1:8000/api/docs/

🧠 Étape 2 — Lancer le frontend (Next.js)
1️⃣ Ouvre un nouveau terminal dans le dossier frontend

bash
Copier le code
cd ../frontend
npm install
2️⃣ Crée le fichier .env.local à partir du modèle

bash
Copier le code
cp .env.example .env.local
3️⃣ Ouvre .env.local et remplis-le :

ini
Copier le code
NEXT_PUBLIC_API_BASE=http://127.0.0.1:8000
NEXT_PUBLIC_API_TOKEN=<COLLE_TON_TOKEN_ICI>
4️⃣ Démarre le serveur Next.js

bash
Copier le code
npm run dev
✅ Ouvre http://localhost:3000/admin/users

👥 Étape 3 — Tester l’application
L’interface affiche la liste des utilisateurs.

En haut, tu peux créer un utilisateur (username + email).

Chaque ligne permet de :

basculer l’état “actif/inactif”,

ou supprimer un utilisateur.

💡 Étape 4 — Personnaliser
Pour une vraie app : remplace TokenAuth par JWT ou Sessions Django.

Héberge :

Next.js sur Vercel

Django sur Render, Railway ou Fly.io

Base de données sur Neon.tech (PostgreSQL)

Ajoute :

Sentry pour suivre les erreurs front/back.

Celery + Redis pour les tâches longues (emails, rapports, etc.)

🧩 Stack technique utilisée
Outil	Rôle
Django REST Framework	Crée l’API REST /api/users/
drf-spectacular	Génère la doc OpenAPI + Swagger
Token Authentication	Auth simple pour admin
CORS Headers	Autorise Next.js à parler à Django
Next.js (App Router)	Frontend complet avec pages et API routes
TanStack Query	Gestion des requêtes / cache / mutations
React Query Devtools	Visualisation en temps réel du cache

✅ Résumé
Tu viens de mettre en place :

un backend Django robuste (API REST, token, doc),

un frontend Next.js moderne et réactif,

une interface admin CRUD prête à l’emploi.

💬 Prochaine étape :

“Ajouter une authentification utilisateur (JWT / Login/Logout)”
Je peux te générer cette extension dès que tu veux.

yaml
Copier le code

---

Souhaites-tu que je t’ajoute dans ce même fichier un **schéma visuel d’architecture** (Next ↔ Django ↔ Postgres ↔ Redis/Celery, avec les flèches et légendes) ?  
C’est parfait pour bien comprendre les flux avant la mise en ligne.