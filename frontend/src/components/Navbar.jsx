import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  
  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Historia', path: '/historia' },
    { name: 'Jugadores', path: '/jugadores' },
    { name: 'Estadio', path: '/estadio' },
    { name: 'Tienda', path: '/tienda' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm transition-colors duration-300">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-black text-blue-900 dark:text-blue-50 font-headline tracking-tight uppercase">
          Real Oviedo
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-headline font-bold tracking-tight uppercase transition-colors duration-300 ${
                location.pathname === link.path
                  ? 'text-blue-900 dark:text-blue-400 border-b-2 border-amber-500 pb-1'
                  : 'text-slate-600 dark:text-slate-400 hover:text-blue-900 dark:hover:text-blue-200'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="material-symbols-outlined text-blue-900 dark:text-blue-400 scale-95 active:scale-100 transition-transform"
          >
            {darkMode ? 'light_mode' : 'dark_mode'}
          </button>
          <button className="material-symbols-outlined text-blue-900 dark:text-blue-400 scale-95 active:scale-100 transition-transform">search</button>
          <button className="material-symbols-outlined text-blue-900 dark:text-blue-400 scale-95 active:scale-100 transition-transform">shopping_cart</button>
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden hidden md:block">
            <img 
              alt="User profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo_sUP5KNNi65TEkkt090b26JNDD76sI6EEkaiU6ljHe3tS_kqwFmk3vcUngT2YBuwYeCajlQkYp-YyvJPXdqvtIS36htF-lNX-mcZHS4_q_8hFIZqjcRbev0OHqeQDjc-kTR_MT7fOtHjK77qHObF6gFHY60leeNeqD9Mr4zdO63660aPcPoB0eCtWq0tDViWjcBEZ2MGkYfDASRziBXX9rcR5wG2sUzLCMfkgxeZDgTBJCnN-1hPO8niSQXflc7jKUD7cAV_faQ"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
