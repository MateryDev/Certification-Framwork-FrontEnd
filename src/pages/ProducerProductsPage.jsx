import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductsByProducer, getProducerById, deleteProduct } from '../api/products';
import ProductList from '../components/products/ProductList';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';

const ProducerProductsPage = () => {
  const { producerId } = useParams();
  const { isAuthenticated, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [producer, setProducer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState('');

  // Vérifier si l'utilisateur est le propriétaire des produits
  const isOwner = user && user.producerId === parseInt(producerId);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsData, producerData] = await Promise.all([
          getProductsByProducer(producerId),
          getProducerById(producerId)
        ]);
        
        setProducts(productsData);
        setProducer(producerData);
        setError(null);
      } catch (err) {
        setError(err.message || 'Une erreur est survenue lors du chargement des données');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [producerId]);

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await deleteProduct(id);
      setProducts(products.filter(product => product.id !== id));
      setDeleteSuccess('Produit supprimé avec succès !');
      
      // Masquer le message de succès après 3 secondes
      setTimeout(() => {
        setDeleteSuccess('');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la suppression du produit');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {producer && (
        <div className="bg-base-200 p-6 rounded-lg mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {producer.image && (
              <div className="avatar">
                <div className="w-24 rounded-full">
                  <img src={producer.image} alt={producer.name} />
                </div>
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold">{producer.name}</h1>
              <p className="text-lg text-gray-600">{producer.location}</p>
              <p className="mt-2">{producer.description}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">
          {isOwner ? 'Mes produits' : `Produits de ${producer?.name || 'ce producteur'}`}
        </h2>
        {isOwner && (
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

      {products.length === 0 ? (
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span>
            {isOwner 
              ? "Vous n'avez pas encore de produits. Cliquez sur 'Ajouter un produit' pour commencer."
              : "Ce producteur n'a pas encore de produits disponibles."}
          </span>
        </div>
      ) : (
        <ProductList 
          products={products} 
          loading={loading} 
          onDelete={isOwner ? handleDelete : null} 
          showFilters={true}
        />
      )}
    </div>
  );
};

export default ProducerProductsPage;
