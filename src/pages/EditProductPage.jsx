import React, { useState, useEffect } from 'react';
import ProductForm from '../components/products/ProductForm';
import { getProductById, updateProduct } from '../api/products';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getEditProductInfo, clearNavigationInfo } from '../utils/navigationHelper';

const EditProductPage = () => {
  const { isAuthenticated, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);
  const [productId, setProductId] = useState(null);
  
  // Approche multiple pour récupérer l'ID du produit à éditer
  useEffect(() => {
    console.log('Démarrage de la récupération de l\'ID du produit...');
    
    // 1. Essayer de récupérer l'ID depuis les paramètres de la requête
    const urlParams = new URLSearchParams(window.location.search);
    const idFromParams = urlParams.get('id');
    
    if (idFromParams) {
      console.log('ID trouvé dans les paramètres de requête:', idFromParams);
      setProductId(parseInt(idFromParams));
      return;
    }
    
    // 2. Essayer de récupérer l'ID depuis sessionStorage
    const idFromSession = sessionStorage.getItem('editProductId');
    
    if (idFromSession) {
      console.log('ID trouvé dans sessionStorage:', idFromSession);
      setProductId(parseInt(idFromSession));
      
      // Nettoyer le sessionStorage après utilisation
      sessionStorage.removeItem('editProductId');
      return;
    }
    
    // 3. Essayer d'extraire l'ID depuis le chemin de l'URL
    const pathParts = window.location.pathname.split('/');
    console.log('Analyse du chemin de l\'URL:', pathParts);
    
    // Format d'URL: /products/123/edit
    if (pathParts.length >= 3 && pathParts[1] === 'products' && !isNaN(parseInt(pathParts[2]))) {
      const id = parseInt(pathParts[2]);
      console.log('ID extrait du chemin de l\'URL:', id);
      setProductId(id);
      return;
    }
    
    // Aucun ID trouvé
    console.log('Impossible de déterminer l\'ID du produit');
    setError('Produit non spécifié');
    setLoading(false);
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) {
        console.log('Aucun ID de produit disponible');
        setLoading(false);
        setError('Aucun produit spécifié');
        return;
      }

      try {
        console.log('Récupération du produit avec ID:', productId);
        const data = await getProductById(productId);
        console.log('Produit récupéré:', data);
        setProduct(data);
        
        // Vérifier si l'utilisateur est autorisé à modifier ce produit
        if (user && data.producerId !== user.producerId) {
          console.log('Utilisateur non autorisé à modifier ce produit');
          setUnauthorized(true);
        }
      } catch (err) {
        console.error('Erreur lors de la récupération du produit:', err);
        setError(err.message || 'Une erreur est survenue lors du chargement du produit');
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated && productId) {
      fetchProduct();
    }
  }, [productId, isAuthenticated, user]);

  const handleSubmit = async (productData) => {
    console.log('Mise à jour du produit ID:', productId);
    return await updateProduct(productId, productData);
  };

  // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = '/login';
    }
  }, [isAuthenticated]);

  // Rediriger vers la page des produits si l'utilisateur n'est pas autorisé
  useEffect(() => {
    if (unauthorized) {
      window.location.href = '/products';
    }
  }, [unauthorized]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Modifier le produit</h1>
      {product && <ProductForm initialData={product} onSubmit={handleSubmit} isEdit={true} />}
    </div>
  );
};

export default EditProductPage;

