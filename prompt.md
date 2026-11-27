# Project: Shree Taj Realtor Website (Next.js + Supabase + Admin Dashboard)

## Overview
Build a premium, modern real estate website for "Shree Taj Realtor" with comprehensive township management, Supabase backend integration, and a full-featured admin dashboard. The platform allows users to browse properties, explore townships with interactive plot selection, and provides administrators with complete CRUD operations for managing properties, townships, plots, and inquiries. The design should be distinct from standard templates, focusing on a unique, luxury aesthetic.

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Database & Auth:** Supabase (PostgreSQL with Row Level Security)
- **Backend:** Supabase API, Real-time subscriptions, Edge Functions
- **Authentication:** Supabase Auth with JWT tokens
- **Styling:** Tailwind CSS (with custom configuration for premium look)
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation
- **UI Components:** Shadcn/ui (for consistent, accessible design system)
- **State Management:** React Query/TanStack Query for server state
- **Image Management:** URL-based image system (no file upload)
- **Maps:** Google Maps API or Mapbox for location services
- **Charts:** Recharts for admin dashboard analytics

## Design Guidelines (New UI)
- **Aesthetic:** "Minimalist Luxury" or "Modern Glassmorphism".
- **Color Palette:** Deep Navy/Charcoal backgrounds with Gold/Bronze accents for a premium feel, OR a clean White/Light Gray theme with bold Typography.
- **Typography:** Use modern serif fonts for headings (e.g., Playfair Display) and clean sans-serif for body text (e.g., Inter or Lato).
- **Animations:** Subtle scroll animations (Framer Motion), smooth page transitions, and hover effects on property cards.
- **Layout:** Asymmetrical layouts for the Hero section, masonry grids for property galleries, and ample whitespace.

## Core Features & Pages

### 1. Home Page (`/`)
- **Hero Section:** Full-screen immersive background video or high-quality image slider. Centralized search bar with filters (Location, Type, Budget).
- **Featured Properties:** A horizontal scroll or carousel of top-tier listings fetched from Supabase.
- **Services:** Interactive cards explaining services (Buying, Selling, Consultation) with hover reveal effects.
- **Why Choose Us:** Statistical counters (Years of Experience, Happy Clients) and value propositions.
- **Testimonials:** A modern slider with client reviews.
- **Call to Action:** Prominent section encouraging users to "Find Your Dream Home".

### 2. Properties Page (`/properties`)
- **Scope:** Standalone properties like Flats, Commercial Spaces, Duplexes, and individual Plots (not part of a township).
- **Filters:** Sidebar or top bar filters for:
  - Type (Flat, Commercial, Duplex, Land)
  - Price Range
  - Location
  - Bedrooms/Bathrooms
- **Grid/List View:** Toggle between grid view (cards) and list view.
- **Pagination/Infinite Scroll:** For browsing many listings.

### 3. Townships Page (`/townships`) - **ENHANCED TOWNSHIP SYSTEM**
- **Main Route:** `/townships` - Lists all available townships
- **Individual Township:** `/townships/[township-slug]` - Detailed township view

#### Township Listing Page (`/townships`)
- **Hero Section:** "Discover Premium Townships" with search/filter bar
- **Township Cards Grid:** Each card displays:
  - Township name and location
  - Starting price range
  - Total plots available
  - Key amenities (schools, parks, connectivity)
  - High-quality cover image with overlay
  - "Explore Township" CTA button

#### Township Detail Page (`/townships/[township-slug]`)
- **Immersive Hero:** Full-width image gallery with township master plan
- **Township Overview:**
  - Detailed description and vision
  - Interactive location map with nearby facilities
  - Amenities showcase (clubhouse, parks, security, utilities)
  - Development timeline and completion status

- **Interactive Plot Map System:**
  - **Visual Plot Layout:** SVG/Canvas-based interactive township map
  - **Plot Grid View:** Alternative grid view of all plots with numbers
  - **Smart Filtering:** Filter by plot size, price range, availability, facing
  - **Plot Status Indicators:** 
    - Green: Available
    - Yellow: Reserved/Under Negotiation  
    - Red: Sold
    - Gray: Coming Soon

- **Dynamic Plot Selection:**
  - Click any plot number to highlight and select
  - **Plot Details Panel:** Slides in/updates with:
    - Plot specifications (area, dimensions, corner/regular)
    - Facing direction (North, South, East, West)
    - Price breakdown (per sq ft, total cost, registration charges)
    - Nearby amenities within the township
    - 3D plot visualization or site photos

