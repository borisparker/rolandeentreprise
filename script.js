// ROLANDE ENTREPRISE - Main JavaScript File

// Global variables
let currentPage = 'home';
let isMobileMenuOpen = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadPageContent('home');
    updateCurrentYear();
});

// Initialize the application
function initializeApp() {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Set initial navigation state
    updateNavigation();
    
    // Handle initial page load
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'about', 'services', 'gallery', 'contact'].includes(hash)) {
        navigateTo(hash);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(event) {
        const page = event.state?.page || 'home';
        navigateTo(page, false);
    });
    
    // Handle form submissions
    document.addEventListener('submit', handleFormSubmission);
    
    // Handle scroll events for header
    window.addEventListener('scroll', handleScroll);
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
}

// Navigation functions
function navigateTo(page, updateHistory = true) {
    if (currentPage === page) return;
    
    // Hide current page
    const currentPageElement = document.getElementById(currentPage + '-page');
    if (currentPageElement) {
        currentPageElement.classList.remove('active');
        currentPageElement.classList.add('hidden');
    }
    
    // Show new page
    const newPageElement = document.getElementById(page + '-page');
    if (newPageElement) {
        newPageElement.classList.remove('hidden');
        newPageElement.classList.add('active');
        
        // Load page content if not already loaded
        if (!newPageElement.innerHTML.trim()) {
            loadPageContent(page);
        }
    }
    
    // Update current page
    currentPage = page;
    
    // Update navigation
    updateNavigation();
    
    // Update URL
    if (updateHistory) {
        const url = page === 'home' ? '#' : '#' + page;
        history.pushState({ page }, '', url);
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close mobile menu if open
    closeMobileMenu();
}

// Load page content
async function loadPageContent(page) {
    const pageElement = document.getElementById(page + '-page');
    if (!pageElement) return;
    
    try {
        let content = '';
        
        switch (page) {
            case 'about':
                content = await loadAboutPage();
                break;
            case 'services':
                content = await loadServicesPage();
                break;
            case 'gallery':
                content = await loadGalleryPage();
                break;
            case 'contact':
                content = await loadContactPage();
                break;
            default:
                return; // Home page is already in HTML
        }
        
        pageElement.innerHTML = content;
        
        // Re-initialize icons after content load
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        
        // Setup page-specific event listeners
        setupPageEventListeners(page);
        
    } catch (error) {
        console.error('Error loading page content:', error);
        showToast('Erreur lors du chargement de la page', 'error');
    }
}

// Load About page content
async function loadAboutPage() {
    return `
        <div class="min-h-screen">
            <!-- Hero Section -->
            <section class="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
                <div class="container mx-auto px-4">
                    <div class="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
                        <h1 class="text-5xl md:text-6xl font-bold text-gradient">
                            À Propos de Nous
                        </h1>
                        <p class="text-xl text-muted-foreground leading-relaxed">
                            ROLANDE ENTREPRISE est une société camerounaise polyvalente, 
                            dédiée à l'excellence et à la satisfaction de ses clients depuis sa création.
                        </p>
                    </div>
                </div>
            </section>

            <!-- Story Section -->
            <section class="section-padding">
                <div class="container mx-auto">
                    <div class="grid md:grid-cols-2 gap-12 items-center">
                        <div class="space-y-6 animate-slide-in-left">
                            <h2 class="text-4xl font-bold">Notre Histoire</h2>
                            <div class="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    Basée à Bonabéri, Entrée Ndobo au Cameroun, ROLANDE ENTREPRISE s'est 
                                    imposée comme un acteur majeur dans de nombreux secteurs d'activités. 
                                    Notre vision était simple : créer une entreprise capable de répondre 
                                    aux besoins diversifiés du marché camerounais.
                                </p>
                                <p>
                                    Aujourd'hui, nous sommes fiers d'offrir une gamme complète de services 
                                    allant du commerce général à l'immobilier, en passant par la restauration, 
                                    le transport et bien d'autres secteurs. Cette polyvalence fait de nous 
                                    un partenaire de choix pour les particuliers et les entreprises.
                                </p>
                                <p>
                                    Notre équipe dévouée travaille sans relâche pour maintenir les plus hauts 
                                    standards de qualité et d'intégrité dans toutes nos opérations.
                                </p>
                            </div>
                        </div>

                        <div class="relative animate-slide-in-right">
                            <div class="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary p-1">
                                <div class="w-full h-full rounded-xl bg-card flex items-center justify-center">
                                    <div class="text-center space-y-6 p-8">
                                        <div class="space-y-4">
                                            <div class="text-5xl font-bold text-gradient">15+</div>
                                            <p class="text-lg font-semibold">Secteurs d'Activités</p>
                                        </div>
                                        <div class="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                                        <div class="space-y-4">
                                            <div class="text-5xl font-bold text-gradient">100%</div>
                                            <p class="text-lg font-semibold">Engagement Qualité</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Mission & Vision -->
            <section class="section-padding bg-muted/30">
                <div class="container mx-auto">
                    <div class="grid md:grid-cols-2 gap-8 mb-16">
                        <div class="card animate-fade-in">
                            <div class="p-8 space-y-4">
                                <div class="icon-container primary">
                                    <i data-lucide="target" class="w-8 h-8"></i>
                                </div>
                                <h2 class="text-3xl font-bold">Notre Mission</h2>
                                <p class="text-muted-foreground leading-relaxed">
                                    Fournir des services et des produits de qualité supérieure dans tous 
                                    nos domaines d'expertise, tout en contribuant au développement 
                                    économique du Cameroun. Nous nous engageons à être un partenaire 
                                    fiable et innovant pour tous nos clients.
                                </p>
                            </div>
                        </div>

                        <div class="card animate-fade-in" style="animation-delay: 200ms;">
                            <div class="p-8 space-y-4">
                                <div class="icon-container accent">
                                    <i data-lucide="eye" class="w-8 h-8"></i>
                                </div>
                                <h2 class="text-3xl font-bold">Notre Vision</h2>
                                <p class="text-muted-foreground leading-relaxed">
                                    Devenir la référence en matière d'excellence et de polyvalence au Cameroun 
                                    et en Afrique centrale. Nous aspirons à créer de la valeur durable pour 
                                    nos clients, nos employés et nos communautés, tout en maintenant les plus 
                                    hauts standards éthiques.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Values -->
            <section class="section-padding">
                <div class="container mx-auto">
                    <div class="text-center mb-12 space-y-4 animate-fade-in">
                        <h2 class="text-4xl md:text-5xl font-bold">Nos Valeurs</h2>
                        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Les principes qui guident chacune de nos actions et décisions
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="card-hover card animate-fade-in-up" style="animation-delay: 0ms;">
                            <div class="p-6 space-y-4 text-center">
                                <div class="icon-container primary mx-auto">
                                    <i data-lucide="target" class="w-8 h-8"></i>
                                </div>
                                <h3 class="text-xl font-semibold">Excellence</h3>
                                <p class="text-muted-foreground text-sm">
                                    Nous visons l'excellence dans chaque projet et chaque service que nous offrons.
                                </p>
                            </div>
                        </div>

                        <div class="card-hover card animate-fade-in-up" style="animation-delay: 100ms;">
                            <div class="p-6 space-y-4 text-center">
                                <div class="icon-container secondary mx-auto">
                                    <i data-lucide="heart" class="w-8 h-8"></i>
                                </div>
                                <h3 class="text-xl font-semibold">Intégrité</h3>
                                <p class="text-muted-foreground text-sm">
                                    L'honnêteté et la transparence sont au cœur de nos relations commerciales.
                                </p>
                            </div>
                        </div>

                        <div class="card-hover card animate-fade-in-up" style="animation-delay: 200ms;">
                            <div class="p-6 space-y-4 text-center">
                                <div class="icon-container accent mx-auto">
                                    <i data-lucide="users" class="w-8 h-8"></i>
                                </div>
                                <h3 class="text-xl font-semibold">Collaboration</h3>
                                <p class="text-muted-foreground text-sm">
                                    Nous travaillons en partenariat avec nos clients pour leur réussite.
                                </p>
                            </div>
                        </div>

                        <div class="card-hover card animate-fade-in-up" style="animation-delay: 300ms;">
                            <div class="p-6 space-y-4 text-center">
                                <div class="icon-container primary mx-auto">
                                    <i data-lucide="eye" class="w-8 h-8"></i>
                                </div>
                                <h3 class="text-xl font-semibold">Innovation</h3>
                                <p class="text-muted-foreground text-sm">
                                    Nous adoptons les meilleures pratiques et restons à la pointe de notre secteur.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Team Section -->
            <section class="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
                <div class="container mx-auto text-center">
                    <div class="max-w-3xl mx-auto space-y-6 animate-fade-in">
                        <h2 class="text-4xl md:text-5xl font-bold">Notre Équipe</h2>
                        <p class="text-lg text-muted-foreground leading-relaxed">
                            ROLANDE ENTREPRISE est composée d'une équipe de professionnels 
                            passionnés et dévoués, experts dans leurs domaines respectifs. 
                            Ensemble, nous travaillons pour offrir à nos clients l'excellence 
                            qu'ils méritent.
                        </p>
                        <p class="text-muted-foreground">
                            Notre force réside dans notre capacité à collaborer efficacement 
                            et à nous adapter rapidement aux besoins changeants de nos clients 
                            et du marché.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    `;
}

// Load Services page content
async function loadServicesPage() {
    return `
        <div class="min-h-screen">
            <!-- Hero Section -->
            <section class="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
                <div class="container mx-auto px-4">
                    <div class="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
                        <h1 class="text-5xl md:text-6xl font-bold text-gradient">
                            Nos Services
                        </h1>
                        <p class="text-xl text-muted-foreground leading-relaxed">
                            Une gamme complète de services pour répondre à tous vos besoins professionnels 
                            et personnels. Découvrez comment nous pouvons vous accompagner dans vos projets.
                        </p>
                    </div>
                </div>
            </section>

            <!-- Services Grid -->
            <section class="section-padding">
                <div class="container mx-auto">
                    <div class="grid gap-8">
                        <!-- Commerce Général -->
                        <div class="service-card animate-fade-in-up" style="animation-delay: 0ms;">
                            <div class="grid md:grid-cols-3 gap-6">
                                <div class="md:col-span-1">
                                    <img src="assets/commerce.jpg" alt="Commerce Général" class="w-full h-full object-cover rounded-lg">
                                </div>
                                <div class="md:col-span-2">
                                    <div class="flex items-center space-x-4 mb-4">
                                        <div class="icon-container primary">
                                            <i data-lucide="shopping-cart" class="w-7 h-7"></i>
                                        </div>
                                        <h3 class="text-2xl font-bold">Commerce Général & Import-Export</h3>
                                    </div>
                                    <p class="text-muted-foreground leading-relaxed mb-4">
                                        Nous facilitons vos échanges commerciaux internationaux avec une expertise en import-export. 
                                        Notre réseau étendu et notre connaissance du marché vous garantissent des transactions fluides et rentables.
                                    </p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Import-Export</span>
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Brocante</span>
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Friperie</span>
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Commerce de gros</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Immobilier -->
                        <div class="service-card animate-fade-in-up" style="animation-delay: 50ms;">
                            <div class="grid md:grid-cols-3 gap-6">
                                <div class="md:col-span-1">
                                    <img src="assets/immobilier.jpg" alt="Immobilier" class="w-full h-full object-cover rounded-lg">
                                </div>
                                <div class="md:col-span-2">
                                    <div class="flex items-center space-x-4 mb-4">
                                        <div class="icon-container secondary">
                                            <i data-lucide="building-2" class="w-7 h-7"></i>
                                        </div>
                                        <h3 class="text-2xl font-bold">Immobilier</h3>
                                    </div>
                                    <p class="text-muted-foreground leading-relaxed mb-4">
                                        Des solutions immobilières complètes pour vos projets de vente, d'achat ou de location. 
                                        Nous vous accompagnons dans toutes vos démarches immobilières avec professionnalisme et expertise.
                                    </p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Vente de propriétés</span>
                                        <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Location</span>
                                        <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Conseil immobilier</span>
                                        <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Gestion</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Transport -->
                        <div class="service-card animate-fade-in-up" style="animation-delay: 100ms;">
                            <div class="grid md:grid-cols-3 gap-6">
                                <div class="md:col-span-1">
                                    <img src="assets/transport.jpg" alt="Transport" class="w-full h-full object-cover rounded-lg">
                                </div>
                                <div class="md:col-span-2">
                                    <div class="flex items-center space-x-4 mb-4">
                                        <div class="icon-container accent">
                                            <i data-lucide="truck" class="w-7 h-7"></i>
                                        </div>
                                        <h3 class="text-2xl font-bold">Transport & Logistique</h3>
                                    </div>
                                    <p class="text-muted-foreground leading-relaxed mb-4">
                                        Services de transport fiables et location de véhicules pour tous vos besoins. 
                                        Notre flotte moderne et notre équipe expérimentée assurent la sécurité et la ponctualité de vos transports.
                                    </p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">Location de véhicules</span>
                                        <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">Transport de marchandises</span>
                                        <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">Logistique</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Restauration -->
                        <div class="service-card animate-fade-in-up" style="animation-delay: 150ms;">
                            <div class="grid md:grid-cols-3 gap-6">
                                <div class="md:col-span-1">
                                    <img src="assets/restaurant.jpg" alt="Restauration" class="w-full h-full object-cover rounded-lg">
                                </div>
                                <div class="md:col-span-2">
                                    <div class="flex items-center space-x-4 mb-4">
                                        <div class="icon-container primary">
                                            <i data-lucide="utensils" class="w-7 h-7"></i>
                                        </div>
                                        <h3 class="text-2xl font-bold">Restauration & Alimentation</h3>
                                    </div>
                                    <p class="text-muted-foreground leading-relaxed mb-4">
                                        Du service traiteur de qualité aux expériences culinaires uniques dans notre restaurant et snack-bar. 
                                        Nous offrons également des services pour vos événements privés et professionnels.
                                    </p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Restaurant</span>
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Snack-bar</span>
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Service traiteur</span>
                                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Boîte de nuit</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Autres services -->
                        <div class="grid md:grid-cols-2 gap-6">
                            <div class="service-card animate-fade-in-up" style="animation-delay: 200ms;">
                                <div class="flex items-center space-x-4 mb-4">
                                    <div class="icon-container secondary">
                                        <i data-lucide="home" class="w-7 h-7"></i>
                                    </div>
                                    <h3 class="text-xl font-bold">Meubles & Électroménager</h3>
                                </div>
                                <p class="text-muted-foreground leading-relaxed mb-4">
                                    Équipez votre maison ou votre bureau avec notre large gamme de meubles et d'électroménagers.
                                </p>
                                <div class="flex flex-wrap gap-2">
                                    <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Vente de meubles</span>
                                    <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Location d'équipements</span>
                                    <span class="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">Électroménager</span>
                                </div>
                            </div>

                            <div class="service-card animate-fade-in-up" style="animation-delay: 250ms;">
                                <div class="flex items-center space-x-4 mb-4">
                                    <div class="icon-container accent">
                                        <i data-lucide="briefcase" class="w-7 h-7"></i>
                                    </div>
                                    <h3 class="text-xl font-bold">Services Professionnels</h3>
                                </div>
                                <p class="text-muted-foreground leading-relaxed mb-4">
                                    Un accompagnement complet dans vos démarches administratives et financières.
                                </p>
                                <div class="flex flex-wrap gap-2">
                                    <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">Comptabilité</span>
                                    <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">Finance</span>
                                    <span class="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">Immigration</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- CTA Section -->
            <section class="section-padding bg-gradient-to-r from-primary via-accent to-secondary text-white">
                <div class="container mx-auto text-center space-y-6">
                    <h2 class="text-4xl md:text-5xl font-bold animate-fade-in">
                        Besoin d'un de Nos Services ?
                    </h2>
                    <p class="text-xl max-w-2xl mx-auto opacity-95 animate-fade-in-up">
                        Contactez-nous dès maintenant pour discuter de votre projet
                    </p>
                    <button onclick="navigateTo('contact')" class="btn-primary text-lg px-12 py-6 animate-scale-in">
                        Demander un devis
                    </button>
                </div>
            </section>
        </div>
    `;
}

// Load Gallery page content
async function loadGalleryPage() {
    return `
        <div class="min-h-screen">
            <!-- Hero Section -->
            <section class="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
                <div class="container mx-auto px-4">
                    <div class="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
                        <h1 class="text-5xl md:text-6xl font-bold text-gradient">
                            Galerie
                        </h1>
                        <p class="text-xl text-muted-foreground leading-relaxed">
                            Découvrez nos réalisations et nos espaces à travers cette galerie d'images.
                        </p>
                    </div>
                </div>
            </section>

            <!-- Gallery Grid -->
            <section class="section-padding">
                <div class="container mx-auto">
                    <div class="gallery-grid">
                        <div class="gallery-item animate-fade-in-up" style="animation-delay: 0ms;">
                            <img src="assets/commerce.jpg" alt="Commerce Général" loading="lazy">
                            <div class="p-4">
                                <h3 class="font-semibold">Commerce Général</h3>
                                <p class="text-sm text-muted-foreground">Nos espaces de vente et d'exposition</p>
                            </div>
                        </div>

                        <div class="gallery-item animate-fade-in-up" style="animation-delay: 100ms;">
                            <img src="assets/immobilier.jpg" alt="Immobilier" loading="lazy">
                            <div class="p-4">
                                <h3 class="font-semibold">Immobilier</h3>
                                <p class="text-sm text-muted-foreground">Propriétés et projets immobiliers</p>
                            </div>
                        </div>

                        <div class="gallery-item animate-fade-in-up" style="animation-delay: 200ms;">
                            <img src="assets/transport.jpg" alt="Transport" loading="lazy">
                            <div class="p-4">
                                <h3 class="font-semibold">Transport</h3>
                                <p class="text-sm text-muted-foreground">Notre flotte de véhicules</p>
                            </div>
                        </div>

                        <div class="gallery-item animate-fade-in-up" style="animation-delay: 300ms;">
                            <img src="assets/restaurant.jpg" alt="Restauration" loading="lazy">
                            <div class="p-4">
                                <h3 class="font-semibold">Restauration</h3>
                                <p class="text-sm text-muted-foreground">Nos espaces de restauration</p>
                            </div>
                        </div>

                        <div class="gallery-item animate-fade-in-up" style="animation-delay: 400ms;">
                            <img src="assets/hero-bg.jpg" alt="Bureau principal" loading="lazy">
                            <div class="p-4">
                                <h3 class="font-semibold">Bureau Principal</h3>
                                <p class="text-sm text-muted-foreground">Notre siège à Bonabéri</p>
                            </div>
                        </div>

                        <div class="gallery-item animate-fade-in-up" style="animation-delay: 500ms;">
                            <img src="assets/logo-with-bg.png" alt="Logo ROLANDE" loading="lazy">
                            <div class="p-4">
                                <h3 class="font-semibold">Notre Identité</h3>
                                <p class="text-sm text-muted-foreground">L'identité visuelle de l'entreprise</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `;
}

// Load Contact page content
async function loadContactPage() {
    return `
        <div class="min-h-screen">
            <!-- Hero Section -->
            <section class="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
                <div class="container mx-auto px-4">
                    <div class="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
                        <h1 class="text-5xl md:text-6xl font-bold text-gradient">
                            Contactez-Nous
                        </h1>
                        <p class="text-xl text-muted-foreground leading-relaxed">
                            Nous sommes à votre écoute. N'hésitez pas à nous contacter pour 
                            toute question ou demande d'information.
                        </p>
                    </div>
                </div>
            </section>

            <!-- Contact Content -->
            <section class="section-padding">
                <div class="container mx-auto">
                    <div class="grid lg:grid-cols-3 gap-8">
                        <!-- Contact Info -->
                        <div class="lg:col-span-1 space-y-6">
                            <div class="contact-info-card animate-fade-in">
                                <div class="space-y-6">
                                    <div class="flex items-start space-x-4">
                                        <div class="icon-container primary">
                                            <i data-lucide="map-pin" class="w-6 h-6"></i>
                                        </div>
                                        <div>
                                            <h3 class="font-semibold mb-1">Adresse</h3>
                                            <p class="text-sm text-muted-foreground">
                                                Bonabéri, Entrée Ndobo<br />
                                                Cameroun
                                            </p>
                                        </div>
                                    </div>

                                    <div class="flex items-start space-x-4">
                                        <div class="icon-container secondary">
                                            <i data-lucide="phone" class="w-6 h-6"></i>
                                        </div>
                                        <div>
                                            <h3 class="font-semibold mb-1">Téléphone</h3>
                                            <a href="tel:+237691710384" class="text-sm text-primary hover:underline">
                                                +237 691 710 384
                                            </a>
                                        </div>
                                    </div>

                                    <div class="flex items-start space-x-4">
                                        <div class="icon-container accent">
                                            <i data-lucide="mail" class="w-6 h-6"></i>
                                        </div>
                                        <div>
                                            <h3 class="font-semibold mb-1">Email</h3>
                                            <a href="mailto:Brigitteentrepri280@gmail.com" class="text-sm text-primary hover:underline">
                                                Brigitteentrepri280@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- WhatsApp Button -->
                            <a href="https://wa.me/237691710384?text=Bonjour%20ROLANDE%20ENTREPRISE,%20je%20souhaiterais%20obtenir%20plus%20d'informations%20sur%20vos%20services." target="_blank" rel="noopener noreferrer" class="block">
                                <button class="btn-secondary w-full animate-fade-in" style="animation-delay: 200ms;">
                                    <i data-lucide="message-square" class="w-5 h-5"></i>
                                    Contacter via WhatsApp
                                </button>
                            </a>
                        </div>

                        <!-- Contact Form -->
                        <div class="lg:col-span-2">
                            <div class="contact-form animate-fade-in" style="animation-delay: 100ms;">
                                <h2 class="text-2xl font-bold mb-6">Envoyez-nous un Message</h2>
                                <form id="contact-form" class="space-y-6">
                                    <div class="grid md:grid-cols-2 gap-4">
                                        <div class="space-y-2">
                                            <label for="name" class="form-label">Nom complet *</label>
                                            <input type="text" id="name" name="name" class="form-input" placeholder="Votre nom" required>
                                        </div>
                                        <div class="space-y-2">
                                            <label for="email" class="form-label">Email *</label>
                                            <input type="email" id="email" name="email" class="form-input" placeholder="votre@email.com" required>
                                        </div>
                                    </div>

                                    <div class="grid md:grid-cols-2 gap-4">
                                        <div class="space-y-2">
                                            <label for="phone" class="form-label">Téléphone</label>
                                            <input type="tel" id="phone" name="phone" class="form-input" placeholder="+237 XXX XXX XXX">
                                        </div>
                                        <div class="space-y-2">
                                            <label for="subject" class="form-label">Sujet</label>
                                            <input type="text" id="subject" name="subject" class="form-input" placeholder="Objet de votre message">
                                        </div>
                                    </div>

                                    <div class="space-y-2">
                                        <label for="message" class="form-label">Message *</label>
                                        <textarea id="message" name="message" class="form-textarea" placeholder="Décrivez votre demande..." rows="6" required></textarea>
                                    </div>

                                    <button type="submit" class="btn-primary w-full">
                                        <i data-lucide="send" class="w-5 h-5"></i>
                                        Envoyer le Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Map Section -->
            <section class="section-padding bg-muted/30">
                <div class="container mx-auto">
                    <div class="text-center mb-8 space-y-4">
                        <h2 class="text-3xl md:text-4xl font-bold">Notre Localisation</h2>
                        <p class="text-muted-foreground">
                            Bonabéri, Entrée Ndobo - Cameroun
                        </p>
                    </div>
                    <div class="aspect-video rounded-xl overflow-hidden shadow-lg">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.8896234567!2d9.7!3d4.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMDMnMDAuMCJOIDnCsDQyJzAwLjAiRQ!5e0!3m2!1sfr!2scm!4v1234567890"
                            width="100%"
                            height="100%"
                            style="border: 0;"
                            allowfullscreen=""
                            loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade"
                            title="Localisation ROLANDE ENTREPRISE">
                        </iframe>
                    </div>
                </div>
            </section>
        </div>
    `;
}

// Setup page-specific event listeners
function setupPageEventListeners(page) {
    if (page === 'contact') {
        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', handleContactForm);
        }
    }
}

