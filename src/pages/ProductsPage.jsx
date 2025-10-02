import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getAllProducts, deleteProduct, getProductById } from '../api/products';
import ProductList from '../components/products/ProductList';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';
import ProductForm from '../components/products/ProductForm';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState('');
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  
  // Extraire les paramètres de l'URL
  const searchParams = new URLSearchParams(location.search);
  const categoryId = searchParams.get('category') ? parseInt(searchParams.get('category')) : 0;
  const editProductId = searchParams.get('edit') ? parseInt(searchParams.get('edit')) : null;
  
  // État pour le mode édition
  const [isEditMode, setIsEditMode] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await getAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors du chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await deleteProduct(id);
      setProducts(products.filter(product => product.id !== id));
      setDeleteSuccess('Produit supprimé avec succès !');
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la suppression du produit');
    }
  };

  // Filtrer les produits que l'utilisateur peut supprimer (ses propres produits)
  const canDeleteProduct = (productId) => {
    if (!isAuthenticated || !user) return false;
    const product = products.find(p => p.id === productId);
    return product && product.producerId === user.producerId;
  };

  if (loading && products.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Tous les produits</h1>
        {isAuthenticated && (
          <Link to="/products/new">
            <Button>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Ajouter un produit
            </Button>
          </Link>
        )}
      </div>

      {error && (
        <div className="alert alert-error mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>{error}</span>
        </div>
      )}

      {deleteSuccess && (
        <div className="alert alert-success mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>{deleteSuccess}</span>
        </div>
      )}

      <ProductList 
        products={products} 
        loading={loading} 
        onDelete={(id) => canDeleteProduct(id) ? handleDelete(id) : null}
        initialCategoryFilter={categoryId}
      />
    </div>
  );
};

export default ProductsPage;
