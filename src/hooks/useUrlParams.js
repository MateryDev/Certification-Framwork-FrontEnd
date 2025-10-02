
// Hook personnalisé pour extraire les paramètres d'URL
import { useEffect, useState } from 'react';

export function useUrlParams() {
  const [params, setParams] = useState({});
  
  useEffect(() => {
    // Fonction pour extraire les paramètres de l'URL
    const extractParams = () => {
      const path = window.location.pathname;
      console.log('Analyse du chemin:', path);
      
      // Pour une URL comme /products/123/edit
      const pathSegments = path.split('/').filter(segment => segment !== '');
      console.log('Segments du chemin:', pathSegments);
      
      const extractedParams = {};
      
      // Extraction de l'ID du produit pour l'URL /products/:id/edit
      if (pathSegments[0] === 'products' && pathSegments.length >= 2) {
        extractedParams.productId = pathSegments[1];
        console.log('ID de produit extrait:', extractedParams.productId);
      }
      
      // Extraction de l'ID du producteur pour l'URL /producer/:producerId/products
      if (pathSegments[0] === 'producer' && pathSegments.length >= 2) {
        extractedParams.producerId = pathSegments[1];
      }
      
      setParams(extractedParams);
    };
    
    extractParams();
  }, []);
  
  return params;
}
