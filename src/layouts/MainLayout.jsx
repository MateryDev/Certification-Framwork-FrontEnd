import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';

const MainLayout = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header/Navbar */}
      <header className="bg-base-100 shadow-md">
        <div className="navbar container">
          <div className="navbar-start">
            <div className="dropdown">
              <div 
                tabIndex={0} 
                role="button" 
                className="btn btn-ghost lg:hidden"
                onClick={toggleMenu}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
              </div>
              <ul 
                tabIndex={0} 
                className={`menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 ${isMenuOpen ? 'block' : 'hidden'}`}
              >
                <li><Link to="/">Accueil</Link></li>
                <li><Link to="/products">Produits</Link></li>
                {isAuthenticated && (
                  <>
                    <li><Link to="/products/new">Ajouter un produit</Link></li>
                    <li><Link to={`/producer/${user?.producerId}/products`}>Mes produits</Link></li>
                  </>
                )}
              </ul>
            </div>
            <Link to="/" className="text-xl font-bold text-primary">React-ProductMarket</Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/products">Produits</Link></li>
              {isAuthenticated && (
                <>
                  <li><Link to="/products/new">Ajouter un produit</Link></li>
                  <li><Link to={`/producer/${user?.producerId}/products`}>Mes produits</Link></li>
                </>
              )}
            </ul>
          </div>
          <div className="navbar-end">
            {isAuthenticated ? (
              <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost">
                  <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content rounded-full w-8">
                      <span>{user?.email?.[0]?.toUpperCase() || 'U'}</span>
                    </div>
                  </div>
                  <span className="hidden md:inline ml-2">{user?.email}</span>
                </div>
                <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52 z-10">
                  <li><button onClick={handleLogout}>Se déconnecter</button></li>
                </ul>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="primary">Se connecter</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-8">
        <div className="container mx-auto">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer footer-center p-4 bg-base-300 text-base-content">
        <div>
          <p>Copyright © 2025 - React-ProductMarket - Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
