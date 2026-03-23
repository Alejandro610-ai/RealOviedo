import React from 'react';

const Historia = () => {
  const milestones = [
    { year: '1926', title: 'Fundación del Club', description: 'El Real Oviedo nace de la fusión del Real Club Deportivo de Oviedo y el Stadium Club Ovetense.' },
    { year: '1933', title: 'Ascenso a Primera', description: 'Primer equipo asturiano en alcanzar la máxima categoría del fútbol español.' },
    { year: '1963', title: 'Tercer puesto en Liga', description: 'Una de las mejores clasificaciones históricas, luchando contra los grandes de España.' },
    { year: '1991', title: 'Clasificación UEFA', description: 'El club debuta en competiciones europeas tras una temporada memorable.' },
    { year: '2003', title: 'Crisis y Resurgimiento', description: 'La afición salva al club en su momento más crítico, demostrando que es "El Orgullo del Norte".' },
  ];

  return (
    <main className="pt-16">
      <section className="relative h-[600px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <img 
            className="w-full h-full object-cover mix-blend-overlay opacity-60 editorial-img" 
            alt="History of Real Oviedo"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuACQWCqm0F4dIm9ByOIj3Iz8vIxHuJbep4uxEYkCr9CWDnmzW6DzL5InSiEciC0b-e4kI8P3G6I2rpArke3m3HbDf05PyVHrNW94TnVAgIKx3Wb5UcMt2Z2Lp1Kmvi8sIokY0sGpvDxMip_9YYjxrucSLygH9y7Kzl5J8t_KcUWaaj9ohQTbS-J5GDYEYnt_ohmeDjTIntIEWaaX1o0W74ppezjn3Sph9G8HHbCvafYcmCoZP9OLhhwtuhtt-4F2Sz0XoulNYkiiCE" 
          />
        </div>
        <div className="absolute inset-0 hero-gradient z-10"></div>
        <div className="relative z-20 max-w-screen-2xl mx-auto px-8 w-full text-white text-center">
          <h1 className="font-headline text-6xl md:text-8xl font-extrabold tracking-tight mb-4">Nuestra Historia</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">Casi un siglo de pasión, lucha y orgullo carbayón. Conoce los momentos que forjaron nuestra leyenda.</p>
        </div>
      </section>

      <section className="py-24 px-8 max-w-4xl mx-auto">
        <div className="space-y-16">
          {milestones.map((milestone, index) => (
            <div key={milestone.year} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 text-center md:text-left">
                <span className="text-7xl font-black text-primary/10 font-headline block mb-[-2rem]">{milestone.year}</span>
                <h3 className="text-3xl font-bold text-primary mb-4 relative z-10">{milestone.title}</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">{milestone.description}</p>
              </div>
              <div className="w-full md:w-1/2 h-64 bg-slate-100 rounded-2xl overflow-hidden shadow-xl border border-outline-variant/20">
                 <img 
                   src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDC0aP1udp5O93ortLJ3EoKwCbGdHlvgF10LbAFR-WQ5vbMe-lfyo51awfTOUYb6EnLQFEN13g9G4WdySiJuRC99RzQtL1ZbvVvoP7kPT4AWyq3vqiVcunwOTgss5NolPVPYuotEYYglOkvl14woFCnxM4AXErW4bUZaG8S1GMqhfpguHkDk4qCqI5hwVQ2Hdi8TQE1fsSJ-dT6V6Pu4IzsksAqRiOfP-koH_-vZxdNCyCatTvqZ7aBoJ3Su7m5g77ymQm-XuZQA4M`}
                   alt={milestone.title}
                   className="w-full h-full object-cover"
                 />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-container py-24 text-white text-center">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="font-headline text-4xl font-bold mb-8">¿Quieres saber más?</h2>
          <button className="px-10 py-4 bg-tertiary text-on-tertiary font-bold rounded-lg shadow-xl hover:bg-tertiary-container transition-all">Visita el Museo en el Estadio</button>
        </div>
      </section>
    </main>
  );
};

export default Historia;
