import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const ProductCard = ({ product, onDelete, showActions = true }) => {
  const { id, name, description, price, image, stock, categoryId } = product;

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
      <figure className="px-4 pt-4">
        <img
          src={image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=200'}
          alt={name}
          className="rounded-xl h-48 w-full object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-lg font-bold">{name}</h2>
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-lg font-semibold text-primary">{price.toFixed(2)} €</span>
          <span className="badge badge-outline">Stock: {stock}</span>
        </div>
        
        {showActions && (
          <div className="card-actions justify-end mt-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.location.href = `/products/${id}`}
            >
              Détails
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
