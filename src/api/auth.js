import { USER_CREDENTIALS } from '../utils/constants';

// Simuler un délai de chargement pour l'API
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Stocker l'utilisateur connecté dans localStorage
const storageKey = 'react_productmarket_user';

// Fonction pour vérifier si l'utilisateur est connecté
export const isAuthenticated = () => {
  const user = localStorage.getItem(storageKey);
  return !!user;
};

// Fonction pour récupérer l'utilisateur connecté
export const getCurrentUser = () => {
  const user = localStorage.getItem(storageKey);
  return user ? JSON.parse(user) : null;
};

// Fonction de connexion
export const login = async (email, password) => {
  await delay(800); // Simuler un délai d'API

  if (email === USER_CREDENTIALS.email && password === USER_CREDENTIALS.password) {
    const user = {
      email: USER_CREDENTIALS.email,
      producerId: USER_CREDENTIALS.producerId,
      name: "Utilisateur Test",
    };
    localStorage.setItem(storageKey, JSON.stringify(user));
    return { success: true, user };
  } else {
    throw new Error("Identifiants incorrects");
  }
};

// Fonction de déconnexion
export const logout = async () => {
  await delay(300); // Simuler un délai d'API
  localStorage.removeItem(storageKey);
  return { success: true };
};
