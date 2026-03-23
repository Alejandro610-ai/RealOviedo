import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 w-full border-t-0 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-12 max-w-screen-2xl mx-auto">
        <div className="space-y-6">
          <div className="font-['Manrope'] font-black text-lg text-blue-900 dark:text-blue-50">REAL OVIEDO</div>
          <p className="text-slate-500 dark:text-slate-400 font-['Plus_Jakarta_Sans'] text-sm leading-relaxed max-w-xs">
            Orgullo, valor y garra. El equipo de la capital del Principado de Asturias. Más que un club, un sentimiento.
          </p>
          <div className="flex gap-4">
            <span className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-lg">public</span>
            </span>
            <span className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-lg">share</span>
            </span>
            <span className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-lg">campaign</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <h5 className="font-headline font-bold text-primary dark:text-blue-400 text-sm uppercase tracking-widest">Club</h5>
            <ul className="space-y-2">
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Historia</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Instalaciones</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Cantera</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Fundación</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-headline font-bold text-primary dark:text-blue-400 text-sm uppercase tracking-widest">Legales</h5>
            <ul className="space-y-2">
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Privacidad</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Cookies</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Contacto</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 text-sm hover:text-blue-700 transition-colors" href="#">Patrocinadores</a></li>
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          <h5 className="font-headline font-bold text-primary dark:text-blue-400 text-sm uppercase tracking-widest">Boletín Azul</h5>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Recibe todas las noticias y promociones en tu email.</p>
          <div className="flex">
            <input className="w-full bg-slate-200 dark:bg-slate-800 border-none rounded-l-lg px-4 focus:ring-2 focus:ring-primary outline-none" placeholder="Email" type="email" />
            <button className="bg-primary text-white px-4 py-2 rounded-r-lg hover:bg-primary-container transition-colors">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800 py-6 px-8 max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-slate-500 dark:text-slate-400 text-xs">© 2024 Real Oviedo. Todos los derechos reservados.</span>
        <div className="flex gap-6">
          <a className="text-xs font-bold text-slate-400 hover:text-blue-700 transition-colors" href="#">ES</a>
          <a className="text-xs font-bold text-slate-400 hover:text-blue-700 transition-colors" href="#">AST</a>
          <a className="text-xs font-bold text-slate-400 hover:text-blue-700 transition-colors" href="#">EN</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