- **Smart Inquiry System:**
  - **Multiple Selection:** Allow users to shortlist multiple plots
  - **Comparison Tool:** Side-by-side plot comparison
  - **Inquiry Modal:** Pre-filled with selected plot(s) information
  - **Contact Options:** Call, WhatsApp, Email, Schedule Site Visit
  - **Lead Scoring:** Track user engagement for sales team

### 4. Property Details (`/properties/[id]`)
- **Scope:** For standard properties (Flats, Commercial, etc.).
- **Gallery:** High-resolution image gallery (lightbox support).
- **Info:** Detailed breakdown of amenities, floor plans, map location, and price.
- **Agent Contact:** Sticky sidebar or modal form to "Request a Visit" or "Call Agent".

### 5. Contact Page (`/contact`)
- **Form:** Name, Email, Phone, Message.
- **Map:** Google Maps integration showing the office location.
- **Info:** Address, Phone, Email.

### 6. Comprehensive Admin Dashboard (`/admin/*`)

#### Authentication & Access Control
- **Secure Login:** Supabase Auth with email/password and 2FA
- **Role-Based Access:** Super Admin, Sales Manager, Content Manager
- **Session Management:** Auto-logout, secure token refresh
- **Protected Routes:** Middleware-based route protection

#### Dashboard Overview (`/admin`)
- **Analytics Dashboard:**
  - Property views, inquiries, and conversions
  - Township performance metrics
  - Lead generation statistics
  - Revenue tracking and projections
  - Interactive charts and KPI widgets
- **Quick Actions:** Add property, create township, view recent inquiries
- **Recent Activity Feed:** Latest user interactions and system events

#### Properties Management (`/admin/properties`)
- **Property Listing:** Sortable, filterable table with search
- **CRUD Operations:**
  - **Create:** Multi-step form with image URL inputs, map integration
  - **Edit:** Inline editing with auto-save drafts
  - **Bulk Operations:** Status updates, featured property management
  - **Image Management:** 
    - URL input fields with live preview functionality
    - URL validation and broken link checking
    - Support for multiple image URLs (gallery)
    - Image URL reordering for gallery sequence
- **SEO Tools:** Meta descriptions, slug management, sitemap generation

#### Township Management (`/admin/townships`)
- **Township Overview:** Cards showing completion status and plot statistics
- **Township Builder:**
  - **Basic Info:** Name, description, location, amenities
  - **Master Plan URL:** Interactive township layout with image URL input
  - **Plot Generation Tools:**
    - **Bulk Import:** CSV upload for plot data
    - **Plot Grid Builder:** Visual tool to create plot layouts
    - **Auto-numbering:** Smart plot number generation
  - **Pricing Tools:** Dynamic pricing based on plot features

#### Advanced Plot Management (`/admin/townships/[id]/plots`)
- **Visual Plot Editor:** Interactive township map for plot management
- **Plot Operations:**
  - **Individual Plot Editing:** Specifications, pricing, status
  - **Bulk Updates:** Status changes, price adjustments
  - **Plot History:** Track status changes and inquiries
- **Sales Pipeline:** Move plots through sales stages
- **Document Management:** Plot documents, legal papers, receipts

#### Inquiry & Lead Management (`/admin/inquiries`)
- **Lead Dashboard:** Pipeline view with drag-drop status updates
- **Inquiry Details:**
  - Complete conversation history
  - Property/plot interest tracking
  - Follow-up reminders and tasks
  - Lead scoring and qualification
- **Communication Tools:**
  - **Email Templates:** Pre-built templates for different scenarios
  - **WhatsApp Integration:** Direct messaging from dashboard
  - **Call Logging:** Record call outcomes and notes
- **Performance Tracking:** Conversion rates, response times, agent performance

#### User & Content Management
- **User Management:** Admin accounts, permissions, activity logs
- **Content Management:**
  - **Home Page Editor:** Hero content, featured properties, testimonials
  - **SEO Management:** Meta tags, structured data, sitemap
  - **Blog/News:** Content creation for township updates and market news
- **System Settings:** Configuration, integrations, backup management

#### Reports & Analytics (`/admin/reports`)
- **Sales Reports:** Township performance, plot sales velocity
- **Marketing Analytics:** Lead sources, conversion funnels, campaign ROI
- **Financial Reports:** Revenue tracking, commission calculations
- **Custom Reports:** Report builder with export options (PDF, Excel)
- **Data Export:** Bulk data export for external analysis

## Comprehensive Supabase Database Schema

