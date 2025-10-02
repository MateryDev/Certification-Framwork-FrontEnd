import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getProducerById, deleteProduct, updateProduct } from '../api/products';
import ProductDetail from '../components/products/ProductDetail';
import ProductForm from '../components/products/ProductForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [producer, setProducer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState('');
  const navigate = useNavigate();

  // Fonction de chargement des données réutilisable
  const fetchData = async () => {
    try {
      console.log('Chargement des données du produit ID:', id);
      const fetchedProduct = await getProductById(id);
      console.log('Produit récupéré:', fetchedProduct);
      setProduct(fetchedProduct);
      
      if (fetchedProduct.producerId) {
        const fetchedProducer = await getProducerById(fetchedProduct.producerId);
        console.log('Producteur récupéré:', fetchedProducer);
        setProducer(fetchedProducer);
      }
      
      setLoading(false);
    } catch (err) {
      console.error('Erreur lors du chargement:', err);
      setError(err.message || 'Une erreur est survenue lors du chargement du produit');
      setLoading(false);
    }
  };

  // Chargement initial
  useEffect(() => {
    fetchData();
  }, [id]);
  
  // Effet pour détecter les changements dans localStorage et rafraîchir les données
  useEffect(() => {
    // Écouter les changements dans localStorage
    const handleStorageChange = () => {
      console.log('LocalStorage modifié, rechargement des données du produit');
      fetchData();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Nettoyer l'écouteur d'événements
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Fonction pour basculer en mode édition
  const toggleEditMode = () => {
    console.log('Basculement en mode édition pour le produit ID:', id);
    setIsEditMode(!isEditMode);
    setUpdateSuccess('');
  };

  // Fonction pour gérer la mise à jour du produit
  const handleUpdate = async (productData) => {
    try {
      console.log('Mise à jour du produit ID:', id, 'avec données:', productData);
      
      // Force mise à jour directe du localStorage pour garantir la persistance
      try {
        const allProducts = JSON.parse(localStorage.getItem('react_productmarket_products') || '[]');
        const index = allProducts.findIndex(p => p.id === parseInt(id));
        
        if (index !== -1) {
          // Préserver l'ID et le producerId
          const updatedProduct = {
            ...allProducts[index],
            ...productData,
            id: parseInt(id),
            producerId: allProducts[index].producerId
          };
          
          allProducts[index] = updatedProduct;
          localStorage.setItem('react_productmarket_products', JSON.stringify(allProducts));
          console.log('Produit mis à jour directement dans localStorage');
          
          // Mettre à jour l'état local immédiatement
          setProduct(updatedProduct);
        }
      } catch (localError) {
        console.error('Erreur lors de la mise à jour locale:', localError);
      }
      
      // Appeler l'API officielle pour mise à jour
      const updatedProduct = await updateProduct(id, productData);
      console.log('Produit mis à jour via API:', updatedProduct);
      
      // Quitter le mode édition et afficher un message de succès
      setIsEditMode(false);
      setUpdateSuccess('Produit mis à jour avec succès !');
      
      // Masquer le message après 3 secondes
      setTimeout(() => {
        setUpdateSuccess('');
      }, 3000);
      
      // Forcer un rechargement des données pour s'assurer que tout est à jour
      setTimeout(() => fetchData(), 500);
      
    } catch (err) {
      console.error('Erreur lors de la mise à jour:', err);
      setError(err.message || 'Une erreur est survenue lors de la mise à jour du produit');
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await deleteProduct(productId);
      // Utiliser window.location.href au lieu de navigate pour éviter les erreurs
      setTimeout(() => {
        window.location.href = '/products';
      }, 100);
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la suppression du produit');
    }
  };

  // Vérifier si l'utilisateur est le propriétaire du produit
  console.log('User dans ProductDetailPage:', user);
  console.log('Product dans ProductDetailPage:', product);
  console.log('Condition user.producerId === product.producerId:', user?.producerId, product?.producerId);
  
  // Calculer isOwner correctement en vérifiant les IDs
  const isOwner = user && product && user.producerId === product.producerId;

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
      <h1 className="text-3xl font-bold mb-8">
        {isEditMode ? 'Modifier le produit' : 'Détails du produit'}
      </h1>
      
      {updateSuccess && (
        <div className="alert alert-success mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>{updateSuccess}</span>
        </div>
      )}
      
      {product && isOwner && !isEditMode && (
        <div className="mb-6 flex gap-4">
          <button 
            className="btn btn-info" 
            onClick={toggleEditMode}
          >
            Modifier ce produit
          </button>
          
          <button 
            className="btn btn-error" 
            onClick={() => handleDelete(product.id)}
          >
            Supprimer ce produit
          </button>
        </div>
      )}
      
      {product && isEditMode && isOwner ? (
        <div>
          <ProductForm 
            initialData={product} 
            onSubmit={handleUpdate} 
            onCancel={() => setIsEditMode(false)}
          />
        </div>
      ) : product && (
        <ProductDetail 
          product={product} 
          producer={producer} 
          // Ne plus passer isOwner pour masquer les boutons dans le détail
          // car nous gérons l'édition directement ici
          isOwner={false} 
          onDelete={handleDelete} 
        />
      )}
    </div>
  );
};

export default ProductDetailPage;
