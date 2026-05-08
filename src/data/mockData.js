// Images sourced directly from the design file
export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvyLlCzZqaStsN6B9HQ1MbItLs_1EQlfnU00XsLhhCgaz4O8bHuqXNAP6D8XhDFUaj5lOtFDEE1MYhgoGUM_fHyBXGqHntQPk9i1s9WX1bnwCkEEuHT0HGAqcGsGdvybxySXCsODIWrieLFAENlc6Z9xl2vC_-EgVy3lQUHrCRpX1HEkjwChxbBUz48efzAg7soVJB47sQnBFSoxiUyQey1gZzjxDZYYBTVJtWdawKGPqCp2PI4l3XTYlaYEgwudbwMaMOoLOVy74';

export const categories = [
  {
    id: 1, slug: 'rugs',
    name: { fr: 'Tapis Berbère', ar: 'السجاد البربري', en: 'Berber Rugs' },
    label: 'Hand-Woven', span: 'md:col-span-2 md:row-span-2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBM8YcP9F9A70ZdiRIsFc64WD3CJUZErE4Gp8cwM99Y95BZJKYWWWUysHXpl5wAX01TITLiNV-hjxNR1M4bvSQnB3MLePELM-nD3kRxIpu05AyLNlgUwmFNrBRqEWdZ1UyH208176lb8udCfHwkKGSGJDGDAQLXTQqQPf3W0YkW2qsp8oqZip9Df0xCGZ1TTOq135Ftpo9UnsdeH5drZ4DN-SIMFXLFZlWpkN01fULfArY2FU86Sq_FRUvYMyok8aXU7-gIpyQWIWo',
  },
  {
    id: 2, slug: 'ceramics',
    name: { fr: 'Art Céramique', ar: 'السيراميك', en: 'Ceramic Art' },
    label: 'Hand-painted in the heart of Fes', span: 'md:col-span-2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJtMmy9PFXVBqwXALcVz2aBDTV19uhpzwRLyGn1CYUp9pYgcC0NRVAW8e2j4Bm_G79Y9Mqsu8t86p69YNxpfrMGYuQF9cJciUS2_RZMHN0Po0bmmW0Uf__JLUHY1bocARzPCnrZKARtnlQbBjQafSd5UOoCAoJ-vSbr8WQGNopTgzlyfsbXoS4FY5Jxglk4vpnwmzrEHz3dyXLBbZFTQh5QHwtKcdbCV9Oyl2Lml4Aw_6H3jLK6nDDZ7Vm9cLzl5NodlbYKdZKGvI',
  },
  {
    id: 3, slug: 'leather',
    name: { fr: 'Maroquinerie', ar: 'الجلديات', en: 'Leather Goods' },
    label: 'Tanneries of Fes', span: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkmTIxXdx9PkKG1y4i3xpWaHa4nNatV-092PNOoNubu1Fu8H3iZphs53i5Rrsx56f71neLZyDWo7jtaVI1PP66q2CymrOJH7j1VS_aplgfTei8FwtOGqEvGdn0-qmW6Vt9o69jtjwS1UxYmTs59LaqRy2D0IJsWWPvmwqJQQu9MvhGn1nMaY42FINqlik8BYpL1s3CtkaNE5DKTbUc8ZRqD-aLk0JX0lo2hDsNMK13nZh2TQMCWpPenkE73tQXlV9PmDnhW-CYsUw',
  },
  {
    id: 4, slug: 'lighting',
    name: { fr: 'Luminaires', ar: 'الإنارة', en: 'Lighting' },
    label: 'Brass & Copper', span: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCYKVeGLE2UBLezoV6IQJfm4mubpMPXpVVEUZYr1Or2-wDSa3AVGwExoI4FcJVa_VSTfr24nV47xTmkeycqebz_mrxdMGOACZLL-NCHbPf4Gj26WD54xeP17PcgyF-yToe86O2KTFGny1DFSxKYPOSaNTdqDSCVRt_pbXyGv2KM9AcHCID9IsiqPA95Dvpgsa0ZzkC39EfTbOKiqZjRrRLQ5EWZ6R-PfihsxzNzqU11X5GsHhMvCq1alofeKkLRyJ23U2if5QNfZY',
  },
];