### Authentication & User Management
```sql
-- Built-in Supabase auth.users table extended with profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'sales_manager', 'content_manager')),
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Properties System
```sql
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  price_per_sqft NUMERIC,
  location TEXT NOT NULL,
  address TEXT,
  coordinates POINT, -- For map integration
  type TEXT NOT NULL CHECK (type IN ('flat', 'commercial', 'duplex', 'land', 'villa')),
  bedrooms INTEGER,
  bathrooms INTEGER,
  area_sqft INTEGER NOT NULL,
  carpet_area INTEGER,
  built_up_area INTEGER,
  floor_number INTEGER,
  total_floors INTEGER,
  parking_spaces INTEGER DEFAULT 0,
  furnished_status TEXT CHECK (furnished_status IN ('furnished', 'semi_furnished', 'unfurnished')),
  possession_status TEXT CHECK (possession_status IN ('ready_to_move', 'under_construction', 'new_launch')),
  images TEXT[] DEFAULT '{}',
  floor_plan_images TEXT[] DEFAULT '{}',
  amenities TEXT[] DEFAULT '{}',
  nearby_facilities TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT false,
  is_premium BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'sold', 'pending', 'draft', 'archived')),
  views_count INTEGER DEFAULT 0,
  inquiries_count INTEGER DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Enhanced Township System
```sql
CREATE TABLE townships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  detailed_description TEXT,
  tagline TEXT,
  location TEXT NOT NULL,
  address TEXT,
  coordinates POINT,
  total_area_acres NUMERIC,
  total_plots INTEGER DEFAULT 0,
  available_plots INTEGER DEFAULT 0,
  sold_plots INTEGER DEFAULT 0,
  price_range_min NUMERIC,
  price_range_max NUMERIC,
  price_per_sqft_min NUMERIC,
  price_per_sqft_max NUMERIC,
  
  -- Media
  images TEXT[] DEFAULT '{}',
  master_plan_image TEXT,
  brochure_url TEXT,
  video_url TEXT,
  
  -- Features & Amenities
  amenities TEXT[] DEFAULT '{}',
  nearby_facilities TEXT[] DEFAULT '{}',
  unique_features TEXT[] DEFAULT '{}',
  
  -- Development Info
  developer_name TEXT,
  project_status TEXT CHECK (project_status IN ('planning', 'approved', 'construction', 'ready', 'completed')),
  possession_date DATE,
  approval_numbers TEXT[] DEFAULT '{}',
  
  -- Marketing
  is_featured BOOLEAN DEFAULT false,
  is_premium BOOLEAN DEFAULT false,
  launch_date DATE,
  
  -- SEO
  seo_title TEXT,
  seo_description TEXT,
  
  -- Analytics
  views_count INTEGER DEFAULT 0,
  inquiries_count INTEGER DEFAULT 0,
  
  -- Audit
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Advanced Plot Management
```sql
CREATE TABLE plots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  township_id UUID NOT NULL REFERENCES townships(id) ON DELETE CASCADE,
  plot_number TEXT NOT NULL,
  plot_category TEXT CHECK (plot_category IN ('residential', 'commercial', 'mixed_use')),
  
  -- Physical Specifications
  area_sqft INTEGER NOT NULL,
  area_gunta NUMERIC, -- Regional measurement unit
  dimensions TEXT, -- e.g., "40x60"
  shape TEXT DEFAULT 'rectangular', -- rectangular, corner, irregular
  facing TEXT CHECK (facing IN ('north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest')),
  
  -- Pricing
  base_price NUMERIC NOT NULL,
  price_per_sqft NUMERIC NOT NULL,
  corner_charges NUMERIC DEFAULT 0,
  development_charges NUMERIC DEFAULT 0,
  maintenance_charges NUMERIC DEFAULT 0,
  total_price NUMERIC GENERATED ALWAYS AS (base_price + corner_charges + development_charges) STORED,
  
  -- Location within township
  block_name TEXT,
  sector TEXT,
  row_number INTEGER,
  column_number INTEGER,
  coordinates_x NUMERIC, -- For interactive map
  coordinates_y NUMERIC,
  
  -- Features
  is_corner_plot BOOLEAN DEFAULT false,
  is_park_facing BOOLEAN DEFAULT false,
  is_main_road_facing BOOLEAN DEFAULT false,
  special_features TEXT[] DEFAULT '{}',
  
  -- Availability
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'blocked', 'booked', 'sold', 'hold', 'reserved')),
  booking_date DATE,
  sold_date DATE,
  registration_date DATE,
  
  -- Customer Info (when booked/sold)
  customer_name TEXT,
  customer_phone TEXT,
  customer_email TEXT,
  
  -- Documentation
  agreement_number TEXT,
  receipt_numbers TEXT[] DEFAULT '{}',
  documents TEXT[] DEFAULT '{}',
  
  -- Analytics
  views_count INTEGER DEFAULT 0,
  inquiries_count INTEGER DEFAULT 0,
  
  -- Audit
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(township_id, plot_number)
);
```

### Enhanced Inquiry & Lead Management
```sql
CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Reference Data
  property_id UUID REFERENCES properties(id),
  township_id UUID REFERENCES townships(id),
  plot_id UUID REFERENCES plots(id),
  
  -- Customer Information
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  address TEXT,
  occupation TEXT,
  
  -- Inquiry Details
  inquiry_type TEXT CHECK (inquiry_type IN ('general', 'site_visit', 'price_inquiry', 'documentation', 'booking_interest')),
  message TEXT,
  preferred_contact_method TEXT DEFAULT 'phone',
  preferred_contact_time TEXT,
  budget_range TEXT,
  timeline TEXT, -- When they plan to buy
  
  -- Lead Management
  lead_status TEXT DEFAULT 'new' CHECK (lead_status IN ('new', 'contacted', 'qualified', 'interested', 'negotiating', 'closed_won', 'closed_lost')),
  lead_score INTEGER DEFAULT 0,
  assigned_to UUID REFERENCES profiles(id),
  follow_up_date DATE,
  next_action TEXT,
  
  -- Interaction History
  call_attempts INTEGER DEFAULT 0,
  last_contacted DATE,
  conversion_probability INTEGER DEFAULT 0,
  
  -- Source Tracking
  source TEXT DEFAULT 'website', -- website, social_media, referral, advertisement
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  
  -- Notes & Communication
  notes TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  
  -- Audit
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Communication & Follow-up System
```sql
CREATE TABLE communications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id UUID NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
  
  communication_type TEXT NOT NULL CHECK (communication_type IN ('call', 'email', 'whatsapp', 'sms', 'meeting', 'site_visit')),
  direction TEXT NOT NULL CHECK (direction IN ('inbound', 'outbound')),
  
  subject TEXT,
  content TEXT,
  outcome TEXT, -- Call outcome, meeting result, etc.
  
  -- Scheduling
  scheduled_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  duration_minutes INTEGER,
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled', 'rescheduled')),
  
  -- Staff
  handled_by UUID REFERENCES profiles(id),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Analytics & Reporting Tables
```sql
CREATE TABLE property_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id),
  township_id UUID REFERENCES townships(id),
  plot_id UUID REFERENCES plots(id),
  visitor_ip TEXT,
  user_agent TEXT,
  referrer TEXT,
  session_id TEXT,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB,
  description TEXT,
  updated_by UUID REFERENCES profiles(id),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Image URL Management System
