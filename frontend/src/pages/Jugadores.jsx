import React from 'react';

const Jugadores = () => {
  const players = [
    { name: 'Santi Cazorla', position: 'Centrocampista', number: '8', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSpQIkvqj2h7BUxBIviX8mB0lCmEBP_JWR-1YsbE-8_JIsjv2LaPgrDv-FrSDsT_ZgBvwvl5oy4cBYnA8_xgLTLIJAxJ8kr0PIQiYKmbM1kXNcLxbLzv_i0nPw3ZQAYWYm6jaDEcEzzc__Vit1QYBkLrwXZPc5LmhcEqTQxxGaKokK9bp5FeVjToafUPSHc-60llWuToCEaxqKRSpKE7ZV3defqS0Y0-HUWj4WsKfJyIjjUi8ncgNSTy69wKnN3Ua6_eYlTlhJNF4' },
    { name: 'Dani Calvo', position: 'Defensa', number: '12', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1PeXNgbFH3xJqokGrR501BSHYPLbdSU37a29gmO1-pj4m0aMqIVQiGI7gicr2JgXDClUevF-ZmcgCdpPWMP-dXgZ9Pw2y_2d6jj-WLoO2s1LGoQ5Ld3tBcuX15q1Ir6a47YsSXI0qK9Z6LOUNJ2fKIDyQBVkxeoqpU9M3a5QxnwO88p5u8L3tvg5usH1-ZBlpo97yHDSCn1sWft1qt7LC5Aqos2TnmSyksn3oG__A9FXAnKFsuNnSOe2vVsBzwSxygsd-OMjRe4U' },
    { name: 'Seoane', position: 'Centrocampista', number: '10', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb5bB2kb5hT3Cu-B8p3LP7Zjid4LIOO8P4fqlO1EmUa3LhidsyGw_1YXUrBABRqgJvSxRbr5SmvJGtxNevrzMFAvdbFOoH8cOYTvdz69hHY4d9rxuLzsIT9nBt100cykebISUlRD_uZKmDVkMmj-4KVl9OusQ8QjAb9zw4BBkmAa6tLbjWJunjSSaFOmhKLKSMu2VjAOQxVhA2e6yHdNj3O8GAROaENvOdDDBRbRXBoWS2abO9C79pCtnWG62wbfyu6dmjlAxV_GQ' },
    { name: 'Viti Rozada', position: 'Lateral', number: '7', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACQWCqm0F4dIm9ByOIj3Iz8vIxHuJbep4uxEYkCr9CWDnmzW6DzL5InSiEciC0b-e4kI8P3G6I2rpArke3m3HbDf05PyVHrNW94TnVAgIKx3Wb5UcMt2Z2Lp1Kmvi8sIokY0sGpvDxMip_9YYjxrucSLygH9y7Kzl5J8t_KcUWaaj9ohQTbS-J5GDYEYnt_ohmeDjTIntIEWaaX1o0W74ppezjn3Sph9G8HHbCvafYcmCoZP9OLhhwtuhtt-4F2Sz0XoulNYkiiCE' },
  ];

  return (
    <main className="pt-16">
      <section className="bg-primary py-24 text-white text-center">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h1 className="font-headline text-6xl font-black mb-4">Primer Equipo</h1>
          <p className="text-xl opacity-80 uppercase tracking-widest font-bold">Temporada 2023/2024</p>
        </div>
      </section>

      <section className="py-24 px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {players.map((player) => (
            <div key={player.number} className="group relative overflow-hidden rounded-2xl bg-surface-container-low shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={player.img} alt={player.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary to-transparent text-white">
                <span className="text-4xl font-black opacity-30 absolute top-4 right-6 font-headline">{player.number}</span>
                <p className="text-sm font-bold uppercase tracking-widest text-tertiary-fixed mb-1">{player.position}</p>
                <h3 className="text-2xl font-bold font-headline">{player.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-screen-2xl mx-auto px-8 py-24 border-t border-outline-variant/20">
        <div className="bg-surface-container-low p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black text-primary mb-6">Cantera Carbayona</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed">Nuestra base en El Requexón es el motor del club. Formando no solo futbolistas, sino personas con los valores del Real Oviedo.</p>
          </div>
          <button className="px-10 py-4 bg-primary text-white font-bold rounded-lg shadow-xl hover:bg-primary-container transition-all">Ver Equipos Base</button>
        </div>
      </section>
    </main>
  );
};

export default Jugadores;
