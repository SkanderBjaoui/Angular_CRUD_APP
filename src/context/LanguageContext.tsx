import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.browse': 'Browse',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.dashboard': 'Dashboard',
    'nav.admin': 'Admin',
    'nav.cart': 'Cart',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.logout': 'Logout',
    'nav.hello': 'Hello',
    
    // Homepage
    'home.title': 'Sea Robots Tunisia',
    'home.subtitle': 'Advanced Marine Robotics for Tunisian Waters',
    'home.description': 'Discover cutting-edge underwater ROVs and surface USVs designed for inspection, research, fisheries, and environmental protection in Tunisia.',
    'home.browse_btn': 'Browse Robots',
    'home.learn_btn': 'Learn More',
    
    // Common
    'common.currency': 'Currency',
    'common.price': 'Price',
    'common.add_to_cart': 'Add to Cart',
    'common.buy_now': 'Buy Now',
    'common.view_details': 'View Details',
    'common.features': 'Features',
    'common.rating': 'Rating',
    'common.reviews': 'Reviews',
    'common.total': 'Total',
    'common.subtotal': 'Subtotal',
    'common.checkout': 'Checkout',
    'common.continue_shopping': 'Continue Shopping',
    'common.remove': 'Remove',
    'common.clear_cart': 'Clear Cart',
    'common.cart_empty': 'Your cart is empty',
    'common.loading': 'Loading...',
    
    // About
    'about.title': 'About Sea Robots TN',
    'about.mission': 'Our Mission',
    'about.team': 'Meet Our Team',
    'about.journey': 'Our Journey',
    'about.values': 'Our Values',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Buying sea robots in Tunisia? We provide quotes in TND/EUR/USD and local support.',
    'contact.send_message': 'Send us a message',
    'contact.get_in_touch': 'Get in touch',
    'contact.faq': 'Frequently Asked Questions',
    
    // Checkout
    'checkout.title': 'Checkout',
    'checkout.billing': 'Billing Information',
    'checkout.payment': 'Payment Method',
    'checkout.order_summary': 'Order Summary',
    'checkout.place_order': 'Place Order',
    'checkout.card': 'Credit Card',
    'checkout.bank_transfer': 'Bank Transfer',
    'checkout.cash_on_delivery': 'Cash on Delivery',
    'checkout.card_number': 'Card Number',
    'checkout.expiry_date': 'Expiry Date',
    'checkout.cardholder_name': 'Cardholder Name',
    'checkout.cvv': 'CVV',
    
    // Dashboard
    'dashboard.title': 'User Dashboard',
    'dashboard.profile': 'Profile Information',
    'dashboard.stats': 'Account Statistics',
    'dashboard.cart': 'Current Cart',
    'dashboard.purchase_history': 'Purchase History',
    'dashboard.edit_profile': 'Edit Profile',
    'dashboard.save_changes': 'Save Changes',
    'dashboard.cancel': 'Cancel',
    'dashboard.total_purchases': 'Total Purchases:',
    'dashboard.total_spent': 'Total Spent:',
    'dashboard.active_bots': 'Active Bots:',
    'dashboard.items_in_cart': 'Items in cart:',
    'dashboard.total_value': 'Total value:',
    'dashboard.no_purchases': 'No purchases yet',
    'dashboard.purchased_on': 'Purchased on',
    
    // Browse Page
    'browse.title': 'Browse Sea Robots',
    'browse.subtitle': 'Discover our collection of advanced marine robotics',
    'browse.filter_by_category': 'Filter by Category',
    'browse.all_categories': 'All Categories',
    'browse.sort_by': 'Sort by',
    'browse.price_low_high': 'Price: Low to High',
    'browse.price_high_low': 'Price: High to Low',
    'browse.rating': 'Rating',
    'browse.newest': 'Newest',
    'browse.search_placeholder': 'Search bots...',
    'browse.price_range': 'Price Range',
    'browse.all_prices': 'All Prices',
    'browse.under': 'Under',
    'browse.results': 'result(s) found',
    
    // Bot Detail
    'bot_detail.add_to_cart': 'Add to Cart',
    'bot_detail.buy_now': 'Buy Now',
    'bot_detail.specifications': 'Specifications',
    'bot_detail.description': 'Description',
    'browse.back_to_browse': 'Back to Browse',
    
    // Home Page
    'home.hero_title': 'Advanced Marine Robotics for Tunisian Waters',
    'home.hero_subtitle': 'Discover cutting-edge underwater ROVs and surface USVs designed for inspection, research, fisheries, and environmental protection in Tunisia.',
    'home.featured_products': 'Featured Products',
    'home.why_choose_us': 'Why Choose Us',
    'home.quality_robots': 'Quality Robots',
    'home.quality_robots_desc': 'Every robot is thoroughly tested and verified for reliability',
    'home.local_support': 'Local Support',
    'home.local_support_desc': '24/7 support in Arabic, French, and English',
    'home.training_programs': 'Training Programs',
    'home.training_programs_desc': 'Comprehensive training for operators and maintenance',
    'home.warranty_coverage': 'Warranty Coverage',
    'home.warranty_coverage_desc': '2-year hardware warranty with extended options',
    
    // How It Works
    'home.how_it_works': 'How It Works',
    'home.step1_title': 'Browse sea robots',
    'home.step1_desc': 'Explore ROVs and USVs tailored for Tunisian waters and operations',
    'home.step2_title': 'Select & purchase',
    'home.step2_desc': 'Choose the right platform with local invoicing and multi-currency pricing',
    'home.step3_title': 'Deploy with local support',
    'home.step3_desc': 'On-site training, Arabic/French documentation, and coastal compliance guidance',
    
    // About Page
    'about.mission_desc': 'Enable safe and efficient operations on Tunisian coasts by providing reliable sea robots, local support, and training.',
    'about.mission_belief': 'We believe marine robotics should be accessible, serviceable locally, and adapted to North African conditions.',
    'about.team_ceo': 'CEO & Founder',
    'about.team_ceo_desc': 'Former AI researcher with 10+ years in machine learning',
    'about.team_cto': 'CTO',
    'about.team_cto_desc': 'Tech veteran specializing in scalable AI infrastructure',
    'about.team_product': 'Head of Product',
    'about.team_product_desc': 'Product strategist focused on user experience and AI adoption',
    
    // Contact Page
    'contact.send_message': 'Send us a message',
    'contact.full_name': 'Full Name',
    'contact.email': 'Email',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.get_in_touch': 'Get in touch',
    'contact.company_info': 'Company Information',
    'contact.business_hours': 'Business Hours',
    'contact.monday_friday': 'Monday - Friday: 9:00 - 18:00 CET',
    'contact.saturday': 'Saturday: 10:00 - 14:00 CET',
    'contact.sunday': 'Sunday: Closed',
    
    // Admin Page
    'admin.title': 'Admin Dashboard',
    'admin.add_new_bot': 'Add New Bot',
    'admin.manage_bots': 'Manage Bots',
    'admin.bot_name': 'Bot Name',
    'admin.price': 'Price ($)',
    'admin.category': 'Category',
    'admin.short_description': 'Short Description',
    'admin.full_description': 'Full Description',
    'admin.features': 'Features (comma-separated)',
    'admin.image_url': 'Image URL (optional)',
    'admin.add_bot': 'Add Bot',
    'admin.update_bot': 'Update Bot',
    'admin.cancel': 'Cancel',
    'admin.edit': 'Edit',
    'admin.delete': 'Delete',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.browse': 'Parcourir',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.dashboard': 'Tableau de bord',
    'nav.admin': 'Admin',
    'nav.cart': 'Panier',
    'nav.login': 'Connexion',
    'nav.signup': 'S\'inscrire',
    'nav.logout': 'Déconnexion',
    'nav.hello': 'Bonjour',
    
    // Homepage
    'home.title': 'Robots Marins Tunisie',
    'home.subtitle': 'Robotique Marine Avancée pour les Eaux Tunisiennes',
    'home.description': 'Découvrez des ROV sous-marins et des USV de surface de pointe conçus pour l\'inspection, la recherche, la pêche et la protection de l\'environnement en Tunisie.',
    'home.browse_btn': 'Parcourir les Robots',
    'home.learn_btn': 'En savoir plus',
    
    // Common
    'common.currency': 'Devise',
    'common.price': 'Prix',
    'common.add_to_cart': 'Ajouter au Panier',
    'common.buy_now': 'Acheter Maintenant',
    'common.view_details': 'Voir les Détails',
    'common.features': 'Caractéristiques',
    'common.rating': 'Note',
    'common.reviews': 'Avis',
    'common.total': 'Total',
    'common.subtotal': 'Sous-total',
    'common.checkout': 'Commander',
    'common.continue_shopping': 'Continuer les Achats',
    'common.remove': 'Supprimer',
    'common.clear_cart': 'Vider le Panier',
    'common.cart_empty': 'Votre panier est vide',
    'common.loading': 'Chargement...',
    
    // About
    'about.title': 'À propos de Sea Robots TN',
    'about.mission': 'Notre Mission',
    'about.team': 'Rencontrez Notre Équipe',
    'about.journey': 'Notre Parcours',
    'about.values': 'Nos Valeurs',
    
    // Contact
    'contact.title': 'Contactez-nous',
    'contact.subtitle': 'Acheter des robots marins en Tunisie ? Nous fournissons des devis en TND/EUR/USD et un support local.',
    'contact.send_message': 'Envoyez-nous un message',
    'contact.get_in_touch': 'Entrer en contact',
    'contact.faq': 'Questions Fréquemment Posées',
    
    // Checkout
    'checkout.title': 'Commande',
    'checkout.billing': 'Informations de Facturation',
    'checkout.payment': 'Méthode de Paiement',
    'checkout.order_summary': 'Résumé de la Commande',
    'checkout.place_order': 'Passer la Commande',
    'checkout.card': 'Carte de Crédit',
    'checkout.bank_transfer': 'Virement Bancaire',
    'checkout.cash_on_delivery': 'Paiement à la Livraison',
    'checkout.card_number': 'Numéro de Carte',
    'checkout.expiry_date': 'Date d\'Expiration',
    'checkout.cardholder_name': 'Nom du Titulaire',
    'checkout.cvv': 'CVV',
    
    // Dashboard
    'dashboard.title': 'Tableau de Bord Utilisateur',
    'dashboard.profile': 'Informations du Profil',
    'dashboard.stats': 'Statistiques du Compte',
    'dashboard.cart': 'Panier Actuel',
    'dashboard.purchase_history': 'Historique des Achats',
    'dashboard.edit_profile': 'Modifier le Profil',
    'dashboard.save_changes': 'Sauvegarder les Modifications',
    'dashboard.cancel': 'Annuler',
    'dashboard.total_purchases': 'Achats Totaux :',
    'dashboard.total_spent': 'Total Dépensé :',
    'dashboard.active_bots': 'Robots Actifs :',
    'dashboard.items_in_cart': 'Articles dans le panier :',
    'dashboard.total_value': 'Valeur totale :',
    'dashboard.no_purchases': 'Aucun achat pour le moment',
    'dashboard.purchased_on': 'Acheté le',
    
    // Browse Page
    'browse.title': 'Parcourir les Robots Marins',
    'browse.subtitle': 'Découvrez notre collection de robotique marine avancée',
    'browse.filter_by_category': 'Filtrer par Catégorie',
    'browse.all_categories': 'Toutes les Catégories',
    'browse.sort_by': 'Trier par',
    'browse.price_low_high': 'Prix: Bas à Élevé',
    'browse.price_high_low': 'Prix: Élevé à Bas',
    'browse.rating': 'Note',
    'browse.newest': 'Plus Récent',
    'browse.search_placeholder': 'Rechercher des robots...',
    'browse.price_range': 'Plage de Prix',
    'browse.all_prices': 'Tous les Prix',
    'browse.under': 'Moins de',
    'browse.results': 'résultat(s)',
    
    // Bot Detail
    'bot_detail.add_to_cart': 'Ajouter au Panier',
    'bot_detail.buy_now': 'Acheter Maintenant',
    'bot_detail.specifications': 'Spécifications',
    'bot_detail.description': 'Description',
    'browse.back_to_browse': 'Retour à la Navigation',
    
    // Home Page
    'home.hero_title': 'Robotique Marine Avancée pour les Eaux Tunisiennes',
    'home.hero_subtitle': 'Découvrez des ROV sous-marins et des USV de surface de pointe conçus pour l\'inspection, la recherche, la pêche et la protection de l\'environnement en Tunisie.',
    'home.featured_products': 'Produits en Vedette',
    'home.why_choose_us': 'Pourquoi Nous Choisir',
    'home.quality_robots': 'Robots de Qualité',
    'home.quality_robots_desc': 'Chaque robot est soigneusement testé et vérifié pour la fiabilité',
    'home.local_support': 'Support Local',
    'home.local_support_desc': 'Support 24/7 en arabe, français et anglais',
    'home.training_programs': 'Programmes de Formation',
    'home.training_programs_desc': 'Formation complète pour les opérateurs et la maintenance',
    'home.warranty_coverage': 'Couverture de Garantie',
    'home.warranty_coverage_desc': 'Garantie matérielle de 2 ans avec options étendues',
    
    // How It Works
    'home.how_it_works': 'Comment Ça Marche',
    'home.step1_title': 'Parcourir les robots marins',
    'home.step1_desc': 'Explorez les ROV et USV adaptés aux eaux tunisiennes et aux opérations',
    'home.step2_title': 'Sélectionner et acheter',
    'home.step2_desc': 'Choisissez la bonne plateforme avec facturation locale et tarification multi-devises',
    'home.step3_title': 'Déployer avec support local',
    'home.step3_desc': 'Formation sur site, documentation en arabe/français et conseils de conformité côtière',
    
    // About Page
    'about.mission_desc': 'Permettre des opérations sûres et efficaces sur les côtes tunisiennes en fournissant des robots marins fiables, un support local et une formation.',
    'about.mission_belief': 'Nous croyons que la robotique marine devrait être accessible, réparable localement et adaptée aux conditions nord-africaines.',
    'about.team_ceo': 'PDG et Fondateur',
    'about.team_ceo_desc': 'Ancien chercheur en IA avec plus de 10 ans d\'expérience en apprentissage automatique',
    'about.team_cto': 'Directeur Technique',
    'about.team_cto_desc': 'Vétéran de la technologie spécialisé dans l\'infrastructure IA évolutive',
    'about.team_product': 'Responsable Produit',
    'about.team_product_desc': 'Stratège produit axé sur l\'expérience utilisateur et l\'adoption de l\'IA',
    
    // Contact Page
    'contact.send_message': 'Envoyez-nous un message',
    'contact.full_name': 'Nom Complet',
    'contact.email': 'Email',
    'contact.subject': 'Sujet',
    'contact.message': 'Message',
    'contact.send': 'Envoyer le Message',
    'contact.get_in_touch': 'Entrer en contact',
    'contact.company_info': 'Informations de l\'Entreprise',
    'contact.business_hours': 'Heures d\'Ouverture',
    'contact.monday_friday': 'Lundi - Vendredi: 9:00 - 18:00 CET',
    'contact.saturday': 'Samedi: 10:00 - 14:00 CET',
    'contact.sunday': 'Dimanche: Fermé',
    
    // Admin Page
    'admin.title': 'Tableau de Bord Admin',
    'admin.add_new_bot': 'Ajouter un Nouveau Robot',
    'admin.manage_bots': 'Gérer les Robots',
    'admin.bot_name': 'Nom du Robot',
    'admin.price': 'Prix ($)',
    'admin.category': 'Catégorie',
    'admin.short_description': 'Description Courte',
    'admin.full_description': 'Description Complète',
    'admin.features': 'Caractéristiques (séparées par des virgules)',
    'admin.image_url': 'URL de l\'Image (optionnel)',
    'admin.add_bot': 'Ajouter le Robot',
    'admin.update_bot': 'Mettre à Jour le Robot',
    'admin.cancel': 'Annuler',
    'admin.edit': 'Modifier',
    'admin.delete': 'Supprimer',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