```sql
-- No storage buckets needed - using external image URLs
-- All images will be referenced by URL in the respective tables
-- Admin can input image URLs which will be validated and previewed
-- Images should be hosted on external services (Cloudinary, AWS S3, etc.)
-- 
-- Implementation Notes:
-- 1. All image fields in database tables store URLs as TEXT arrays
-- 2. Admin dashboard provides URL input with real-time preview
-- 3. Client-side validation for valid image URLs
-- 4. Lazy loading and optimization for better performance
-- 5. Fallback images for broken/invalid URLs
```

### Image URL Implementation Guidelines
- **URL Validation:** Implement client-side and server-side URL validation
- **Image Preview:** Real-time preview of images when URLs are entered
- **Performance:** Use Next.js Image component with external URL optimization
- **Fallback System:** Default placeholder images for broken URLs
- **Gallery Management:** Drag-and-drop reordering of image URL arrays
- **Bulk Operations:** Copy/paste multiple URLs, bulk URL validation

## Comprehensive Implementation Roadmap

### Phase 1: Foundation & Setup (Week 1-2)
1. **Project Initialization:**
   - Next.js 14+ setup with App Router
   - Tailwind CSS configuration with custom design tokens
   - Shadcn/ui installation and configuration
   - TypeScript configuration with strict mode

2. **Supabase Setup:**
   - Create Supabase project and configure database
   - Implement database schema with all tables
   - Set up Row Level Security (RLS) policies
   - Environment variables and connection setup

