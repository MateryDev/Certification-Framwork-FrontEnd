import React from 'react';
import { Navigate } from 'react-router-dom';
import ProductForm from '../components/products/ProductForm';
import { addProduct } from '../api/products';
import { useAuth } from '../hooks/useAuth';

const NewProductPage = () => {
  const { isAuthenticated } = useAuth();

  // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleSubmit = async (productData) => {
    // L'API s'occupera d'associer le produit au producteur connecté
    return await addProduct(productData);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Ajouter un nouveau produit</h1>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default NewProductPage;
