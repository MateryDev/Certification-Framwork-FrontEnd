import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { CATEGORIES } from '../../utils/constants';

const ProductForm = ({ initialData = {}, onSubmit, isEdit = false, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    image: '',
    stock: '',
    ...initialData
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Si nous recevons des données initiales après le premier rendu
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        price: initialData.price || '',
        categoryId: initialData.categoryId || '',
        image: initialData.image || '',
        stock: initialData.stock || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    
    // Convertir les valeurs numériques
    if (name === 'price') {
      processedValue = value.replace(',', '.'); // Remplacer les virgules par des points
    }
    
    if (name === 'categoryId' || name === 'stock') {
      processedValue = value ? parseInt(value, 10) : '';
    }
    
    setFormData({
      ...formData,
      [name]: processedValue
    });
    
    // Effacer l'erreur si l'utilisateur corrige le champ
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name || formData.name.trim() === '') {
      newErrors.name = 'Le nom du produit est requis';
    }
    
    if (!formData.description || formData.description.trim() === '') {
      newErrors.description = 'La description est requise';
    }
    
    if (!formData.price) {
      newErrors.price = 'Le prix est requis';
    } else if (isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Le prix doit être un nombre positif';
    }
    
    if (!formData.categoryId) {
      newErrors.categoryId = 'La catégorie est requise';
    }
    
    if (!formData.stock) {
      newErrors.stock = 'Le stock est requis';
    } else if (isNaN(parseInt(formData.stock, 10)) || parseInt(formData.stock, 10) < 0) {
      newErrors.stock = 'Le stock doit être un nombre entier positif ou zéro';
    }
    
    if (!formData.image || formData.image.trim() === '') {
      newErrors.image = 'L\'URL de l\'image est requise';
    } else if (!formData.image.match(/^https?:\/\/.+\..+/)) {
      newErrors.image = 'L\'URL de l\'image doit être valide (commencer par http:// ou https://)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Soumission du formulaire avec les données:', formData);
    
    // Empêcher explicitement tout rechargement de page
    if (window.onbeforeunload) {
      const oldHandler = window.onbeforeunload;
      window.onbeforeunload = null;
      setTimeout(() => { window.onbeforeunload = oldHandler; }, 1000);
    }
    
    if (!validateForm()) {
      console.error('Validation du formulaire échouée');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Conversion des types de données
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        categoryId: parseInt(formData.categoryId, 10),
        stock: parseInt(formData.stock, 10),
      };
      
      // S'assurer que l'ID est conservé et qu'il est au bon format
      if (formData.id) {
        submitData.id = parseInt(formData.id, 10);
      }
      
      console.log('Données prêtes à soumettre:', submitData);
      
      // Appliquer immédiatement les modifications en local (localStorage)
      // pour éviter les problèmes de persistance
      try {
        const products = JSON.parse(localStorage.getItem('react_productmarket_products') || '[]');
        const productIndex = products.findIndex(p => p.id === parseInt(formData.id));
        
        if (productIndex !== -1) {
          products[productIndex] = { ...products[productIndex], ...submitData };
          localStorage.setItem('react_productmarket_products', JSON.stringify(products));
          console.log('Produit mis à jour localement dans localStorage');
        }
      } catch (localStorageError) {
        console.error('Erreur lors de la mise à jour locale:', localStorageError);
      }
      
      // Soumettre les données à la fonction parent
      const result = await onSubmit(submitData);
      console.log('Soumission réussie:', result);
      
      // En mode intégré, ne jamais rediriger
      if (onCancel) {
        console.log('Mode intégré - pas de redirection');
      } else {
        // En mode normal, rediriger manuellement
        console.log('Mode normal - redirection vers la liste des produits');
        // Utiliser un délai pour éviter les problèmes de rendu React
        setTimeout(() => {
          window.location.href = '/products';
        }, 500);
      }
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      setErrors({
        ...errors,
        form: error.message || 'Une erreur est survenue lors de la soumission du formulaire'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.form && (
        <div className="alert alert-error">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>{errors.form}</span>
        </div>
      )}
      
      <div className="form-control">
        <label className="label">
          <span className="label-text">Nom du produit*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nom du produit"
          className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
        />
        {errors.name && <span className="text-error text-sm mt-1">{errors.name}</span>}
      </div>
      
      <div className="form-control">
        <label className="label">
          <span className="label-text">Description*</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description du produit"
          className={`textarea textarea-bordered h-24 ${errors.description ? 'textarea-error' : ''}`}
        />
        {errors.description && <span className="text-error text-sm mt-1">{errors.description}</span>}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Prix (€)*</span>
          </label>
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            className={`input input-bordered ${errors.price ? 'input-error' : ''}`}
          />
          {errors.price && <span className="text-error text-sm mt-1">{errors.price}</span>}
        </div>
        
        <div className="form-control">
          <label className="label">
            <span className="label-text">Stock*</span>
          </label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            min="0"
            className={`input input-bordered ${errors.stock ? 'input-error' : ''}`}
          />
          {errors.stock && <span className="text-error text-sm mt-1">{errors.stock}</span>}
        </div>
      </div>
      
      <div className="form-control">
        <label className="label">
          <span className="label-text">Catégorie*</span>
        </label>
        <select
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          className={`select select-bordered w-full ${errors.categoryId ? 'select-error' : ''}`}
        >
          <option value="">Sélectionnez une catégorie</option>
          {CATEGORIES.map(category => (
            <option key={category.id} value={category.id}>
              {category.icon} {category.name}
            </option>
          ))}
        </select>
        {errors.categoryId && <span className="text-error text-sm mt-1">{errors.categoryId}</span>}
      </div>
      
      <div className="form-control">
        <label className="label">
          <span className="label-text">URL de l'image*</span>
        </label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className={`input input-bordered w-full ${errors.image ? 'input-error' : ''}`}
        />
        {errors.image && <span className="text-error text-sm mt-1">{errors.image}</span>}
      </div>
      
      {formData.image && (
        <div className="form-control">
          <label className="label">
            <span className="label-text">Aperçu de l'image</span>
          </label>
          <img
            src={formData.image}
            alt="Aperçu"
            className="h-40 object-cover rounded-lg mx-auto border"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/200x150?text=Image+non+disponible';
            }}
          />
        </div>
      )}
      
      <div className="flex gap-4 justify-end mt-8">
        {onCancel ? (
          // Si onCancel est fourni, utiliser ce callback
          <button 
            type="button" 
            className="btn btn-outline" 
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Annuler
          </button>
        ) : (
          // Sinon, utiliser la navigation standard
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              // Utiliser window.location.href au lieu de navigate pour éviter les erreurs
              window.location.href = '/products';
            }}
            disabled={isSubmitting}
          >
            Annuler
          </button>
        )}
        
        <button 
          type="submit" 
          className="btn btn-primary" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Envoi en cours...' : (isEdit ? 'Mettre à jour' : 'Créer')}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
