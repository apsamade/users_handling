# Backend - Django REST Framework

API REST pour la gestion des utilisateurs.

## Installation

1. Créez un environnement virtuel:
```bash
python -m venv .venv
source .venv/bin/activate  # Sur Windows: .venv\Scripts\activate
```

2. Installez les dépendances:
```bash
pip install -r requirements.txt
```

## Configuration

1. Créez la base de données:
```bash
python manage.py migrate
```

2. Créez un superutilisateur:
```bash
python manage.py createsuperuser
```

3. Générez un token pour votre compte admin:
```bash
python manage.py drf_create_token <votre_username>
```

Copiez le token affiché dans le terminal et ajoutez-le dans le fichier `.env.local` du frontend.

## Démarrage

```bash
python manage.py runserver 8000
```

L'API sera accessible sur:
- API: http://127.0.0.1:8000/api/users/
- Documentation Swagger: http://127.0.0.1:8000/api/docs/
- Admin Django: http://127.0.0.1:8000/admin/

