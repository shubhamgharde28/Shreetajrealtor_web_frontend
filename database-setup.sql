-- Supabase Database Setup for Shree Taj Realtor Website
-- Run these commands in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Authentication & User Management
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

-- Properties System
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

-- Enhanced Township System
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

-- Advanced Plot Management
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

-- Enhanced Inquiry & Lead Management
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

-- Communication & Follow-up System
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

-- Analytics & Reporting Tables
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

-- Row Level Security (RLS) Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE townships ENABLE ROW LEVEL SECURITY;
ALTER TABLE plots ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;

-- Public read access for properties and townships
CREATE POLICY "Properties are viewable by everyone" ON properties
  FOR SELECT USING (status = 'active');

CREATE POLICY "Townships are viewable by everyone" ON townships
  FOR SELECT USING (true);

CREATE POLICY "Plots are viewable by everyone" ON plots
  FOR SELECT USING (true);

-- Admin access policies
CREATE POLICY "Admins can do everything on properties" ON properties
  USING (auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Admins can do everything on townships" ON townships
  USING (auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Admins can do everything on plots" ON plots
  USING (auth.jwt() ->> 'role' = 'admin');

-- Inquiry policies
CREATE POLICY "Anyone can create inquiries" ON inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins and sales managers can view all inquiries" ON inquiries
  FOR SELECT USING (
    auth.jwt() ->> 'role' IN ('admin', 'sales_manager') OR
    assigned_to = auth.uid()
  );

-- Profile policies
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Insert sample data for testing
INSERT INTO properties (title, slug, description, price, location, type, bedrooms, bathrooms, area_sqft, images, is_featured) VALUES
('Modern Luxury Flat', 'modern-luxury-flat', 'Beautiful 3BHK flat in prime location', 450000, 'Downtown District', 'flat', 3, 2, 1200, ARRAY['/luxury-modern-apartment-interior.jpg'], true),
('Spacious Villa', 'spacious-villa', 'Luxury villa with garden and parking', 850000, 'Suburban Area', 'villa', 4, 3, 2500, ARRAY['/beautiful-family-villa-exterior.jpg'], true),
('Commercial Space', 'commercial-space', 'Prime commercial property for business', 1200000, 'Business District', 'commercial', 0, 2, 3000, ARRAY['/professional-commercial-office-space.jpg'], false);

INSERT INTO townships (name, slug, description, location, total_plots, available_plots, price_range_min, price_range_max, images, amenities, is_featured) VALUES
('Green Valley Township', 'green-valley-township', 'Premium residential township with modern amenities', 'Green Valley', 100, 85, 150000, 300000, ARRAY['/planned-community-township-parks-amenities-gated-s.jpg'], ARRAY['Swimming Pool', 'Gym', 'Parks', 'Security'], true),
('Sunrise Heights', 'sunrise-heights', 'Luxury township with panoramic views', 'Hillside', 150, 120, 200000, 500000, ARRAY['/luxury-penthouse-skyline-view.jpg'], ARRAY['Clubhouse', 'Sports Complex', '24/7 Security', 'Garden'], true);

-- Create functions for automatic slug generation
CREATE OR REPLACE FUNCTION generate_slug(input_text TEXT)
RETURNS TEXT AS $$
BEGIN
  RETURN lower(trim(regexp_replace(input_text, '[^a-zA-Z0-9\s]', '', 'g')));
END;
$$ LANGUAGE plpgsql;

-- Triggers for automatic slug generation
CREATE OR REPLACE FUNCTION generate_property_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    NEW.slug := generate_slug(NEW.title) || '-' || substring(NEW.id::text from 1 for 8);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_township_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    NEW.slug := generate_slug(NEW.name) || '-' || substring(NEW.id::text from 1 for 8);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_property_slug
  BEFORE INSERT ON properties
  FOR EACH ROW EXECUTE FUNCTION generate_property_slug();

CREATE TRIGGER trigger_generate_township_slug
  BEFORE INSERT ON townships
  FOR EACH ROW EXECUTE FUNCTION generate_township_slug();

-- Update timestamps trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_townships_updated_at BEFORE UPDATE ON townships
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_plots_updated_at BEFORE UPDATE ON plots
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_inquiries_updated_at BEFORE UPDATE ON inquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();