-- ==============================================================================
-- SUVIN STEELS - SUPABASE DATABASE SCHEMA & RLS POLICIES
-- ==============================================================================
-- Run this entire script in your Supabase SQL Editor (https://supabase.com/dashboard)

-- 1. Create Blogs Table
CREATE TABLE IF NOT EXISTS public.blogs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category TEXT DEFAULT 'General',
    excerpt TEXT,
    content TEXT NOT NULL,
    image_url TEXT,
    author TEXT DEFAULT 'Suvin Steels Team',
    read_time TEXT DEFAULT '4 min read',
    meta_title TEXT,
    meta_description TEXT,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Products / Services Table
CREATE TABLE IF NOT EXISTS public.products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category TEXT DEFAULT 'Structural Steel',
    tagline TEXT DEFAULT 'Ready Stock at Wholesale Dealer Rates',
    short_description TEXT,
    detailed_description TEXT,
    image_url TEXT,
    
    -- Quick Specification Cards
    available_sections TEXT DEFAULT 'Standard Commercial & Custom',
    standard_length TEXT DEFAULT '6m, 11.5m to 12m',
    material_grade TEXT DEFAULT 'IS 2062 Grade E250 / E350',
    standard_norms TEXT DEFAULT 'IS 808 / IS 2062 (BIS)',
    
    -- Applications array/list (JSON)
    applications JSONB DEFAULT '["Industrial Sheds & Warehouses", "Heavy Machinery & Fabrication", "Civil Construction & Infrastructure"]'::jsonb,
    
    -- Specifications / Weight Chart Table data (JSON)
    spec_table JSONB DEFAULT '[]'::jsonb,
    
    meta_title TEXT,
    meta_description TEXT,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row-Level Security (RLS)
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4. Set RLS Policies:
-- Public can READ published blogs and products
CREATE POLICY "Public can view published blogs"
    ON public.blogs FOR SELECT
    USING (is_published = true);

CREATE POLICY "Public can view published products"
    ON public.products FOR SELECT
    USING (is_published = true);

-- Authenticated Admin can perform ALL actions (INSERT, UPDATE, DELETE, SELECT ALL)
CREATE POLICY "Admin full access on blogs"
    ON public.blogs FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Admin full access on products"
    ON public.products FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 5. Insert Initial Sample Data
INSERT INTO public.blogs (title, slug, category, excerpt, content, image_url, meta_title, meta_description)
VALUES 
(
    'Complete Guide to Choosing the Right TMT Steel Rebars for Construction',
    'guide-to-tmt-steel-rebars',
    'Technical Guide',
    'Learn how Fe 500D and Fe 550D rebar grades differ in tensile strength, ductility, and earthquake resistance.',
    '<p>When constructing industrial buildings, residential towers, or bridges, choosing the right grade of TMT (Thermo-Mechanically Treated) rebars is essential for long-term structural safety.</p><h3>Key Grades: Fe 500D vs Fe 550D</h3><p>The "D" in Fe 500D stands for <strong>Ductility</strong>. Higher ductility allows steel to absorb earthquake shocks and heavy dynamic loads without sudden brittle fracture.</p><ul><li><strong>Fe 500D:</strong> Ideal for earthquake-prone zones and general reinforced concrete.</li><li><strong>Fe 550D:</strong> Ideal for high-load industrial columns, bridges, and infrastructure projects requiring higher yield strength.</li></ul><p>For live rate inquiries and certified mill test reports across Ahmedabad and Gujarat, reach out to the Suvin Steels sales desk.</p>',
    'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    'Complete Guide to TMT Rebars | Suvin Steels',
    'Explore the differences between Fe 500D and Fe 550D TMT bars for construction in Ahmedabad.'
) ON CONFLICT (slug) DO NOTHING;
