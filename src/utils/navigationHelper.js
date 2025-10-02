
/** 
 * Utilitaire pour gérer la navigation dans l'application avec la configuration spécifique Tailwind CSS v4.1.8 et DaisyUI v5.0.43
 * qui semble causer des problèmes avec le routage React standard
 */

/**
 * Stocke les informations du produit à éditer et navigue vers la page d'édition
  @param {number} productId - ID du produit à éditer
 */

export const navigateToProductEdit = (productId) => {
  console.log('Navigation vers édition du produit:', productId);
  
  // Stockage des données de navigation
  sessionStorage.setItem('navigation_action', 'edit_product');
  sessionStorage.setItem('edit_product_id', productId.toString());
  
  // Forcer une navigation complète (reload)
  window.location.href = `/products/edit`;
};

/**
 * Récupère les informations du produit à éditer
 * @returns {Object|null} Les données du produit ou null si pas de navigation active
 */

export const getEditProductInfo = () => {
  const action = sessionStorage.getItem('navigation_action');
  
  if (action === 'edit_product') {
    const productId = sessionStorage.getItem('edit_product_id');
    console.log('Récupération infos édition produit:', productId);
    return { productId: parseInt(productId) };
  }
  
  return null;
};

/**
 * Nettoie les informations de navigation après utilisation
 */

export const clearNavigationInfo = () => {
  sessionStorage.removeItem('navigation_action');
  sessionStorage.removeItem('edit_product_id');
  console.log('Informations de navigation nettoyées');
};

