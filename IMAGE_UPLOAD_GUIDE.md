# Image Upload Feature Guide

## Overview

The Django admin panel now supports direct image uploads for **Properties** and **Townships**. This feature allows admins to easily manage property and township images without manual URL management.

---

## Features Added

### 1. **New Image Models**
- `PropertyImage` - Store uploaded images for properties
- `TownshipImage` - Store uploaded images for townships

### 2. **Inline Image Management**
- Upload images directly from the Property/Township edit page
- Add up to 3 images at once using inline editing
- Reorder images using the `display_order` field
- Mark featured images for gallery display
- Add image captions

### 3. **Enhanced Admin Interface**
- Image previews in admin list view
- Image count badges on Property/Township listings
- Full CRUD operations for images
- Standalone image admin pages

### 4. **API Integration**
- Images automatically included in API responses
- `image_uploads` array contains all uploaded images
- `featured_image` field returns the featured or first image
- Full URL paths for images

---

## How to Use

### Uploading Images via Admin Panel

#### Step 1: Access Django Admin
```
http://localhost:8000/admin/
```

#### Step 2: Edit a Property or Township
1. Go to **Properties** or **Townships**
2. Click on an existing item to edit
3. Scroll to the **Images** section (inline)

#### Step 3: Upload Images
1. Click **Add another PropertyImage** / **Add another TownshipImage**
2. Click the **Choose File** button
3. Select an image from your computer
4. (Optional) Add a caption for the image
5. Check **Featured** to make it the primary image
6. Set **Display Order** (lower numbers appear first)
7. Click **Save**

#### Step 4: Manage Images
- **Edit**: Click the image file link to modify caption/order
- **Delete**: Check the delete checkbox and save
- **Reorder**: Modify the `display_order` value
- **Preview**: See image thumbnail in admin

---

## Image Properties & Fields

### PropertyImage Model
| Field | Type | Description |
|-------|------|-------------|
| `property` | ForeignKey | Link to Property |
| `image` | ImageField | Uploaded image file |
| `caption` | CharField | Image description |
| `is_featured` | Boolean | Mark as primary image |
| `display_order` | Integer | Sort order (0 = first) |
| `uploaded_at` | DateTime | Upload timestamp (auto) |

### TownshipImage Model
| Field | Type | Description |
|-------|------|-------------|
| `township` | ForeignKey | Link to Township |
| `image` | ImageField | Uploaded image file |
| `caption` | CharField | Image description |
| `is_featured` | Boolean | Mark as primary image |
| `display_order` | Integer | Sort order (0 = first) |
| `uploaded_at` | DateTime | Upload timestamp (auto) |

---

## Media File Storage

### Upload Directory Structure
```
media/
├── properties/
│   └── 2026/04/08/
│       ├── image1.jpg
│       ├── image2.png
│       └── ...
└── townships/
    └── 2026/04/08/
        ├── image1.jpg
        ├── image2.png
        └── ...
```

### Image URLs
Images are automatically accessible at:
```
http://localhost:8000/media/properties/2026/04/08/image.jpg
http://localhost:8000/media/townships/2026/04/08/image.jpg
```

---

## API Response Format

### Get Property with Images
```bash
GET /api/properties/
```

**Response:**
```json
{
  "id": 1,
  "title": "Luxury Apartment",
  "price": 50000000,
  "image_uploads": [
    {
      "id": 1,
      "image": "http://localhost:8000/media/properties/2026/04/08/image1.jpg",
      "caption": "Main bedroom",
      "is_featured": true,
      "display_order": 0,
      "uploaded_at": "2026-04-08T10:30:00Z"
    },
    {
      "id": 2,
      "image": "http://localhost:8000/media/properties/2026/04/08/image2.jpg",
      "caption": "Living room",
      "is_featured": false,
      "display_order": 1,
      "uploaded_at": "2026-04-08T10:31:00Z"
    }
  ],
  "featured_image": {
    "id": 1,
    "image": "http://localhost:8000/media/properties/2026/04/08/image1.jpg",
    "caption": "Main bedroom",
    "is_featured": true,
    "display_order": 0,
    "uploaded_at": "2026-04-08T10:30:00Z"
  },
  ...other fields...
}
```

