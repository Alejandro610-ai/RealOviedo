import React from 'react';

const Home = () => {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[870px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <img 
            className="w-full h-full object-cover mix-blend-overlay opacity-80 editorial-img" 
            alt="Real Oviedo Stadium"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuACQWCqm0F4dIm9ByOIj3Iz8vIxHuJbep4uxEYkCr9CWDnmzW6DzL5InSiEciC0b-e4kI8P3G6I2rpArke3m3HbDf05PyVHrNW94TnVAgIKx3Wb5UcMt2Z2Lp1Kmvi8sIokY0sGpvDxMip_9YYjxrucSLygH9y7Kzl5J8t_KcUWaaj9ohQTbS-J5GDYEYnt_ohmeDjTIntIEWaaX1o0W74ppezjn3Sph9G8HHbCvafYcmCoZP9OLhhwtuhtt-4F2Sz0XoulNYkiiCE" 
          />
        </div>
        <div className="absolute inset-0 hero-gradient z-10"></div>
        <div className="relative z-20 max-w-screen-2xl mx-auto px-8 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1 bg-tertiary text-on-tertiary font-headline font-bold text-xs uppercase tracking-widest mb-6 rounded-sm">
              Desde 1926
            </span>
            <h1 className="font-headline text-6xl md:text-8xl font-extrabold text-white leading-tight mb-8 -ml-1">
              Real Oviedo: <br/>
              <span className="text-tertiary-fixed">El Orgullo del Norte</span>
            </h1>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-primary text-on-primary font-bold rounded-lg shadow-xl hover:bg-primary-container transition-all flex items-center gap-2 group">
                Descubre Nuestra Historia
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <button className="px-8 py-4 border-2 border-white/20 text-white font-bold rounded-lg backdrop-blur-sm hover:bg-white/10 transition-all">
                Ver Plantilla
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Match Ticker & Next Match */}
      <section className="relative -mt-20 z-30 px-8 max-w-screen-2xl mx-auto">
        <div className="bg-surface-container-lowest rounded-xl shadow-2xl p-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-outline-variant/10">
          {/* Next Match Focus */}
          <div className="lg:col-span-8 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 bg-surface-container-low">
            <div className="flex items-center gap-12">
              <div className="text-center">
                <img 
                  alt="Real Oviedo club crest" 
                  className="w-24 h-24 object-contain mb-4" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNQQnIME1UUnWJFu--JDTyURt4xjwwgcrYIpeb8RE841KmL38izMFA13e1ZKv3LGx4Dj54iYrZQB5fi32Z1iPvwjbFipyH4jk3g1pcXp1SjNabsaHEV73JFB3iOeuwH_j-8YUmi78UEqVCB1zC16fAqJkEjKF0zSbcBZrsXXWE1mfHP4uHeAZ2cgpmFxmT4Y7B1juTZFpbr0UOKYrmMN8kLOBWZKY8jcFiJcKJwHWKDm0NVh_DdNcpWqG9JWFvKNLhxDiDPyRQJdg" 
                />
                <p className="font-headline font-bold text-primary">REAL OVIEDO</p>
              </div>
              <div className="text-center">
                <span className="font-headline text-4xl font-black text-outline-variant">VS</span>
                <p className="text-label-md text-secondary mt-2">12 OCT | 18:30</p>
              </div>
              <div className="text-center">
                <img 
                  alt="Racing Santander crest" 
                  className="w-24 h-24 object-contain mb-4 opacity-40 grayscale" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpKra8j1J_yXxMewsnAWDMFQNni7Uo_R_8PNDCJ2fvotwENlTQgI1DU5IZDyhDTn74OKS-GR_V9KcNqTHRDVdf4YBg3BmzM3GlI4azJWHYKVSnl1y5-7Tuxn7MaB2IYZECd6m3EbTz2kxhNi4ubZXQjRMI4z7fo7BhH-S0sVJ8wkUwJYxNTXS1QgjHbpoJgEVRB30A_vs0FORn_9683GAOBS2BKB11g0jLCRCDNZkgykvQPt8yXiHGtICxpmFJpwVPfAWppQviGU0" 
                />
                <p className="font-headline font-bold text-secondary">RACING CLUB</p>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="text-right hidden md:block">
                <p className="text-xs font-bold text-tertiary uppercase tracking-tighter">Próxima Jornada</p>
                <h3 className="font-headline text-2xl font-extrabold text-primary">Estadio Carlos Tartiere</h3>
              </div>
              <button className="px-10 py-4 bg-primary text-on-primary font-bold rounded-lg shadow-lg hover:scale-105 transition-transform w-full md:w-auto">
                Comprar Entradas
              </button>
            </div>
          </div>
          {/* Stats / Quick Info */}
          <div className="lg:col-span-4 p-8 flex flex-col justify-center bg-primary text-white">
            <h4 className="font-headline font-bold text-tertiary-fixed mb-4">ESTADO DE FORMA</h4>
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <span className="text-sm opacity-80 uppercase font-bold">Posición Liga</span>
                <span className="text-4xl font-black">4º</span>
              </div>
              <div className="h-1 bg-white/10 w-full rounded-full overflow-hidden">
                <div className="h-full bg-tertiary-fixed-dim w-[75%]"></div>
              </div>
              <div className="flex gap-2">
                <span className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold">V</span>
                <span className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold">V</span>
                <span className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-xs font-bold">E</span>
                <span className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold">V</span>
                <span className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-xs font-bold">D</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Últimas Noticias Section */}
      <section className="py-24 px-8 max-w-screen-2xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-tertiary font-bold text-sm tracking-widest uppercase mb-2 block">Actualidad Carbayona</span>
            <h2 className="font-headline text-5xl font-black text-primary">Últimas Noticias</h2>
          </div>
          <a className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all pb-2 border-b-2 border-primary/10" href="#">
            Ver todo el archivo <span className="material-symbols-outlined">chevron_right</span>
          </a>
        </div>
        {/* Bento Grid News */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[700px]">
          {/* Main News Feature */}
          <div className="md:col-span-7 relative group overflow-hidden rounded-xl bg-surface-container-low">
            <img 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 editorial-img" 
              alt="Real Oviedo Player"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSpQIkvqj2h7BUxBIviX8mB0lCmEBP_JWR-1YsbE-8_JIsjv2LaPgrDv-FrSDsT_ZgBvwvl5oy4cBYnA8_xgLTLIJAxJ8kr0PIQiYKmbM1kXNcLxbLzv_i0nPw3ZQAYWYm6jaDEcEzzc__Vit1QYBkLrwXZPc5LmhcEqTQxxGaKokK9bp5FeVjToafUPSHc-60llWuToCEaxqKRSpKE7ZV3defqS0Y0-HUWj4WsKfJyIjjUi8ncgNSTy69wKnN3Ua6_eYlTlhJNF4" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent"></div>
            <div className="absolute bottom-0 p-8 text-white">
              <span className="px-3 py-1 bg-tertiary text-on-tertiary text-xs font-bold uppercase mb-4 inline-block">Fichajes</span>
              <h3 className="text-3xl font-headline font-black mb-4">Nuevo refuerzo invernal para la defensa azul</h3>
              <p className="text-white/80 max-w-lg mb-6">El club hace oficial la incorporación del central internacional para las próximas tres temporadas.</p>
              <button className="font-bold flex items-center gap-2 text-sm uppercase tracking-widest">Leer más <span className="material-symbols-outlined text-sm">north_east</span></button>
            </div>
          </div>
          {/* Secondary Column */}
          <div className="md:col-span-5 grid grid-rows-2 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/5 flex gap-6 hover:shadow-md transition-shadow group">
              <div className="w-1/3 overflow-hidden rounded-lg shrink-0">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform editorial-img" 
                  alt="Training"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb5bB2kb5hT3Cu-B8p3LP7Zjid4LIOO8P4fqlO1EmUa3LhidsyGw_1YXUrBABRqgJvSxRbr5SmvJGtxNevrzMFAvdbFOoH8cOYTvdz69hHY4d9rxuLzsIT9nBt100cykebISUlRD_uZKmDVkMmj-4KVl9OusQ8QjAb9zw4BBkmAa6tLbjWJunjSSaFOmhKLKSMu2VjAOQxVhA2e6yHdNj3O8GAROaENvOdDDBRbRXBoWS2abO9C79pCtnWG62wbfyu6dmjlAxV_GQ" 
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-secondary text-[10px] font-bold uppercase tracking-widest mb-1">Entrenamientos</span>
                <h4 className="font-headline font-bold text-primary text-xl mb-2">Sesión regenerativa en El Requexón</h4>
                <p className="text-on-surface-variant text-sm line-clamp-2">La plantilla volvió hoy al trabajo con el foco puesto en el próximo derbi asturiano.</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/5 flex gap-6 hover:shadow-md transition-shadow group">
              <div className="w-1/3 overflow-hidden rounded-lg shrink-0">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform editorial-img" 
                  alt="City"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC0aP1udp5O93ortLJ3EoKwCbGdHlvgF10LbAFR-WQ5vbMe-lfyo51awfTOUYb6EnLQFEN13g9G4WdySiJuRC99RzQtL1ZbvVvoP7kPT4AWyq3vqiVcunwOTgss5NolPVPYuotEYYglOkvl14woFCnxM4AXErW4bUZaG8S1GMqhfpguHkDk4qCqI5hwVQ2Hdi8TQE1fsSJ-dT6V6Pu4IzsksAqRiOfP-koH_-vZxdNCyCatTvqZ7aBoJ3Su7m5g77ymQm-XuZQA4M" 
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-secondary text-[10px] font-bold uppercase tracking-widest mb-1">Ciudad</span>
                <h4 className="font-headline font-bold text-primary text-xl mb-2">Oviedo se tiñe de azul para el derbi</h4>
                <p className="text-on-surface-variant text-sm line-clamp-2">Repasamos la previa de un fin de semana histórico para la capital del Principado.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Experience CTA */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 relative">
          <div className="bg-primary rounded-3xl p-12 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
              <div className="w-full h-full bg-white rotate-12 translate-x-1/2"></div>
            </div>
            <div className="relative z-10 grid md:grid-cols-2 items-center gap-12">
              <div>
                <h2 className="font-headline text-5xl font-black text-white mb-6">Hazte Socio y Siente el Orgullo</h2>
                <p className="text-on-primary-container text-xl mb-10 leading-relaxed">Únete a la marea azul. Disfruta de beneficios exclusivos, descuentos en tienda y acceso preferente a entradas.</p>
                <div className="flex gap-4">
                  <button className="px-8 py-4 bg-tertiary text-on-tertiary font-bold rounded-lg hover:bg-tertiary-container transition-colors">
                    Alta de Socio
                  </button>
                  <button className="px-8 py-4 bg-white/10 text-white font-bold rounded-lg border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-colors">
                    Renovar Abono
                  </button>
                </div>
              </div>
              <div className="relative flex justify-center">
                <img 
                  className="rounded-2xl shadow-2xl rotate-3 scale-110 w-full max-w-md editorial-img" 
                  alt="Jersey"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQXLiUkvGSntvGOTbmaWpl9bmpARGlT7Z1EY1OBwZhodR-uqjAa91AwoZDqo9KNcKXvBPefM9pddnqxG7Zh8LkZ7F2NLTHKAPcpmp1o4nvV3IiGgNRUgcGB7GLtMHS3uHicoAznswWtXGUAtUJN8TrXJa0mzeCBVukVwPZ10lKUAzjz98jgvQsPh8Qwfzvi1aQsH_Qxcg_0aMy2HMNG1HZQqXMKZTosTebtEqOskDAoxpg1dNKdK3PnXkTGWG6qBOomz75Pc1Xo4Q" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
