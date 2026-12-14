/**
 * Suvin Steels - Database Client (Supabase + LocalStorage Hybrid Fallback)
 * Works seamlessly with Supabase Cloud DB and provides instant zero-config fallback.
 */

class SuvinDBClient {
    constructor() {
        this.config = window.ENV_CONFIG || {};
        this.supabase = null;
        this.isCloudConnected = false;
        this.init();
    }

    init() {
        const isDefaultUrl = !this.config.SUPABASE_URL || this.config.SUPABASE_URL.includes('YOUR_SUPABASE_PROJECT_ID');
        const isDefaultKey = !this.config.SUPABASE_ANON_KEY || this.config.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY');

        if (window.supabase && !isDefaultUrl && !isDefaultKey) {
            try {
                this.supabase = window.supabase.createClient(this.config.SUPABASE_URL, this.config.SUPABASE_ANON_KEY);
                this.isCloudConnected = true;
                console.log('✅ Connected to Supabase Cloud Database');
            } catch (err) {
                console.warn('⚠️ Could not connect to Supabase, fallback to LocalStorage DB mode.', err);
                this.isCloudConnected = false;
            }
        } else {
            console.log('ℹ️ Running in Local Storage database mode. Add Supabase keys to connect cloud DB.');
            this.seedInitialData();
        }
    }

    // Default Seed Data
    seedInitialData() {
        if (!localStorage.getItem(this.config.STORAGE_KEY_BLOGS)) {
            const initialBlogs = [
                {
                    id: 'blog-1',
                    title: 'Complete Guide to Choosing the Right TMT Steel Rebars for Construction',
                    slug: 'guide-to-tmt-steel-rebars',
                    category: 'Technical Guide',
                    excerpt: 'Learn how Fe 500D and Fe 550D rebar grades differ in tensile strength, ductility, and earthquake resistance.',
                    content: `<p>When constructing industrial buildings, residential towers, or bridges, choosing the right grade of TMT (Thermo-Mechanically Treated) rebars is essential for long-term structural safety.</p>
                    <h3>Key Grades: Fe 500D vs Fe 550D</h3>
                    <p>The "D" in Fe 500D stands for <strong>Ductility</strong>. Higher ductility allows steel to absorb earthquake shocks and heavy dynamic loads without sudden brittle fracture.</p>
                    <ul>
                        <li><strong>Fe 500D:</strong> Ideal for earthquake-prone zones and general reinforced concrete.</li>
                        <li><strong>Fe 550D:</strong> Ideal for high-load industrial columns, bridges, and infrastructure projects requiring higher yield strength.</li>
                    </ul>
                    <p>For live rate inquiries and certified mill test reports across Ahmedabad and Gujarat, reach out to the Suvin Steels sales desk.</p>`,
                    image_url: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
                    author: 'Suvin Steels Engineering Team',
                    read_time: '4 min read',
                    meta_title: 'Complete Guide to TMT Rebars | Suvin Steels',
                    meta_description: 'Explore the differences between Fe 500D and Fe 550D TMT bars for construction in Ahmedabad.',
                    is_published: true,
                    created_at: new Date().toISOString()
                },
                {
                    id: 'blog-2',
                    title: 'Understanding ISMC Channel Dimensions & Weight Calculation Standards',
                    slug: 'understanding-ismc-channel-dimensions',
                    category: 'Product Insights',
                    excerpt: 'A comprehensive breakdown of IS 808 standards for Indian Standard Medium Weight Channels used in heavy structural fabrication.',
                    content: `<p>Indian Standard Medium Weight Channels (ISMC) are among the most versatile hot-rolled structural sections manufactured in India.</p>
                    <h3>Primary Design Specifications (IS 808:1989)</h3>
                    <p>ISMC channels are designated by their section depth in millimeters, ranging from ISMC 75 up to ISMC 400. Web thickness and flange width determine their section modulus and weight per meter.</p>
                    <p>Contact Suvin Steels for ready delivery of primary SAIL, Jindal, and premium secondary rolling make channels in Ahmedabad.</p>`,
                    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
                    author: 'Suvin Steels Team',
                    read_time: '5 min read',
                    meta_title: 'ISMC Channel Dimensions & Weight Standards | Suvin Steels',
                    meta_description: 'Learn ISMC channel dimensions, theoretical weight standards, and structural applications.',
                    is_published: true,
                    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
                }
            ];
            localStorage.setItem(this.config.STORAGE_KEY_BLOGS, JSON.stringify(initialBlogs));
        }

        if (!localStorage.getItem(this.config.STORAGE_KEY_PRODUCTS)) {
            const initialProducts = [
                {
                    id: 'prod-1',
                    name: 'Mild Steel (MS) Channels (ISMC Standard)',
                    slug: 'ms-channels',
                    category: 'Structural Steel',
                    tagline: 'Ready Stock at Wholesale Dealer Rates',
                    short_description: 'Suvin Steels supplies premium Indian Standard Medium Weight Channels (ISMC) in Ahmedabad with certified test reports and immediate truck dispatch.',
                    detailed_description: '<p>Manufactured through high-precision rolling, our MS Channels provide exceptional moment of inertia, uniform web and flange thickness, and optimal strength-to-weight ratio for heavy load-bearing structural frameworks.</p>',
                    image_url: '../img/angle-channel.png',
                    available_sections: 'ISMC 75 to ISMC 400',
                    standard_length: '6m, 11.5m to 12m',
                    material_grade: 'IS 2062 Grade E250 / E350',
                    standard_norms: 'IS 808 : 1989 (BIS)',
                    applications: [
                        'Industrial Sheds & Warehouses: Purlins, girts, rafters, and main columns',
                        'Heavy Machinery & Automotive: Chassis fabrication and trailer beds',
                        'Civil Construction: Bridge structural supports, elevator shafts, and lintels'
                    ],
                    spec_table: [
                        { designation: 'ISMC 75', depth: '75 mm', flange: '40 mm', weight: '7.14 kg/m', piece6m: '~42.84 kg' },
                        { designation: 'ISMC 100', depth: '100 mm', flange: '50 mm', weight: '9.56 kg/m', piece6m: '~57.36 kg' },
                        { designation: 'ISMC 125', depth: '125 mm', flange: '65 mm', weight: '13.10 kg/m', piece6m: '~78.60 kg' },
                        { designation: 'ISMC 150', depth: '150 mm', flange: '75 mm', weight: '16.80 kg/m', piece6m: '~100.80 kg' },
                        { designation: 'ISMC 200', depth: '200 mm', flange: '75 mm', weight: '22.30 kg/m', piece6m: '~133.80 kg' }
                    ],
                    meta_title: 'MS Channels Suppliers in Ahmedabad | ISMC 75 to 400 | Suvin Steels',
                    meta_description: 'Suvin Steels is a leading supplier and stockist of Mild Steel Channels in Ahmedabad, Gujarat.',
                    is_published: true,
                    created_at: new Date().toISOString()
                }
            ];
            localStorage.setItem(this.config.STORAGE_KEY_PRODUCTS, JSON.stringify(initialProducts));
        }
    }

