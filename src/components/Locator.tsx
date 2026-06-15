import { RESTAURANTS } from '../data';
import { MapPin, Search, Clock, Navigation } from 'lucide-react';
import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export function Locator() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRestaurants = RESTAURANTS.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">Знайдіть найближчий McDonald's</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 transition-colors">Ми завжди поруч, коли ви зголодніли.</p>
        
        <div className="relative max-w-xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 dark:text-gray-500 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-4 border border-gray-300 dark:border-gray-600 rounded-xl leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-[#DB0007] focus:border-[#DB0007] sm:text-sm shadow-sm transition-colors"
            placeholder="Введіть адресу або місто..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-[#FFC72C] dark:hover:border-[#FFC72C] hover:shadow-md transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors">{restaurant.name}</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 transition-colors">
                    <Navigation className="w-3 h-3 mr-1" />
                    {restaurant.distance}
                  </span>
                </div>
                <div className="flex items-start text-gray-500 dark:text-gray-400 text-sm mb-3 transition-colors">
                  <MapPin className="w-4 h-4 mr-1.5 mt-0.5 flex-shrink-0 text-gray-400 dark:text-gray-500 transition-colors" />
                  <span>{restaurant.address}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="w-4 h-4 mr-1.5 text-gray-400 dark:text-gray-500 transition-colors" />
                  {restaurant.isOpen ? (
                    <span className="text-green-600 dark:text-green-400 font-medium border border-green-100 dark:border-green-900/50 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded text-xs mr-2 transition-colors">Відчинено</span>
                  ) : (
                    <span className="text-red-600 dark:text-red-400 font-medium border border-red-100 dark:border-red-900/50 bg-red-50 dark:bg-red-900/30 px-2 py-0.5 rounded text-xs mr-2 transition-colors">Зачинено</span>
                  )}
                  <span className="text-gray-500 dark:text-gray-400 transition-colors">До {restaurant.closingTime}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 transition-colors">
              Ресторанів не знайдено за вашим запитом.
            </div>
          )}
        </div>
        
        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center min-h-[400px] lg:min-h-[600px] relative overflow-hidden transition-colors">
          {!hasValidKey ? (
            <div className="text-center px-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Google Maps API Key Required</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 transition-colors">You need an API key to display the map.</p>
              <ol className="text-left text-sm text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside transition-colors">
                <li><a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener" className="text-blue-600 dark:text-blue-400 hover:underline">Get an API Key</a></li>
                <li>Open <strong>Settings</strong> (⚙️ gear icon, top-right)</li>
                <li>Select <strong>Secrets</strong></li>
                <li>Add <code>GOOGLE_MAPS_PLATFORM_KEY</code></li>
                <li>The page will auto-reload.</li>
              </ol>
            </div>
          ) : (
            <APIProvider apiKey={API_KEY} version="weekly">
              <Map
                defaultCenter={{lat: 50.4485, lng: 30.5217}}
                defaultZoom={12}
                mapId="MCDONALDS_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{width: '100%', height: '100%'}}
              >
                {filteredRestaurants.map(r => r.position && (
                  <AdvancedMarker key={r.id} position={r.position} title={r.name}>
                    <Pin background="#DB0007" glyphColor="#FFC72C" borderColor="#FFC72C" />
                  </AdvancedMarker>
                ))}
              </Map>
            </APIProvider>
          )}
        </div>
      </div>
    </div>
  );
}
