# Frontend - Next.js User Management

Interface d'administration pour la gestion des utilisateurs.

## Installation

```bash
npm install
```

## Configuration

1. Copiez le fichier `.env.example` vers `.env.local`:
```bash
cp .env.example .env.local
```

2. Modifiez `.env.local` et ajoutez votre token API:
```
NEXT_PUBLIC_API_BASE=http://127.0.0.1:8000
NEXT_PUBLIC_API_TOKEN=votre_token_ici
```

## Démarrage

```bash
npm run dev
```

L'application sera accessible sur http://localhost:3000

## Pages

- `/` - Page d'accueil
- `/admin/users` - Interface d'administration des utilisateurs