    // ==========================================
    // AUTHENTICATION METHODS
    // ==========================================
    async login(email, password) {
        if (this.isCloudConnected && this.supabase) {
            const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
            if (error) throw error;
            return data.user;
        } else {
            // LocalStorage / Demo Auth
            if (email === this.config.DEMO_ADMIN.email && password === this.config.DEMO_ADMIN.password) {
                const user = { email: email, role: 'admin', token: 'suvin-local-token-' + Date.now() };
                localStorage.setItem(this.config.STORAGE_KEY_AUTH, JSON.stringify(user));
                return user;
            } else {
                throw new Error('Invalid email or password. Default is admin@suvinsteels.com / admin');
            }
        }
    }

    async logout() {
        if (this.isCloudConnected && this.supabase) {
            await this.supabase.auth.signOut();
        }
        localStorage.removeItem(this.config.STORAGE_KEY_AUTH);
        return true;
    }

    async getCurrentUser() {
        if (this.isCloudConnected && this.supabase) {
            const { data: { user } } = await this.supabase.auth.getUser();
            return user;
        } else {
            const auth = localStorage.getItem(this.config.STORAGE_KEY_AUTH);
            return auth ? JSON.parse(auth) : null;
        }
    }

    async isAuthenticated() {
        const user = await this.getCurrentUser();
        return !!user;
    }

