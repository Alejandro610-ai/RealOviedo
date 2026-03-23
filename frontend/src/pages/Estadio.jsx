import React from 'react';

const Estadio = () => {
  return (
    <main className="relative z-20">
      {/* Hero Section: Carlos Tartiere */}
      <header className="relative h-[870px] w-full overflow-hidden flex items-end pt-24">
        <div className="absolute inset-0 bg-primary z-0">
          <img 
            alt="Carlos Tartiere Stadium" 
            className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiskAJ_9Wuo5xeScdyZaAfmCUr1S78G0h6FGVDgtvfauJq2fKJvrtJaQ2DRfcgn4_6Qoh8xmtgf9lB8vYxOMMJndNj6MGFO-FfvuqN5N5y1UVS0bOiybNPcxPRUNusmOgJED-p7oWnpUqLx9qGIcTTuXE_FUJ6QYR_vj1K7cSlVywmjYzna4G2qlaf4PdrdpeP9neUzVLBtoFEpaw0tOEY8tOqezAjte02Rjtc3Dkg0dAxJVJxGjUZbPDlizPwHE1-jwhpeUG7CtY" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-8 pb-16 w-full text-white">
          <span className="inline-block py-1 px-3 bg-tertiary text-on-tertiary text-xs font-bold tracking-widest uppercase mb-4 rounded">Sede Oficial</span>
          <h1 className="font-headline text-6xl md:text-8xl font-extrabold tracking-tighter mb-2">Estadio Carlos Tartiere</h1>
          <div className="flex items-center gap-2 text-primary-fixed font-medium">
            <span className="material-symbols-outlined">location_on</span>
            <span className="text-xl">Oviedo, Asturias</span>
          </div>
        </div>
      </header>

      {/* Stats Section: Bento Grid */}
      <section className="max-w-screen-2xl mx-auto px-8 -mt-20 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Capacidad */}
          <div className="md:col-span-2 bg-white p-10 rounded-xl shadow-lg border-l-8 border-primary flex flex-col justify-center">
            <p className="text-tertiary font-bold text-sm tracking-widest uppercase mb-2">Capacidad Total</p>
            <div className="flex items-baseline gap-4">
              <span className="font-headline text-7xl font-extrabold text-primary tracking-tighter leading-none">30.500</span>
              <span className="text-on-surface-variant text-lg">Espectadores</span>
            </div>
          </div>
          {/* Inauguración */}
          <div className="bg-primary-container p-8 rounded-xl text-white flex flex-col justify-between">
            <span className="material-symbols-outlined text-4xl text-tertiary-fixed">event_available</span>
            <div>
              <p className="text-primary-fixed text-sm uppercase font-bold tracking-wider">Inauguración</p>
              <h3 className="font-headline text-4xl font-bold">2000</h3>
            </div>
          </div>
          {/* Dimensiones */}
          <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between">
            <span className="material-symbols-outlined text-4xl text-primary">straighten</span>
            <div>
              <p className="text-on-surface-variant text-sm uppercase font-bold tracking-wider">Terreno de Juego</p>
              <h3 className="font-headline text-3xl font-bold text-on-surface">105 x 68 m</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Section: Asymmetric Content */}
      <section className="max-w-screen-2xl mx-auto px-8 mb-32">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-tertiary-container rounded-xl z-0"></div>
            <img 
              alt="Museum Tour" 
              className="relative z-10 rounded-xl shadow-2xl w-full h-[500px] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCODJy_sR6KivlpGXOy0zs5w8yLkGJ4FOU05KqAKzT5XqmUUoqfgXy8zC5rrs5zGqNhtJUkGeVwD31iYsoYilOobJr3kQVI29sLDcV4gNbfGJB2Yoq951dulDppGOuOiLi_1LoQM6e0Y9Vgs30SnvYo7X1JpfYN3hRG696UG4PGaYY_mmWNvLXBLXqFCAlbaR4AQOfdqidWrUylfwm4j8FLNRuv0WP2zzs21UXKnSWzqr1S533rbAyuvjWMZuelrgXUB7SR_bf5IMo" 
            />
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-tertiary font-bold tracking-widest uppercase text-sm mb-4 block">Experiencia Exclusiva</span>
            <h2 className="font-headline text-5xl font-extrabold text-primary leading-tight mb-6">Tour del Tartiere</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
              Sumérgete en la historia del Real Oviedo. Un recorrido exclusivo que te llevará desde el túnel de vestuarios hasta el césped, pasando por el museo donde descansan nuestros trofeos más memorables. Siente la emoción que viven los jugadores antes de saltar al campo.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="font-semibold">Acceso a vestuarios locales</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="font-semibold">Visita guiada al Museo Histórico</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="font-semibold">Zona mixta y sala de prensa</span>
              </li>
            </ul>
            <button className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-primary-container transition-all shadow-xl scale-95 active:scale-100">Reservar Visita</button>
          </div>
        </div>
      </section>

      {/* How to get: Map & Transport */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="font-headline text-4xl font-extrabold text-center mb-16">Cómo Llegar</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">directions_bus</span>
                  </div>
                  <h4 className="font-headline text-xl font-bold">Autobús Urbano</h4>
                </div>
                <p className="text-on-surface-variant">Líneas C-Facultades, F-Huca y L-Huca. Paradas situadas a escasos metros del estadio.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">train</span>
                  </div>
                  <h4 className="font-headline text-xl font-bold">Tren / Cercanías</h4>
                </div>
                <p className="text-on-surface-variant">Estación Oviedo-Llamaquique (Renfe y FEVE) a 15 minutos a pie.</p>
              </div>
            </div>
            <div className="lg:col-span-2 relative h-[450px] rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-slate-200">
                <img 
                  alt="Map of Oviedo" 
                  className="w-full h-full object-cover grayscale opacity-80" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT8CiTMwNMEbAIYhNYoauliqG6nhoCGNncC9u74Bh48eLZtVZr8ufJuIVf-Mc9Z59XlJaxbjnPpl9DhMPAHjjnEmyOcYFzL7l5ZRoW12UfvksTr4iEzP4VnyPVYYeDz7ud2fdxX_dz4QcNHG0hwnzhm3wFx24T0e0TrGS3iTSoJtghawEuwc6h7UB3Mc6U5gMAZEHB5bCi3Ev9G8zs-GX4WDgZDhbXPjTEwFp0ExJQ4BvOHQC3bysmn8jkEZKHtE_UhOvTysQy3q8" 
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-4 rounded-xl shadow-2xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
                  <div className="pr-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Destino</p>
                    <p className="font-bold">Calle Ricardo Vázquez Prada</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 right-6 bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 cursor-pointer hover:bg-primary-container transition-colors">
                <span className="material-symbols-outlined text-sm">open_in_new</span>
                Abrir en Maps
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="max-w-screen-2xl mx-auto px-8 py-24">
        <div className="bg-primary rounded-3xl p-12 md:p-20 relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 -mr-32 -mt-32 rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-tertiary opacity-10 -ml-48 -mb-48 rounded-full"></div>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-white mb-6 relative z-10">¿Buscas tu asiento?</h2>
          <p className="text-primary-fixed text-xl max-w-2xl mb-10 relative z-10">Compra tus entradas para el próximo encuentro en el Tartiere y vive la pasión carbayona desde la grada.</p>
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <button className="bg-tertiary text-on-tertiary px-10 py-4 rounded-lg font-bold shadow-2xl hover:bg-tertiary-container transition-all">Próximos Partidos</button>
            <button className="bg-white/10 text-white backdrop-blur-md px-10 py-4 rounded-lg font-bold border border-white/20 hover:bg-white/20 transition-all">Información de Abonos</button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Estadio;