// Handle contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!data.name || !data.email || !data.message) {
        showToast('Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showToast('Veuillez entrer une adresse email valide', 'error');
        return;
    }
    
    // Prepare WhatsApp message
    const phoneNumber = '237691710384'; // Numéro WhatsApp sans le +
    const message = `Bonjour ROLANDE ENTREPRISE,

Nouveau message de contact :

👤 *Nom:* ${data.name}
📧 *Email:* ${data.email}
${data.phone ? `📞 *Téléphone:* ${data.phone}` : ''}
${data.subject ? `📋 *Sujet:* ${data.subject}` : ''}

💬 *Message:*
${data.message}

---
Message envoyé depuis le site web ROLANDE ENTREPRISE`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    showToast('Redirection vers WhatsApp... Votre message sera envoyé automatiquement.', 'success');
    
    // Reset form
    event.target.reset();
}

// Handle form submissions
function handleFormSubmission(event) {
    // This will be called for any form submission
    // Specific handling is done in setupPageEventListeners
}

// Update navigation active state
function updateNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const page = link.getAttribute('data-page');
        const button = link.querySelector('.nav-button') || link.querySelector('span');
        
        if (page === currentPage) {
            if (button) {
                button.classList.add('active');
            }
            link.classList.add('active');
        } else {
            if (button) {
                button.classList.remove('active');
            }
            link.classList.remove('active');
        }
    });
}