export const products = [
  {
    id: 1, name: 'Sabra Silk Cushion', price: 850, usd: 85, currency: 'MAD',
    artisan: 'Artisan Ahmed, Fes', categorySlug: 'rugs', categoryId: 1,
    rating: 4.9, reviews: 120, isAuthentic: true, isNew: true, storeId: 1, popularity: 88,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtM1cvfMjyj0GKzf5FGsKIAlzxHX5IvSnQuXFsYsycNtnvit7xe6rCdIGH4rAsz_eMAAQ0KjqLSyNPaI-p2Ui7tzGoNItknf_oKRerNg7Ngs2FDdBcRoHT8lnSCtjsiEM-kVvEFzKfipCFAl_UfuWjKF8sKP1PfV-y4kayDucR0UM5mjCZg25ihXJjnS1zw-4zosAUZ-etaE41c3oz8Jxjk8Wdp75p_BUF8UgYdvLBGMTbu6YFDMv8lN6K7ag_tH7qLLYsQ05uG7M',
  },
  {
    id: 2, name: 'Fez Copper Tea Set', price: 1450, usd: 145, currency: 'MAD',
    artisan: 'The Metalsmiths Guild', categorySlug: 'lighting', categoryId: 4,
    rating: 5.0, reviews: 45, isAuthentic: true, isNew: true, storeId: 2, popularity: 95,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVGCF_6qvUzzPsn2CF9f6qRuWvisZjZYs0mb797LrtwGWsuHQf-fXCw3qlI2RDZ617L-HLVPLUtdJPMG2TiSgIu5Eo5fFmlxYFOv2x25gNa1N1UeiQIyftbuZReVCHbmJmtEdv9Ymrg5rxzZ-9HiCH62sPz2qwjC70JGPH-IkFU5kJmbI0Rikhq1sk5EHmJlQE84GRN9BmAf6ZeeXS-jtzbFJXo6Q2QaS5rJcLgoFFgcRWYCNWOhqu4A7T8-VyTeQGBmTW7TjY_Xk',
  },
  {
    id: 3, name: 'Yellow Babouche', price: 550, usd: 55, currency: 'MAD',
    artisan: "Karima's Atelier, Marrakesh", categorySlug: 'leather', categoryId: 3,
    rating: 4.8, reviews: 215, isAuthentic: false, isNew: false, storeId: 3, popularity: 80,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4A_yHGUgcCltmf79xTfxeSiQjHO9Yl4fKjRZV-kTFWNQbZjOT6CHdalaj-bG5QyTFTy1pZj-CDLN2X4VutQYeGYYHFMDdepbwyVyjnVei6ce4ph3W5NtXUARIg0d_nMKa6XJSQWEXbzCiQdpgvGLfctM6gwDaZYyixegvCpLM5-dZF4zTPsaZFPwYMDQ4k-C0Irm-_OHlyLAn2qljXatowLaVrIgVLH0eMW3jZ3J4SMkAaFF-7I1hLLMie8IeOhqqU-vIetOMCHs',
  },
  {
    id: 4, name: 'Pure Argan Oil', price: 320, usd: 32, currency: 'MAD',
    artisan: "Atlas Women's Coop", categorySlug: 'ceramics', categoryId: 2,
    rating: 4.9, reviews: 890, isAuthentic: true, isNew: false, storeId: 4, popularity: 99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfdhaRtMfdJcvwfCc6RrjC_jkX-2d1yAVqfC6rlfd1DIC28yw1HVmvxZf4QmjzkvjRY4vyte8HQFtet3fMJ8W0Q8wFS7IJxg5x4mvt4AToL89rmOSvsF99YfOqbAyT5ydXB5T4zx2T77-_5hD9rXV5ImuWzIg1cnrx-Ei3A32w6a1kVHIUDzS8jAWjjwvWfpEss0hMDIf7-bPJGqu8Xk_o7Oq6oH2sewWdYlZmUVPfWIpa2Er4W9cSwj-fybvlnKg3YIVveTxOQtc',
  },
  {
    id: 5, name: 'Beni Ourain Rug', price: 2800, usd: 280, currency: 'MAD',
    artisan: 'Atlas Collective, Midelt', categorySlug: 'rugs', categoryId: 1,
    rating: 5.0, reviews: 67, isAuthentic: true, isNew: false, storeId: 1, popularity: 97,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBM8YcP9F9A70ZdiRIsFc64WD3CJUZErE4Gp8cwM99Y95BZJKYWWWUysHXpl5wAX01TITLiNV-hjxNR1M4bvSQnB3MLePELM-nD3kRxIpu05AyLNlgUwmFNrBRqEWdZ1UyH208176lb8udCfHwkKGSGJDGDAQLXTQqQPf3W0YkW2qsp8oqZip9Df0xCGZ1TTOq135Ftpo9UnsdeH5drZ4DN-SIMFXLFZlWpkN01fULfArY2FU86Sq_FRUvYMyok8aXU7-gIpyQWIWo',
  },
  {
    id: 6, name: 'Blue Zellige Plate', price: 420, usd: 42, currency: 'MAD',
    artisan: 'Atelier Fassi, Fes', categorySlug: 'ceramics', categoryId: 2,
    rating: 4.7, reviews: 143, isAuthentic: true, isNew: true, storeId: 2, popularity: 72,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJtMmy9PFXVBqwXALcVz2aBDTV19uhpzwRLyGn1CYUp9pYgcC0NRVAW8e2j4Bm_G79Y9Mqsu8t86p69YNxpfrMGYuQF9cJciUS2_RZMHN0Po0bmmW0Uf__JLUHY1bocARzPCnrZKARtnlQbBjQafSd5UOoCAoJ-vSbr8WQGNopTgzlyfsbXoS4FY5Jxglk4vpnwmzrEHz3dyXLBbZFTQh5QHwtKcdbCV9Oyl2Lml4Aw_6H3jLK6nDDZ7Vm9cLzl5NodlbYKdZKGvI',
  },
  {
    id: 7, name: 'Brass Lantern', price: 680, usd: 68, currency: 'MAD',
    artisan: 'Souk Semmarine, Marrakesh', categorySlug: 'lighting', categoryId: 4,
    rating: 4.8, reviews: 88, isAuthentic: true, isNew: false, storeId: 3, popularity: 85,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCYKVeGLE2UBLezoV6IQJfm4mubpMPXpVVEUZYr1Or2-wDSa3AVGwExoI4FcJVa_VSTfr24nV47xTmkeycqebz_mrxdMGOACZLL-NCHbPf4Gj26WD54xeP17PcgyF-yToe86O2KTFGny1DFSxKYPOSaNTdqDSCVRt_pbXyGv2KM9AcHCID9IsiqPA95Dvpgsa0ZzkC39EfTbOKiqZjRrRLQ5EWZ6R-PfihsxzNzqU11X5GsHhMvCq1alofeKkLRyJ23U2if5QNfZY',
  },
  {
    id: 8, name: 'Leather Tassel Bag', price: 950, usd: 95, currency: 'MAD',
    artisan: 'Chouara Guild, Fes', categorySlug: 'leather', categoryId: 3,
    rating: 4.9, reviews: 52, isAuthentic: true, isNew: true, storeId: 4, popularity: 91,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkmTIxXdx9PkKG1y4i3xpWaHa4nNatV-092PNOoNubu1Fu8H3iZphs53i5Rrsx56f71neLZyDWo7jtaVI1PP66q2CymrOJH7j1VS_aplgfTei8FwtOGqEvGdn0-qmW6Vt9o69jtjwS1UxYmTs59LaqRy2D0IJsWWPvmwqJQQu9MvhGn1nMaY42FINqlik8BYpL1s3CtkaNE5DKTbUc8ZRqD-aLk0JX0lo2hDsNMK13nZh2TQMCWpPenkE73tQXlV9PmDnhW-CYsUw',
  },
];