    // ==========================================
    // BLOGS CRUD
    // ==========================================
    async getBlogs(options = {}) {
        if (this.isCloudConnected && this.supabase) {
            let query = this.supabase.from('blogs').select('*').order('created_at', { ascending: false });
            if (options.publishedOnly !== false) {
                query = query.eq('is_published', true);
            }
            if (options.category) {
                query = query.eq('category', options.category);
            }
            const { data, error } = await query;
            if (error) throw error;
            return data;
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_BLOGS) || '[]';
            let blogs = JSON.parse(raw);
            if (options.publishedOnly !== false) {
                blogs = blogs.filter(b => b.is_published);
            }
            if (options.category) {
                blogs = blogs.filter(b => b.category === options.category);
            }
            return blogs;
        }
    }

    async getBlogBySlug(slug) {
        if (this.isCloudConnected && this.supabase) {
            const { data, error } = await this.supabase.from('blogs').select('*').eq('slug', slug).single();
            if (error) throw error;
            return data;
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_BLOGS) || '[]';
            const blogs = JSON.parse(raw);
            return blogs.find(b => b.slug === slug) || null;
        }
    }

    async saveBlog(blogData) {
        if (!blogData.slug) {
            blogData.slug = this.slugify(blogData.title);
        }
        blogData.updated_at = new Date().toISOString();

        if (this.isCloudConnected && this.supabase) {
            if (blogData.id) {
                const { data, error } = await this.supabase.from('blogs').update(blogData).eq('id', blogData.id).select();
                if (error) throw error;
                return data[0];
            } else {
                const { data, error } = await this.supabase.from('blogs').insert([blogData]).select();
                if (error) throw error;
                return data[0];
            }
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_BLOGS) || '[]';
            let blogs = JSON.parse(raw);
            if (blogData.id) {
                const index = blogs.findIndex(b => b.id === blogData.id);
                if (index !== -1) blogs[index] = { ...blogs[index], ...blogData };
            } else {
                blogData.id = 'blog-' + Date.now();
                blogData.created_at = new Date().toISOString();
                blogs.unshift(blogData);
            }
            localStorage.setItem(this.config.STORAGE_KEY_BLOGS, JSON.stringify(blogs));
            return blogData;
        }
    }

    async deleteBlog(id) {
        if (this.isCloudConnected && this.supabase) {
            const { error } = await this.supabase.from('blogs').delete().eq('id', id);
            if (error) throw error;
            return true;
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_BLOGS) || '[]';
            let blogs = JSON.parse(raw);
            blogs = blogs.filter(b => b.id !== id);
            localStorage.setItem(this.config.STORAGE_KEY_BLOGS, JSON.stringify(blogs));
            return true;
        }
    }

    // ==========================================
    // PRODUCTS CRUD
    // ==========================================
    async getProducts(options = {}) {
        if (this.isCloudConnected && this.supabase) {
            let query = this.supabase.from('products').select('*').order('created_at', { ascending: false });
            if (options.publishedOnly !== false) {
                query = query.eq('is_published', true);
            }
            if (options.category) {
                query = query.eq('category', options.category);
            }
            const { data, error } = await query;
            if (error) throw error;
            return data;
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_PRODUCTS) || '[]';
            let prods = JSON.parse(raw);
            if (options.publishedOnly !== false) {
                prods = prods.filter(p => p.is_published);
            }
            if (options.category) {
                prods = prods.filter(p => p.category === options.category);
            }
            return prods;
        }
    }

    async getProductBySlug(slug) {
        if (this.isCloudConnected && this.supabase) {
            const { data, error } = await this.supabase.from('products').select('*').eq('slug', slug).single();
            if (error) throw error;
            return data;
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_PRODUCTS) || '[]';
            const prods = JSON.parse(raw);
            return prods.find(p => p.slug === slug) || null;
        }
    }

    async saveProduct(prodData) {
        if (!prodData.slug) {
            prodData.slug = this.slugify(prodData.name);
        }
        prodData.updated_at = new Date().toISOString();

        if (this.isCloudConnected && this.supabase) {
            if (prodData.id) {
                const { data, error } = await this.supabase.from('products').update(prodData).eq('id', prodData.id).select();
                if (error) throw error;
                return data[0];
            } else {
                const { data, error } = await this.supabase.from('products').insert([prodData]).select();
                if (error) throw error;
                return data[0];
            }
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_PRODUCTS) || '[]';
            let prods = JSON.parse(raw);
            if (prodData.id) {
                const index = prods.findIndex(p => p.id === prodData.id);
                if (index !== -1) prods[index] = { ...prods[index], ...prodData };
            } else {
                prodData.id = 'prod-' + Date.now();
                prodData.created_at = new Date().toISOString();
                prods.unshift(prodData);
            }
            localStorage.setItem(this.config.STORAGE_KEY_PRODUCTS, JSON.stringify(prods));
            return prodData;
        }
    }

    async deleteProduct(id) {
        if (this.isCloudConnected && this.supabase) {
            const { error } = await this.supabase.from('products').delete().eq('id', id);
            if (error) throw error;
            return true;
        } else {
            const raw = localStorage.getItem(this.config.STORAGE_KEY_PRODUCTS) || '[]';
            let prods = JSON.parse(raw);
            prods = prods.filter(p => p.id !== id);
            localStorage.setItem(this.config.STORAGE_KEY_PRODUCTS, JSON.stringify(prods));
            return true;
        }
    }

    // Helper: Slugify text
    slugify(text) {
        return text
            .toString()
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]+/g, '')
            .replace(/\-\-+/g, '-');
    }
}

// Global Singleton Instance
window.suvinDB = new SuvinDBClient();
