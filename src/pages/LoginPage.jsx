import React, { useEffect } from 'react';
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  // Vérifier si l'utilisateur est déjà connecté au chargement de la page
  useEffect(() => {
    const user = localStorage.getItem('react_productmarket_user');
    if (user) {
      window.location.href = '/products';
    }
  }, []);

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">Connexion</h1>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