export const artisans = [
  {
    id: 1, name: 'Malika Alami', craft: 'Master Weaver, Atlas',
    quote: '"Each knot is a prayer for my ancestors."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8NtQV8RmeKGsYOiwf_gyG87Tm0V3Y37-M3Jbx9aGU4O9Q0iaM2HiXbbwt1cvSl1k1p7KVg8MxKgyHPO5pSOTMyfPtX97qH5HPws6HrUlH_KMJkgP6H1ZQlSR61lxIO0AoYTD0oOt4LvABiDeOsDg8PLD9NJ0HbYWNFeaILJZPnstxu4mXUjJ5j2x8kPng7yAVxWur-06Tf2GvhjlqwCdMQZCfacR7c632M-D_o7vbr5e7HFLYWAVSA8i0Fd4SYEe5djQkkzYZPj8',
  },
  {
    id: 2, name: 'Brahim Benomar', craft: 'Coppersmith, Fes',
    quote: '"The metal speaks, I only listen."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdRb85QamsEqwYHT5ahFldxwCckc4EbXrDbPOzOLiDwoW4uo4nxazUeX3YSa1pzNN7VhanH6em5BCi8MlTKthCxJRgcDjcux4QqNRW_IWEJPHbg3IJiKvhT9Dr1aJci-sihGBgoAtu63AxN87Wu5fgPSQigblA84K8tiMGP7UW1-doy_97dTwC_x6TWqQNAxKRqc6ThP-F15m5p3sVGrYyalLNSMsc-Wz95X9OHAqXxJl6Q2cLW2IGeKYMbf8Oj52kR109HmJ8PVw',
  },
  {
    id: 3, name: 'Laila Mansour', craft: 'Potter, Safi',
    quote: '"We mold our future with clay."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV5reaH625AjA5cY6gXHfQRzqTsKW6TrpNfI3jlWJsSNZWeWbKgw9NoSdNQYWZ0RqN7XJ9SLp8PLnXu4_M2bvrwmAdNBzgH9l_pvHtum1N8ZkJmDtArJVsSF4xbI3WxW-jk9-t-4UfAfeV78nAXI2FsQRS4-0j5WRdgvzIjvWsEYblXG0sTeGJw0PXPdmUoVzbmt8Uwlth3eaaAkof4AWmfRgBaUvw8hx5yF-3tYMvOrnUBeFyjcVSrI-ESPJ23DeqflQGHH1WYsE',
  },
  {
    id: 4, name: 'Youssef Idris', craft: 'Tanner, Fes',
    quote: '"The smell of the leather is my home."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQt5nKfSdVx9xGqg9MCp7alNhhybQUHHZyQ48ElSIXyQXmhptA_w06pX3mlUT-AsQHtVTzN15sLDvKFKDMoUyMGfmOZnhFWrW1j_EJtiYSQ7aaqwqCNvFuP9sL7JO8KWLs-aL6HCRZB80qjrTbSeLf5XegPRR3avaTAAjrOAxK2zIE0QVusYDeAdNC2YJlwXYZJTLRCVd5NnrZMpaX888-bt6RWAfz4YfAue7K1Dz3USu5eaHkKiVvJCYi-BmYi1gbJ_KjMqniopc',
  },
];

