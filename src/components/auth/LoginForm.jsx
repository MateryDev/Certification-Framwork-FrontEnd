import React, { useState } from 'react';
import { USER_CREDENTIALS } from '../../utils/constants';

const LoginForm = () => {
  // Permettre à l'utilisateur de renseigner ses identifiants
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginDirect = () => {
    console.log('Tentative de connexion avec:', email, password);
    setIsLoading(true);
    setError('');
    
    // Vérifier les identifiants saisis par l'utilisateur
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      setIsLoading(false);
      return;
    }
    
    // Vérifier que les identifiants correspondent aux valeurs attendues
    if (email === USER_CREDENTIALS.email && password === USER_CREDENTIALS.password) {
      try {
        // Stocker l'utilisateur dans localStorage
        const user = {
          email: USER_CREDENTIALS.email,
          producerId: USER_CREDENTIALS.producerId,
          name: "Utilisateur Test",
        };
        
        console.log('Connexion réussie, stockage de l\'utilisateur:', user);
        localStorage.setItem('react_productmarket_user', JSON.stringify(user));
        
        // Redirection vers la page des produits
        console.log('Redirection vers /products');
        window.location.href = '/products';
      } catch (err) {
        console.error('Erreur lors de la connexion:', err);
        setError('Une erreur est survenue');
        setIsLoading(false);
      }
    } else {
      console.log('Identifiants incorrects');
      setError('Identifiants incorrects');
      setIsLoading(false);
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl w-full max-w-md mx-auto">
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold mb-6 text-center">Connexion</h2>
        
        {error && (
          <div className="alert alert-error mb-4">
            <span>{error}</span>
          </div>
        )}
        
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input
            type="email"
            placeholder="Entrez votre email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div className="form-control w-full mt-4">
          <label className="label">
            <span className="label-text">Mot de passe</span>
          </label>
          <input
            type="password"
            placeholder="Entrez votre mot de passe"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
        <div className="form-control mt-6">
          <button 
            type="button" 
            className="btn btn-primary w-full" 
            disabled={isLoading}
            onClick={handleLoginDirect}
          >
            {isLoading ? 'Connexion en cours...' : 'Se connecter'}
          </button>
        </div>
        
        <div className="mt-4 text-center text-sm">
          <p>Pour tester l'application, utilisez :</p>
          <p className="font-semibold">Email: user@example.com</p>
          <p className="font-semibold">Mot de passe: password123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