// Mobile menu functions
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuButton = document.getElementById('mobile-menu-button');
    
    isMobileMenuOpen = !isMobileMenuOpen;
    
    if (isMobileMenuOpen) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('block');
        menuButton.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
    } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('block');
        menuButton.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
    }
    
    // Re-initialize icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function closeMobileMenu() {
    if (isMobileMenuOpen) {
        toggleMobileMenu();
    }
}

// Handle scroll events
function handleScroll() {
    const header = document.getElementById('header');
    const scrollToTopButton = document.getElementById('scroll-to-top');
    
    // Header background on scroll
    if (window.scrollY > 100) {
        header.classList.add('bg-background/95');
    } else {
        header.classList.remove('bg-background/95');
    }
    
    // Show/hide scroll to top button
    if (window.scrollY > 300) {
        scrollToTopButton.classList.add('visible');
    } else {
        scrollToTopButton.classList.remove('visible');
    }
}

// Handle window resize
function handleResize() {
    // Close mobile menu on desktop
    if (window.innerWidth >= 768 && isMobileMenuOpen) {
        closeMobileMenu();
    }
}

// Update current year in footer
function updateCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Toast notification system
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="flex items-center space-x-2">
            <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : 'info'}" class="w-5 h-5"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Re-initialize icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Remove toast after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

// Smooth scroll for anchor links
document.addEventListener('click', function(event) {
    if (event.target.matches('a[href^="#"]')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Scroll to top function
function scrollToTop() {
    // Animation fluide vers le haut
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    // Animation du bouton pendant le scroll
    const scrollToTopButton = document.getElementById('scroll-to-top');
    const icon = scrollToTopButton.querySelector('i');
    
    // Animation de l'icône
    icon.style.transform = 'rotate(180deg)';
    setTimeout(() => {
        icon.style.transform = 'rotate(0deg)';
    }, 300);
}

// Export functions for global access
window.navigateTo = navigateTo;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;
window.scrollToTop = scrollToTop;

