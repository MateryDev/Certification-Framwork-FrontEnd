import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Pages
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import ProductsPage from '../pages/ProductsPage';
import NewProductPage from '../pages/NewProductPage';
import EditProductPage from '../pages/EditProductPage';
import ProducerProductsPage from '../pages/ProducerProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';

// Mise en page
import MainLayout from '../layouts/MainLayout';

// Fonction utilitaire pour envelopper les routes avec le layout principal
const withMainLayout = (Component) => {
  return (
    <MainLayout>
      <Component />
    </MainLayout>
  );
};

// Configuration du routeur
const router = createBrowserRouter([
  {
    path: '/',
    element: withMainLayout(HomePage),
  },
  {
    path: '/login',
    element: withMainLayout(LoginPage),
  },
  {
    path: '/products',
    element: withMainLayout(ProductsPage),
  },
  {
    path: '/products/new',
    element: withMainLayout(NewProductPage),
  },
  {
    path: '/products/:id/edit',
    element: withMainLayout(EditProductPage),
  },
  {
    // Route simplifiée pour l'édition de produit
    path: '/products/edit',
    element: withMainLayout(EditProductPage),
  },
  {
    path: '/producer/:producerId/products',
    element: withMainLayout(ProducerProductsPage),
  },
  {
    path: '/products/:id',
    element: withMainLayout(ProductDetailPage),
  },
  {
    // Redirection par défaut vers la page d'accueil pour les routes non reconnues
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