3. **Authentication System:**
   - Supabase Auth integration
   - JWT token management and refresh logic
   - Protected route middleware
   - Role-based access control implementation

### Phase 2: Core Infrastructure (Week 3-4)
4. **Database Layer:**
   - TypeScript types generation from Supabase schema
   - Database utility functions and queries
   - Real-time subscription setup
   - Error handling and retry logic

5. **UI Foundation:**
   - Design system implementation
   - Reusable component library (buttons, forms, modals)
   - Layout components (header, footer, navigation)
   - Responsive design framework

6. **State Management:**
   - TanStack Query setup for server state
   - Context providers for global state
   - Form state management with React Hook Form

### Phase 3: Public Website (Week 5-7)
7. **Home Page Development:**
   - Hero section with search functionality
   - Featured properties carousel
   - Services showcase
   - Testimonials and statistics
   - SEO optimization

8. **Properties System:**
   - Properties listing page with filters
   - Property detail pages
   - Search and filter functionality
   - Image galleries and virtual tours
   - Inquiry forms

9. **Township System:**
   - Township listing page
   - Individual township detail pages
   - Interactive plot map system
   - Plot selection and comparison tools
   - Dynamic inquiry system

### Phase 4: Admin Dashboard (Week 8-11)
10. **Admin Authentication:**
    - Admin login system
    - Role-based dashboard access
    - Session management
    - Security measures (2FA, session timeout)

11. **Properties Management:**
    - CRUD operations for properties
    - Bulk import/export functionality
    - Image URL management with preview
    - SEO tools and meta management

12. **Township & Plot Management:**
    - Township creation and editing tools
    - Interactive plot map builder
    - Bulk plot operations
    - Sales pipeline management
    - Document management system

13. **Inquiry & Lead Management:**
    - Lead dashboard and pipeline view
    - Communication tracking
    - Follow-up reminders
    - Performance analytics
    - Export and reporting tools

### Phase 5: Advanced Features (Week 12-14)
14. **Analytics & Reporting:**
    - Dashboard analytics with charts
    - Sales performance tracking
    - Lead conversion analysis
    - Custom report builder
    - Real-time notifications

15. **Integration & APIs:**
    - Google Maps integration
    - WhatsApp Business API
    - Email service integration
    - SMS notifications
    - Payment gateway (if needed)

16. **Performance & SEO:**
    - Image optimization and lazy loading
    - Code splitting and caching
    - SEO meta tags and structured data
    - Sitemap generation
    - Performance monitoring

### Phase 6: Testing & Deployment (Week 15-16)
17. **Testing:**
    - Unit tests for critical functions
    - Integration tests for API endpoints
    - End-to-end testing for user flows
    - Performance testing
    - Security testing

18. **Deployment & DevOps:**
    - Production environment setup
    - CI/CD pipeline configuration
    - Database migrations
    - Monitoring and logging
    - Backup and recovery procedures

### Phase 7: Launch & Optimization (Week 17-18)
19. **Launch Preparation:**
    - Content migration and data seeding
    - Staff training for admin dashboard
    - User acceptance testing
    - Performance optimization
    - Security audit

20. **Post-Launch Support:**
    - Monitoring and bug fixes
    - User feedback collection
    - Performance optimization
    - Feature enhancements
    - Documentation and maintenance

## Advanced Features & Integrations

### Real-time Features
- **Live Chat:** Real-time customer support
- **Plot Status Updates:** Live availability changes
- **Notification System:** Real-time alerts for admin actions
- **Collaborative Editing:** Multiple admins working simultaneously

### Mobile Experience
- **Progressive Web App (PWA):** Offline capability and app-like experience
- **Mobile-First Design:** Touch-optimized interfaces
- **Native App Integration:** Deep linking and push notifications
- **Location Services:** GPS-based property recommendations

### Advanced Analytics
- **User Behavior Tracking:** Heatmaps and user journey analysis
- **Conversion Funnel Analysis:** Lead to sale conversion tracking
- **A/B Testing:** Feature and design optimization
- **Predictive Analytics:** Lead scoring and sales forecasting

### Marketing Automation
- **Email Campaigns:** Automated drip campaigns for leads
- **WhatsApp Automation:** Template-based messaging
- **Lead Nurturing:** Automated follow-up sequences
- **Social Media Integration:** Automated property sharing

### Security & Compliance
- **Data Encryption:** End-to-end data protection
- **Audit Logging:** Complete action tracking
- **GDPR Compliance:** Data privacy and consent management
- **Backup & Recovery:** Automated data backup systems
