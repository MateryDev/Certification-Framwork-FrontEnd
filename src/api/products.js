import { products, producers } from '../utils/data';
import { getCurrentUser } from './auth';

// Simuler un délai de chargement pour l'API
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Clé de stockage pour nos produits modifiés
const STORAGE_KEY = 'react_productmarket_products';

// Fonction pour initialiser ou récupérer les produits du localStorage
const getStoredProducts = () => {
  const storedProducts = localStorage.getItem(STORAGE_KEY);
  if (!storedProducts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    return [...products];
  }
  return JSON.parse(storedProducts);
};

// Fonction pour mettre à jour les produits dans le localStorage
const updateStoredProducts = (updatedProducts) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));
};

// Récupérer tous les produits
export const getAllProducts = async () => {
  await delay(600); // Simuler un délai d'API
  return getStoredProducts();
};

// Récupérer un produit par son ID
export const getProductById = async (id) => {
  await delay(300); // Simuler un délai d'API
  const products = getStoredProducts();
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    throw new Error("Produit non trouvé");
  }
  
  return product;
};

// Récupérer les produits par catégorie
export const getProductsByCategory = async (categoryId) => {
  await delay(500); // Simuler un délai d'API
  const products = getStoredProducts();
  return products.filter(p => p.categoryId === parseInt(categoryId));
};

// Récupérer les produits d'un producteur
export const getProductsByProducer = async (producerId) => {
  await delay(500); // Simuler un délai d'API
  const products = getStoredProducts();
  return products.filter(p => p.producerId === parseInt(producerId));
};

// Ajouter un nouveau produit
export const addProduct = async (productData) => {
  await delay(800); // Simuler un délai d'API
  
  const currentUser = getCurrentUser();
  if (!currentUser) {
    throw new Error("Vous devez être connecté pour ajouter un produit");
  }
  
  const products = getStoredProducts();
  const newId = Math.max(...products.map(p => p.id)) + 1;
  
  const newProduct = {
    ...productData,
    id: newId,
    producerId: currentUser.producerId, // Associer au producteur de l'utilisateur connecté
  };
  
  const updatedProducts = [...products, newProduct];
  updateStoredProducts(updatedProducts);
  
  return newProduct;
};

// Mettre à jour un produit existant
export const updateProduct = async (id, productData) => {
  await delay(800); // Simuler un délai d'API
  
  const currentUser = getCurrentUser();
  if (!currentUser) {
    throw new Error("Vous devez être connecté pour modifier un produit");
  }
  
  const products = getStoredProducts();
  const productIndex = products.findIndex(p => p.id === parseInt(id));
  
  if (productIndex === -1) {
    throw new Error("Produit non trouvé");
  }
  
  const product = products[productIndex];
  
  // Vérifier que l'utilisateur est le propriétaire du produit
  if (product.producerId !== currentUser.producerId) {
    throw new Error("Vous n'êtes pas autorisé à modifier ce produit");
  }
  
  const updatedProduct = {
    ...product,
    ...productData,
    id: parseInt(id), // S'assurer que l'ID reste le même
    producerId: currentUser.producerId, // S'assurer que le producteur reste le même
  };
  
  const updatedProducts = [...products];
  updatedProducts[productIndex] = updatedProduct;
  
  updateStoredProducts(updatedProducts);
  
  return updatedProduct;
};

// Supprimer un produit
export const deleteProduct = async (id) => {
  await delay(500); // Simuler un délai d'API
  
  const currentUser = getCurrentUser();
  if (!currentUser) {
    throw new Error("Vous devez être connecté pour supprimer un produit");
  }
  
  const products = getStoredProducts();
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    throw new Error("Produit non trouvé");
  }
  
  // Vérifier que l'utilisateur est le propriétaire du produit
  if (product.producerId !== currentUser.producerId) {
    throw new Error("Vous n'êtes pas autorisé à supprimer ce produit");
  }
  
  const updatedProducts = products.filter(p => p.id !== parseInt(id));
  updateStoredProducts(updatedProducts);
  
  return { success: true };
};

// Récupérer les détails d'un producteur
export const getProducerById = async (id) => {
  await delay(300); // Simuler un délai d'API
  const producer = producers.find(p => p.id === parseInt(id));
  
  if (!producer) {
    throw new Error("Producteur non trouvé");
  }
  
  return producer;
};