export const stores = [
  { id: 1, name: 'Maison Berbère', owner: 'Malika Alami', category: 'Rugs', rating: 4.9, reviews: 234, location: 'Atlas Mountains', description: 'Handwoven rugs from the Atlas, each pattern a cultural story.', image: artisans[0].image, products: [1, 5] },
  { id: 2, name: 'Fassi Metalworks', owner: 'Brahim Benomar', category: 'Metalwork', rating: 4.8, reviews: 189, location: 'Fes el-Bali', description: 'Copper and brass artistry from the ancient medina. Five generations.', image: artisans[1].image, products: [2, 7] },
  { id: 3, name: "Karima's Atelier", owner: 'Laila Mansour', category: 'Leather', rating: 4.7, reviews: 312, location: 'Marrakesh', description: 'Hand-stitched leather goods inspired by the colours of Jemaa el-Fna.', image: artisans[2].image, products: [3, 8] },
  { id: 4, name: 'Atlas Women Coop', owner: 'Youssef Idris', category: 'Natural', rating: 4.9, reviews: 445, location: 'Agadir, Souss', description: 'Organic argan and traditional beauty. Women-led, ethically harvested.', image: artisans[3].image, products: [4, 6] },
];

export const translations = {
  en: {
    nav: { shop: 'Shop', artisans: 'Artisans', story: 'Our Story', collections: 'Collections', login: 'Login', logout: 'Logout', createStore: 'Open a Store', search: 'Search heritage...' },
    hero: { badge: 'Authentic Artisan Marketplace', title: 'Preserving the soul of', highlight: 'Moroccan Craft', subtitle: 'Every piece tells a story of generations. Connect directly with the master artisans of Fes, Marrakesh, and the Atlas Mountains.', cta: 'Explore Collections', cta2: 'Meet the Artisans', spotlight: 'Artisan Spotlights', spotlightText: 'This month, we explore the leather tanneries of Chouara, Fes.' },
    sections: { collections: 'Curated Collections', collectionsSubtitle: 'The finest handcrafted treasures, ethically sourced.', viewAll: 'View All Categories', newArrivals: 'New Arrivals', artisanSelection: 'The Artisan Selection', handsTitle: 'The Hands Behind the Craft', handsSubtitle: 'We empower local communities by providing a global stage for their artistry.', joinTitle: 'Join the Heritage Circle', joinSubtitle: 'Be the first to discover rare collections and support the preservation of Moroccan craftsmanship.', subscribe: 'Subscribe', emailPlaceholder: 'Your email address' },
    product: { authentic: 'Authentic', mad: 'MAD', reviews: 'reviews', addToCart: 'Add to cart' },
    footer: { tagline: 'Authentic artisan marketplace connecting master craftsmen with a global audience.', shop: 'Shop', info: 'Information', contact: 'Contact Us', rights: 'Handcrafted with soul.' },
    auth: { loginTitle: 'Welcome back', signupTitle: 'Join San3a', loginSub: 'Sign in to your account', signupSub: 'Create your free account', email: 'Email', password: 'Password', name: 'Full Name', haveAccount: 'Already have an account?', noAccount: "Don't have an account?", login: 'Sign In', signup: 'Create Account' },
    createStore: { title: 'Open Your Store', sub: 'Join hundreds of artisans reaching a global audience', step1: 'Store Info', step2: 'Images', step3: 'Category', step4: 'Contact', next: 'Continue', back: 'Back', submit: 'Open My Store', storeName: 'Store Name', storeDesc: 'Description', city: 'City', phone: 'Phone', whatsapp: 'WhatsApp', instagram: 'Instagram', imageUrl: 'Logo URL', bannerUrl: 'Banner URL' },
    filters: { all: 'All', search: 'Search products...', sortBy: 'Sort by', newest: 'Newest', popular: 'Most Popular', priceLow: 'Price: Low to High', priceHigh: 'Price: High to Low' },
    stores: { title: 'Meet Our Artisans', subtitle: 'Discover the craftsmen and women behind every piece', search: 'Search artisans...', allCategories: 'All Categories', allRatings: 'All Ratings', rating4: '4+ Stars', rating45: '4.5+ Stars', rating48: '4.8+ Stars' },
  },
  fr: {
    nav: { shop: 'Boutique', artisans: 'Artisans', story: 'Notre Histoire', collections: 'Collections', login: 'Connexion', logout: 'Déconnexion', createStore: 'Ouvrir une boutique', search: 'Rechercher...' },
    hero: { badge: 'Marché Artisanal Authentique', title: 'Préserver l\'âme de', highlight: 'l\'Artisanat Marocain', subtitle: 'Chaque pièce raconte une histoire de générations. Connectez-vous directement avec les maîtres artisans de Fès, Marrakech et l\'Atlas.', cta: 'Explorer les Collections', cta2: 'Rencontrer les Artisans', spotlight: 'À la Une', spotlightText: 'Ce mois, nous explorons les tanneries de Chouara, Fès.' },
    sections: { collections: 'Collections Curées', collectionsSubtitle: 'Les plus beaux trésors faits main, sourcés éthiquement.', viewAll: 'Voir toutes les catégories', newArrivals: 'Nouveautés', artisanSelection: 'La Sélection Artisanale', handsTitle: 'Les Mains Derrière l\'Art', handsSubtitle: 'Nous donnons une scène mondiale aux artisans locaux.', joinTitle: 'Rejoignez le Cercle du Patrimoine', joinSubtitle: 'Soyez le premier à découvrir les collections rares et à soutenir l\'artisanat marocain.', subscribe: 'S\'abonner', emailPlaceholder: 'Votre adresse email' },
    product: { authentic: 'Authentique', mad: 'MAD', reviews: 'avis', addToCart: 'Ajouter au panier' },
    footer: { tagline: 'Marché artisanal authentique connectant les maîtres artisans au monde entier.', shop: 'Boutique', info: 'Informations', contact: 'Nous Contacter', rights: 'Fabriqué avec âme.' },
    auth: { loginTitle: 'Bon retour', signupTitle: 'Rejoindre San3a', loginSub: 'Connectez-vous à votre compte', signupSub: 'Créez votre compte gratuit', email: 'Email', password: 'Mot de passe', name: 'Nom complet', haveAccount: 'Vous avez déjà un compte?', noAccount: 'Pas encore de compte?', login: 'Se connecter', signup: 'Créer un compte' },
    createStore: { title: 'Ouvrez Votre Boutique', sub: 'Rejoignez des centaines d\'artisans qui atteignent un public mondial', step1: 'Infos', step2: 'Images', step3: 'Catégorie', step4: 'Contact', next: 'Continuer', back: 'Retour', submit: 'Ouvrir ma boutique', storeName: 'Nom de la boutique', storeDesc: 'Description', city: 'Ville', phone: 'Téléphone', whatsapp: 'WhatsApp', instagram: 'Instagram', imageUrl: 'URL du logo', bannerUrl: 'URL de la bannière' },
    filters: { all: 'Tout', search: 'Rechercher des produits...', sortBy: 'Trier par', newest: 'Plus récent', popular: 'Plus populaire', priceLow: 'Prix croissant', priceHigh: 'Prix décroissant' },
    stores: { title: 'Rencontrez Nos Artisans', subtitle: 'Découvrez les artisans derrière chaque pièce', search: 'Rechercher des artisans...', allCategories: 'Toutes les catégories', allRatings: 'Toutes les notes', rating4: '4+ Étoiles', rating45: '4.5+ Étoiles', rating48: '4.8+ Étoiles' },
  },
  ar: {
    nav: { shop: 'المتجر', artisans: 'الحرفيون', story: 'قصتنا', collections: 'المجموعات', login: 'دخول', logout: 'خروج', createStore: 'افتح متجرك', search: 'ابحث...' },
    hero: { badge: 'سوق الحرف الأصيل', title: 'الحفاظ على روح', highlight: 'الحرف المغربية', subtitle: 'كل قطعة تحكي قصة أجيال. تواصل مباشرة مع أساتذة الحرف من فاس ومراكش وجبال الأطلس.', cta: 'استكشف المجموعات', cta2: 'قابل الحرفيين', spotlight: 'أضواء الحرفيين', spotlightText: 'هذا الشهر، نستكشف مدابغ الشوارة في فاس.' },
    sections: { collections: 'مجموعات منتقاة', collectionsSubtitle: 'أجمل الكنوز المصنوعة يدوياً، مصدرها أخلاقي.', viewAll: 'عرض كل الفئات', newArrivals: 'وصل حديثاً', artisanSelection: 'اختيار الحرفيين', handsTitle: 'الأيادي خلف الفن', handsSubtitle: 'نمنح الحرفيين المحليين منصة عالمية.', joinTitle: 'انضم إلى دائرة التراث', joinSubtitle: 'كن أول من يكتشف المجموعات النادرة ويدعم الحرف المغربية.', subscribe: 'اشترك', emailPlaceholder: 'بريدك الإلكتروني' },
    product: { authentic: 'أصيل', mad: 'درهم', reviews: 'تقييم', addToCart: 'أضف للسلة' },
    footer: { tagline: 'سوق حرف أصيل يربط الحرفيين بالعالم.', shop: 'المتجر', info: 'معلومات', contact: 'تواصل معنا', rights: 'صُنع بروح.' },
    auth: { loginTitle: 'مرحباً بعودتك', signupTitle: 'انضم إلى صانع', loginSub: 'سجّل دخولك', signupSub: 'أنشئ حسابك المجاني', email: 'البريد', password: 'كلمة المرور', name: 'الاسم الكامل', haveAccount: 'لديك حساب بالفعل؟', noAccount: 'ليس لديك حساب؟', login: 'دخول', signup: 'إنشاء حساب' },
    createStore: { title: 'افتح متجرك', sub: 'انضم لمئات الحرفيين الذين يصلون لجمهور عالمي', step1: 'معلومات', step2: 'صور', step3: 'الفئة', step4: 'التواصل', next: 'التالي', back: 'رجوع', submit: 'فتح متجري', storeName: 'اسم المتجر', storeDesc: 'وصف', city: 'المدينة', phone: 'الهاتف', whatsapp: 'واتساب', instagram: 'إنستغرام', imageUrl: 'رابط الشعار', bannerUrl: 'رابط البانر' },
    filters: { all: 'الكل', search: 'ابحث عن منتجات...', sortBy: 'ترتيب حسب', newest: 'الأحدث', popular: 'الأكثر شعبية', priceLow: 'السعر: من الأقل', priceHigh: 'السعر: من الأعلى' },
    stores: { title: 'تعرف على حرفيينا', subtitle: 'اكتشف الحرفيين خلف كل قطعة', search: 'ابحث عن حرفيين...', allCategories: 'كل الفئات', allRatings: 'كل التقييمات', rating4: '4+ نجوم', rating45: '4.5+ نجوم', rating48: '4.8+ نجوم' },
  },
};
