import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../utils/constants';
import Button from '../common/Button';
import { navigateToProductEdit } from '../../utils/navigationHelper';

const ProductDetail = ({ product, producer, isOwner, onDelete }) => {
  if (!product) return null;
  
  // Débogage pour comprendre pourquoi isOwner est faux
  console.log('Détails du produit - product:', product);
  console.log('Détails du produit - isOwner:', isOwner);

  const category = CATEGORIES.find(c => c.id === product.categoryId);

  return (
    <div className="card lg:card-side bg-base-100 shadow-xl">
      <figure className="lg:w-1/3">
        <img 
          src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=200'} 
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </figure>
      <div className="card-body lg:w-2/3">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
          <div>
            <h2 className="card-title text-2xl font-bold">{product.name}</h2>
            {category && (
              <div className="badge badge-primary gap-2 mt-2">
                {category.icon} {category.name}
              </div>
            )}
          </div>
          <div className="mt-2 sm:mt-0">
            <span className="text-3xl font-bold text-primary">{product.price.toFixed(2)} €</span>
          </div>
        </div>

        <div className="divider"></div>

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg">Description</h3>
            <p className="text-gray-600">{product.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="font-semibold">Stock disponible:</span>
            <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-error'}`}>
              {product.stock > 0 ? `${product.stock} unités` : 'Épuisé'}
            </span>
          </div>

          {producer && (
            <div>
              <h3 className="font-semibold text-lg">Producteur</h3>
              <div className="flex items-center gap-3 mt-1">
                {producer.image && (
                  <div className="avatar">
                    <div className="w-12 rounded-full">
                      <img src={producer.image} alt={producer.name} />
                    </div>
                  </div>
                )}
                <div>
                  <p className="font-medium">{producer.name}</p>
                  <p className="text-sm text-gray-600">{producer.location}</p>
                </div>
              </div>
              <p className="mt-2 text-sm">{producer.description}</p>
              <Link to={`/producer/${producer.id}/products`} className="link link-primary text-sm mt-1 inline-block">
                Voir tous les produits de ce producteur
              </Link>
            </div>
          )}
        </div>

        {isOwner && (
          <div className="card-actions justify-end mt-6">
            <a 
              href={`/products/${product.id}/edit`} 
              className="btn btn-info"
              // Aucun JavaScript - lien HTML pur
            >
              Modifier
            </a>
            <button 
              className="btn btn-error" 
              onClick={() => onDelete && onDelete(product.id)}
            >
              Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
