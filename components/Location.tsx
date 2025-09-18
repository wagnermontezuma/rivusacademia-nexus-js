'use client';

import React, { useState, useMemo } from 'react';
import { LOCATIONS } from '../constants';

const Location: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('PA');
  const [selectedCity, setSelectedCity] = useState<string>('Ananindeua');

  const availableStates = useMemo(() => [...new Set(LOCATIONS.map(loc => loc.state))], []);
  const availableCities = useMemo(() => [...new Set(LOCATIONS.filter(loc => loc.state === selectedState).map(loc => loc.city))], [selectedState]);
  
  const selectedLocation = useMemo(() => {
    return LOCATIONS.find(loc => loc.state === selectedState && loc.city === selectedCity) || LOCATIONS[0];
  }, [selectedState, selectedCity]);

  return (
    <section id="location" className="py-20 bg-rivus-grey">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossas Unidades</h2>
            <p className="text-rivus-text-muted max-w-2xl mx-auto">
            Encontre a Rivus Academia mais perto de você.
            </p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
          <select 
            value={selectedState} 
            onChange={(e) => {
              setSelectedState(e.target.value);
              // Auto-select first city of new state
              const firstCity = LOCATIONS.find(loc => loc.state === e.target.value)?.city;
              if (firstCity) setSelectedCity(firstCity);
            }} 
            className="bg-rivus-dark border border-[#444] text-white p-3 rounded-lg w-full md:w-auto"
          >
            {availableStates.map(state => <option key={state} value={state}>{state}</option>)}
          </select>
          <select 
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-rivus-dark border border-[#444] text-white p-3 rounded-lg w-full md:w-auto"
          >
            {availableCities.map(city => <option key={city} value={city}>{city}</option>)}
          </select>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 items-center bg-rivus-dark p-8 rounded-lg">
            <div className="space-y-4">
                <img src={selectedLocation.image} alt={`Fachada da ${selectedLocation.name}`} className="w-full h-64 object-cover rounded-lg"/>
                <h3 className="text-2xl font-bold text-rivus-orange">{selectedLocation.name}</h3>
                <p className="text-rivus-text-muted">{selectedLocation.address}</p>
                <a 
                    href={selectedLocation.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block bg-rivus-orange text-white font-bold py-3 px-6 rounded-lg hover:bg-rivus-orange-hover transform hover:scale-105 transition-all duration-300"
                >
                    Abrir no Google Maps
                </a>
            </div>
            <div className="h-96 rounded-lg overflow-hidden">
                <iframe
                    src={selectedLocation.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title={`Mapa de ${selectedLocation.name}`}
                ></iframe>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
