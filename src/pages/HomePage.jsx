import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../api/products';
import { CATEGORIES } from '../utils/constants';
import ProductCard from '../components/common/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        // Prendre seulement les 8 premiers produits pour la page d'accueil
        setProducts(data.slice(0, 8));
      } catch (err) {
        setError(err.message || 'Une erreur est survenue lors du chargement des produits');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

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
      {/* Hero Section */}
      <div className="hero bg-base-200 rounded-lg overflow-hidden mb-12">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600" 
            className="max-w-sm rounded-lg shadow-2xl" 
            alt="Produits locaux"
          />
          <div>
            <h1 className="text-4xl font-bold">React-ProductMarket</h1>
            <p className="py-6">
              Bienvenue sur notre plateforme de produits locaux. Découvrez une sélection de produits frais et artisanaux directement proposés par des producteurs locaux.
            </p>
            <Link to="/products">
              <Button>Voir tous les produits</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Catégories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(category => (
            <Link 
              key={category.id} 
              to={`/products?category=${category.id}`}
              className="card bg-base-100 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="card-body items-center text-center p-4">
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="card-title text-lg">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Produits en vedette</h2>
          <Link to="/products" className="link link-primary">Voir tous les produits</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              showActions={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