### Get Township with Images
```bash
GET /api/townships/
```

Same format as properties with `image_uploads` and `featured_image`.

---

## Frontend Integration

### Using Images in Your App

#### Display Featured Image
```typescript
import { Property } from '@/lib/types';

export function PropertyCard({ property }: { property: Property }) {
  const imageUrl = property.featured_image?.image || '/placeholder.jpg';
  
  return (
    <img 
      src={imageUrl} 
      alt={property.featured_image?.caption || property.title}
      className="w-full h-64 object-cover rounded"
    />
  );
}
```

#### Display Image Gallery
```typescript
export function PropertyGallery({ property }: { property: Property }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {property.image_uploads?.map((img) => (
        <img
          key={img.id}
          src={img.image}
          alt={img.caption}
          className="w-full h-48 object-cover rounded"
          title={img.caption}
        />
      ))}
    </div>
  );
}
```

#### Display Township Images
```typescript
export function TownshipHero({ township }: { township: Township }) {
  return (
    <img
      src={township.featured_image?.image || '/default-township.jpg'}
      alt={township.name}
      className="w-full h-96 object-cover"
    />
  );
}
```

---

## Admin Dashboard URLs

### Image Management
- **Properties**: `http://localhost:8000/admin/properties/property/`
- **PropertyImages**: `http://localhost:8000/admin/properties/propertyimage/`
- **Townships**: `http://localhost:8000/admin/properties/township/`
- **TownshipImages**: `http://localhost:8000/admin/properties/townshipimage/`

### Image List View
Click on **PropertyImages** or **TownshipImages** in the admin to see:
- All uploaded images
- Image previews (thumbnails)
- Associated property/township
- Upload date
- Featured status
- Edit/delete options

---

## Production Considerations

### For Production Deployment

1. **Update MEDIA_ROOT** in `settings.py`
   ```python
   # Use absolute path for production
   MEDIA_ROOT = '/var/www/media/'
   MEDIA_URL = '/media/'
   ```

2. **Configure Web Server** (Nginx/Apache)
   ```nginx
   location /media/ {
       alias /var/www/media/;
   }
   ```

3. **Use Cloud Storage** (Optional)
   - Install `django-storages`
   - Configure AWS S3 or similar
   - Update media file handling

4. **Run Collectstatic**
   ```bash
   python manage.py collectstatic
   ```

---

## Troubleshooting

### Images Not Showing in Admin
- Ensure Pillow is installed: `pip install Pillow`
- Check DEBUG = True in settings.py (for development)
- Verify media folder exists: `d:\...\backend\media\`

### Upload Button Missing
- Refresh admin page
- Clear browser cache
- Run `python manage.py makemigrations && migrate`

### Images Not Displaying on Frontend
- Verify image URLs in API response
- Check media folder exists with files
- Ensure Django is serving media files
- In development, Django auto-serves media when DEBUG=True

### 413 Payload Too Large Error
- Increase FILE_UPLOAD_MAX_MEMORY_SIZE in settings.py:
  ```python
  FILE_UPLOAD_MAX_MEMORY_SIZE = 52428800  # 50MB
  DATA_UPLOAD_MAX_MEMORY_SIZE = 52428800  # 50MB
  ```

---

## Next Steps

1. **Upload first batch of images** via admin panel
2. **Verify API responses** include images
3. **Update frontend components** to use uploaded images
4. **Test image gallery** features
5. **Plan image optimization** (resize, compression)

---

## Summary

✅ **Image upload configured in Django admin**  
✅ **Multiple images per property/township**  
✅ **Featured image support**  
✅ **Image ordering/captions**  
✅ **API integration ready**  
✅ **Media serving configured**  

Your admin panel is now ready for image management!
