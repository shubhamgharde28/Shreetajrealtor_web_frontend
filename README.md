# Shree Taj Realtor - Real Estate Platform

## Overview

A modern real estate management platform built with **Next.js 16** frontend and **Django 6** backend. The application provides comprehensive property and township management with a powerful admin interface.

## Tech Stack

### Frontend
- **Framework:** Next.js 16.1.6 (React 19) with TypeScript
- **Styling:** Tailwind CSS with Radix UI components
- **Package Manager:** npm
- **Port:** localhost:3000

### Backend
- **Framework:** Django 6.0.3
- **Database:** SQLite (Django ORM)
- **API:** Django REST Framework
- **Port:** localhost:8000

## Project Structure

```
.
├── app/                          # Next.js pages & layouts
│   ├── page.tsx                 # Home page
│   ├── properties/              # Properties listing & details
│   ├── townships/               # Townships listing & details
│   ├── admin/                   # Admin dashboard
│   └── api/                     # API routes (contact form)
├── components/                  # React components
│   ├── home/                   # Homepage sections
│   ├── admin/                  # Admin components
│   ├── auth/                   # Auth components
│   └── ...other components
├── lib/
│   ├── api-service.ts          # Django REST API client
│   └── database-service.ts     # Data access layer
├── backend/                     # Django application
│   ├── properties/             # Properties app (models, views, serializers)
│   ├── realtor_backend/        # Django settings
│   ├── manage.py
│   └── requirements.txt
├── public/                      # Static assets
└── styles/                      # Global styles
```

## Setup & Installation

### Prerequisites
- Node.js 24.13.1
- Python 3.13.12
- npm (included with Node.js)

### Frontend Setup

```bash
cd d:\projects\Shreetajrealtor-web-main
npm install --legacy-peer-deps
npm run dev
```

Frontend will run on: **http://localhost:3000**

### Backend Setup

```bash
cd d:\projects\Shreetajrealtor-web-main\backend
pip install -r requirements.txt
python manage.py migrate
python manage.py populate_sample_data
python manage.py runserver
```

Backend will run on: **http://localhost:8000**

## Features

### Properties Management
- ✅ Create, read, update, delete properties
- ✅ Multiple property types (flat, commercial, duplex, land, villa)
- ✅ AI-style property matching ranked by budget, type, bedrooms, and location preferences
- ✅ Image galleries (URL-based)
- ✅ Search and filtering
- ✅ Featured and premium properties
- ✅ Property analytics (views count, inquiries count)

### Townships & Plots
- ✅ Township management with detailed information
- ✅ Plot inventory system
- ✅ Plot status tracking (available, booked, sold, etc.)
- ✅ Master plans and brochures
- ✅ Developer information

### Inquiries & Lead Management
- ✅ Property inquiry form
- ✅ Inquiry status tracking
- ✅ Lead scoring and assignment
- ✅ Communication history

### Admin Dashboard
- ✅ Django Admin (http://localhost:8000/admin)
- ✅ Manage properties, townships, plots
- ✅ Inquiry management
- ✅ User administration

## Admin Access

**URL:** http://localhost:8000/admin
**Username:** admin
**Password:** admin123

## API Documentation

### Base URL
```
https://shubhamgharde28.pythonanywhere.com/api
```

### Endpoints

#### Properties
- `GET /properties/` - List all properties
- `GET /properties/{id}/` - Get property details
- `POST /properties/` - Create property (admin only)
- `PATCH /properties/{id}/` - Update property (admin only)
- `DELETE /properties/{id}/` - Delete property (admin only)

#### Townships
- `GET /townships/` - List all townships
- `GET /townships/{id}/` - Get township details
- `GET /townships/{id}/plots/` - Get township plots

#### Inquiries
- `GET /inquiries/` - List inquiries (admin only)
- `POST /inquiries/` - Create inquiry (public)
- `PATCH /inquiries/{id}/` - Update inquiry (admin only)

## Environment Configuration

### `.env.local` (Frontend)
```
NEXT_PUBLIC_API_URL=https://shubhamgharde28.pythonanywhere.com/api
```

Set `NEXT_PUBLIC_API_URL=http://localhost:8000/api` when running against a local backend.

### Django Settings (Backend)
Edit `backend/realtor_backend/settings.py` for:
- `DEBUG` mode
- `ALLOWED_HOSTS`
- `CORS_ALLOWED_ORIGINS` (for frontend)
- Database configuration (SQLite by default)

## Database

### Django Models
- **Property** - Individual property listings
- **Township** - Planned communities
- **Plot** - Individual plots within townships
- **Inquiry** - Property inquiries from customers
- **PropertyView** - Analytics tracking

### Database Management

```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Load sample data
python manage.py populate_sample_data

# Access admin panel
http://localhost:8000/admin
```

## Development Scripts

### Frontend
```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

### Backend
```bash
# Development server
python manage.py runserver

# Create admin user
python manage.py createsuperuser

# Load sample data
python manage.py populate_sample_data

# Django shell
python manage.py shell
```

## Architecture

### Frontend Architecture
- **Client Components:** React components for interactivity
- **Server Components:** Next.js server-side rendering where appropriate
- **API Service:** Centralized API client (`lib/api-service.ts`)
- **Database Service:** Data access layer (`lib/database-service.ts`)

### Backend Architecture
- **Django ORM:** All data persistence through Django models
- **SQLite:** Default database (single-file, development-friendly)
- **Django REST Framework:** RESTful API endpoints
- **Serializers:** Data serialization/deserialization
- **Viewsets:** Automatic CRUD operations

## Data Flow

```
Frontend (Next.js)
    ↓
API Client (lib/api-service.ts)
    ↓
Django REST API (localhost:8000/api)
    ↓
Django Views/Viewsets
    ↓
Django Models (ORM)
    ↓
SQLite Database (db.sqlite3)
```

## Important Notes

### Images
- Images are stored as **URL strings** in the database
- Use external image services (Cloudinary, AWS S3, etc.) for hosting
- Or use Django's media file serving for local development

### Authentication
- Currently **public API** (no authentication required)
- Admin access requires Django admin credentials
- Future: Implement JWT authentication for API

### CORS
Configured in `backend/realtor_backend/settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

## Production Deployment

### Frontend (to Vercel/Similar)
```bash
npm run build
# Deploy the .next folder
```

### Backend (to Server/Cloud)
```bash
# Use production WSGI server (Gunicorn)
gunicorn realtor_backend.wsgi

# Use production database (PostgreSQL recommended)
# Update DATABASES in settings.py
```

## Troubleshooting

### Frontend can't connect to backend
- Ensure backend is running on localhost:8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings in Django

### Database errors
- Run migrations: `python manage.py migrate`
- Reset migrations: `rm db.sqlite3` and re-run migrate and populate_sample_data

### Admin panel issues
- Create superuser: `python manage.py createsuperuser`
- Clear browser cache and cookies

## Future Enhancements

- [ ] Image upload to Django media folder
- [ ] Advanced search with filters
- [ ] Export data functionality
- [ ] Email notifications
- [ ] User authentication (JWT)
- [ ] Payment gateway integration
- [ ] Mobile app (React Native)
- [ ] Real-time notifications (WebSocket)

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub or contact the development team.

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
