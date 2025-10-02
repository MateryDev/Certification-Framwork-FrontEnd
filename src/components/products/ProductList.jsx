import React, { useState } from 'react';
import ProductCard from '../common/ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { CATEGORIES } from '../../utils/constants';

const ProductList = ({ products, loading, onDelete, showFilters = true, initialCategoryFilter = 0 }) => {
  const [categoryFilter, setCategoryFilter] = useState(initialCategoryFilter); // Utiliser la valeur initiale passée en prop

  // Filtrer les produits par catégorie si un filtre est sélectionné
  const filteredProducts = categoryFilter === 0
    ? products
    : products.filter(product => product.categoryId === categoryFilter);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {showFilters && (
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2 bg-base-200 p-4 rounded-lg">
            <span className="font-semibold">Filtrer par catégorie:</span>
            <button 
              className={`btn btn-sm ${categoryFilter === 0 ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCategoryFilter(0)}
            >
              Tous
            </button>
            
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                className={`btn btn-sm ${categoryFilter === category.id ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setCategoryFilter(category.id)}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span>Aucun produit trouvé pour cette catégorie.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
