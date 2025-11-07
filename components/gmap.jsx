"use client"
import { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Clock, Car, Bus, Train, Plane, TrendingUp ,TrainFront,Footprints} from 'lucide-react';
 import Image from 'next/image';
export default function DistanceCalculator({handleScroll}) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mapsLoaded, setMapsLoaded] = useState(false);
  const [recommendedModes, setRecommendedModes] = useState([]);
  const [selectedMode, setSelectedMode] = useState('DRIVING');
  const [directionsData, setDirectionsData] = useState({});
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const directionsRenderersRef = useRef([]);
 
  const fromLocations = [
    "Aloft Dubai Airport",
    "Aloft Al Mina",
    "Fairmont Hotel, SZR",
    "Hyde , dubai",
    "ibis, One Central Dubai",
    "ibis, World Trade Centre",
    "Le Meridien Dubai Hotel & Conference Centre",
    "Mariott Hotel, Al Jaddaf",
    "Millennium Plaza Downtown Hotel",
    "Novotel, World Trade Centre",
    "STUDIO M Arabian Plaza",
    "Swissotel, Al Ghurair",
    "Mama Shelter , dubai",
    "Aparthotel Adagio, Deira (Coming Soon)",
    "Ibis Style, Gold District (Coming Soon)",
    "Ibis Styles, Deira (Coming Soon)",
    "Mercure, Deira (Coming Soon)",
    "JA Lake View Hotel",
    "JA Palm Tree Court",
    "JA Ocean View Hotel",
    "The Manor by JA",
    "Mövenpick Grand Plaza",
    "Novotel Barsha",
    "Pullman, JLT",
    "Sofitel Dubai Jumeirah Beach"
  ];
 
  const toLocations = [
    "Dubai Exhibition Centre, Boulevard 2020 - Madinat Al Mataar - Dubai South - Dubai - United Arab Emirates",
    "Dubai World Trade Center"
  ];
 
useEffect(() => {
    const loadGoogleMaps = () => {
      if (window.google && window.google.maps) {
        setMapsLoaded(true);
        return;
      }
 
      // Check if script already exists in DOM
      const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
      if (existingScript) {
        // Script exists, wait for it to load
        if (window.google && window.google.maps) {
          setMapsLoaded(true);
        } else {
          existingScript.addEventListener('load', () => setMapsLoaded(true));
        }
        return;
      }
 
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyAA7Ud0nDB1NmqHC_pO_gtwsMeyWv_VVLM&libraries=places,geometry`;
      script.async = true;
      script.defer = true;
      script.onload = () => setMapsLoaded(true);
      script.onerror = () => setError('Failed to load Google Maps');
      document.head.appendChild(script);
    };
 
    loadGoogleMaps();
  }, []);
 
  const getTransportRecommendations = (distanceInKm) => {
    const modes = [];
   
    if (distanceInKm < 500) {
      modes.push(
        { name: 'Car', icon: Car, color: 'from-blue-400 to-blue-500', description: 'Convenient & Flexible' },
        { name: 'Bus', icon: Bus, color: 'from-green-400 to-green-500', description: 'Economical Choice' }
      );
    } else if (distanceInKm >= 500 && distanceInKm < 1000) {
      modes.push(
        { name: 'Car', icon: Car, color: 'from-blue-400 to-blue-500', description: 'Road Trip' },
        { name: 'Bus', icon: Bus, color: 'from-green-400 to-green-500', description: 'Budget Friendly' },
        { name: 'Train', icon: TrainFront, color: 'from-purple-400 to-purple-500', description: 'Comfortable Journey' },
        { name: 'Flight', icon: Plane, color: 'from-orange-400 to-orange-500', description: 'Fast & Efficient' }
      );
    } else {
      modes.push(
        { name: 'Flight', icon: Plane, color: 'from-orange-400 to-orange-500', description: 'Best for Long Distance' }
      );
    }
   
    return modes;
  };
 
  const initializeMap = (fromLocation, toLocation) => {
    if (!mapRef.current || !window.google) return;
 
    const map = new window.google.maps.Map(mapRef.current, {
      zoom: 7,
      mapTypeId: 'roadmap',
      styles: [
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [{ color: '#a8d5ff' }]
        },
        {
          featureType: 'landscape',
          elementType: 'geometry',
          stylers: [{ color: '#f5f5f5' }]
        }
      ]
    });
 
    mapInstanceRef.current = map;
 
    const bounds = new window.google.maps.LatLngBounds();
 
    new window.google.maps.Marker({
      position: fromLocation,
      map: map,
      title: 'Start',
      label: 'A',
      animation: window.google.maps.Animation.DROP
    });
 
    new window.google.maps.Marker({
      position: toLocation,
      map: map,
      title: 'End',
      label: 'B',
      animation: window.google.maps.Animation.DROP
    });
 
    bounds.extend(fromLocation);
    bounds.extend(toLocation);
 
    map.fitBounds(bounds);
  };
 
  const calculateDirections = async (from, to, mode) => {
    if (!window.google) return null;
 
    const directionsService = new window.google.maps.DirectionsService();
 
    try {
      const result = await new Promise((resolve, reject) => {
        directionsService.route(
          {
            origin: from,
            destination: to,
            travelMode: window.google.maps.TravelMode[mode],
            provideRouteAlternatives: false
          },
          (response, status) => {
            if (status === 'OK') {
              resolve(response);
            } else {
              reject(status);
            }
          }
        );
      });
 
      return result;
    } catch (error) {
      console.error(`Error getting ${mode} directions:`, error);
      return null;
    }
  };
 
  const displayDirections = async (fromAddr, toAddr) => {
    if (!mapInstanceRef.current) return;
 
    directionsRenderersRef.current.forEach(renderer => renderer.setMap(null));
    directionsRenderersRef.current = [];
 
    const modes = ['DRIVING', 'TRANSIT', 'WALKING'];
    const colors = ['#3B82F6', '#10B981', '#F59E0B'];
    const newDirectionsData = {};
 
    for (let i = 0; i < modes.length; i++) {
      const mode = modes[i];
      const directions = await calculateDirections(fromAddr, toAddr, mode);
     
      if (directions) {
        const isVisible = mode === 'DRIVING';
       
        const renderer = new window.google.maps.DirectionsRenderer({
          map: mapInstanceRef.current,
          directions: directions,
          suppressMarkers: true,
          polylineOptions: {
            strokeColor: colors[i],
            strokeWeight: isVisible ? 5 : 0,
            strokeOpacity: isVisible ? 0.8 : 0,
            zIndex: isVisible ? 100 : 0
          }
        });
 
        directionsRenderersRef.current.push(renderer);
 
        const route = directions.routes[0];
        const leg = route.legs[0];
       
        newDirectionsData[mode] = {
          distance: leg.distance.text,
          duration: leg.duration.text,
          steps: leg.steps.length
        };
      }
    }
 
    setDirectionsData(newDirectionsData);
  };
 
  const updateDirectionsVisibility = (mode) => {
    const modes = ['DRIVING', 'TRANSIT', 'WALKING'];
    const modeIndex = modes.indexOf(mode);
    const colors = ['#3B82F6', '#10B981', '#F59E0B'];
 
    directionsRenderersRef.current.forEach((renderer, idx) => {
      if (renderer && renderer.getDirections()) {
        const isSelected = idx === modeIndex;
       
        renderer.setMap(null);
        renderer.setMap(mapInstanceRef.current);
        renderer.setOptions({
          polylineOptions: {
            strokeColor: colors[idx],
            strokeWeight: isSelected ? 5 : 0,
            strokeOpacity: isSelected ? 0.8 : 0,
            zIndex: isSelected ? 100 : 0
          },
          suppressMarkers: true
        });
       
        renderer.setDirections(renderer.getDirections());
      }
    });
  };
 
  const calculateDistance = async () => {
    if (!from || !to) {
      setError('Please enter both locations');
      return;
    }
 
    if (!window.google || !window.google.maps) {
      setError('Google Maps is not loaded yet');
      return;
    }
 
    setLoading(true);
    setError('');
    setResults(null);
    setRecommendedModes([]);
    setDirectionsData({});
 
    const service = new window.google.maps.DistanceMatrixService();
    const geocoder = new window.google.maps.Geocoder();
 
    try {
      service.getDistanceMatrix(
        {
          origins: [from],
          destinations: [to],
          travelMode: window.google.maps.TravelMode.DRIVING,
          unitSystem: window.google.maps.UnitSystem.METRIC,
        },
        async (response, status) => {
          if (status === 'OK' && response.rows[0].elements[0].status === 'OK') {
            const result = response.rows[0].elements[0];
            const distanceInKm = result.distance.value / 1000;
           
            try {
              const fromResult = await new Promise((resolve, reject) => {
                geocoder.geocode({ address: from }, (results, status) => {
                  if (status === 'OK') resolve(results[0].geometry.location);
                  else reject(status);
                });
              });
 
              const toResult = await new Promise((resolve, reject) => {
                geocoder.geocode({ address: to }, (results, status) => {
                  if (status === 'OK') resolve(results[0].geometry.location);
                  else reject(status);
                });
              });
 
              setResults({
                distance: result.distance.text,
                duration: result.duration.text,
                distanceValue: result.distance.value,
                distanceInKm: distanceInKm,
              });
             
              setRecommendedModes(getTransportRecommendations(distanceInKm));
              setSelectedMode('DRIVING');
             
              setTimeout(() => {
                initializeMap(
                  { lat: fromResult.lat(), lng: fromResult.lng() },
                  { lat: toResult.lat(), lng: toResult.lng() }
                );
                displayDirections(from, to);
              }, 100);
             
            } catch (geocodeError) {
              console.error('Geocoding error:', geocodeError);
              setResults({
                distance: result.distance.text,
                duration: result.duration.text,
                distanceValue: result.distance.value,
                distanceInKm: distanceInKm,
              });
              setRecommendedModes(getTransportRecommendations(distanceInKm));
            }
           
            setLoading(false);
          } else {
            setError('Could not calculate distance. Please check your locations.');
            setLoading(false);
          }
        }
      );
    } catch (err) {
      console.error('Error calculating distance:', err);
      setError('An error occurred while calculating distance.');
      setLoading(false);
    }
  };
 
  const handleModeChange = (mode) => {
    setSelectedMode(mode);
    updateDirectionsVisibility(mode);
  };
 
  return (
    <div className=" bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <div className='flex gap-2 p-2 '>
        <h3 className='font-semibold'>Plan Your Visit Efficiently </h3>
<MapPin className='h-6 w-6 text-white bg-[#FFC107] p-1 rounded-md'/>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-slate-200">
          <div className="flex gap-2 mb-3">
            <div className="relative flex-1">
              <MapPin className="absolute left-2 top-1/2 transform -translate-y-1/2 text-indigo-500 pointer-events-none z-10" size={12} />
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full pl-7 pr-2 py-2 border border-slate-300 text-black rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none text-xs transition-all appearance-none bg-white cursor-pointer"
              >
                <option value="">Select starting location</option>
                {fromLocations.map((location, idx) => (
                  <option key={idx} value={location}>{location}</option>
                ))}
              </select>
            </div>
 
            <div className="relative flex-1">
              <MapPin className="absolute left-2 top-1/2 transform -translate-y-1/2 text-blue-500 pointer-events-none z-10" size={12} />
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full pl-7 pr-2 py-2 border border-slate-300 text-black rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none text-xs transition-all appearance-none bg-white cursor-pointer"
              >
                <option value="">Select destination</option>
                {toLocations.map((location, idx) => (
                  <option key={idx} value={location}>{location}</option>
                ))}
              </select>
            </div>
 
            <button
              onClick={calculateDistance}
              disabled={loading || !mapsLoaded}
              className="px-4 py-2 bg-[#FFC107] cursor-pointer hover:bg-[#FFC107] disabled:bg-gray-400 text-white font-semibold rounded-lg transition-all text-xs shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 disabled:transform-none disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Loading
                </span>
              ) : (
                'Calculate Distance'
              )}
            </button>
             <button
            onClick={handleScroll}
              className="px-4 py-2 bg-[#FFC107] cursor-pointer hover:bg-[#FFC107] disabled:bg-gray-400 text-white font-semibold rounded-lg transition-all text-xs shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 disabled:transform-none disabled:cursor-not-allowed whitespace-nowrap"
            >
            Plan my visit
            </button>
          </div>
 
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-xs text-red-700 mb-3">
              ⚠️ {error}
            </div>
          )}
 
          {results && (
            <div className="space-y-3 animate-fadeIn">
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-2 border border-indigo-200">
                <div className="flex items-center justify-center gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-indigo-600" />
                    <span className="font-semibold text-slate-700 text-xs">{results.distance}</span>
                  </div>
                  <div className="w-px h-3 bg-slate-300"></div>
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-blue-600" />
                    <span className="font-semibold text-slate-700 text-xs">{results.duration}</span>
                  </div>
                  <div className="w-px h-3 bg-slate-300"></div>
                  <div className="flex items-center gap-2">
                    <Car size={12} className="text-slate-600" />
                    <span className="text-slate-600 text-xs">Driving</span>
                  </div>
                </div>
              </div>
 
              {Object.keys(directionsData).length > 0 && (
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <h3 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-2">
                    <TrendingUp size={12} className="text-indigo-500" />
                    Route Options (Select to View on Map)
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['TRANSIT', 'DRIVING', 'WALKING'].map((mode, idx) => {
                      const data = directionsData[mode];
                      if (!data) return null;
                     
                      const icons = [TrainFront,Car, Footprints];
                      const labels = ['Transit (Metro)', 'Driving (Cab)', 'Walking'];
                      const Icon = icons[idx];
                     
                      const styleConfig = {
                        TRANSIT: {
                          border: selectedMode === 'TRANSIT' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white hover:border-slate-300',
                          icon: 'text-blue-600'
                        },
                        DRIVING: {
                          border: selectedMode === 'DRIVING' ? 'border-green-500 bg-green-50' : 'border-slate-200 bg-white hover:border-slate-300',
                          icon: 'text-green-600'
                        },
                        WALKING: {
                          border: selectedMode === 'WALKING' ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white hover:border-slate-300',
                          icon: 'text-orange-600'
                        }
                      };
                     
                      return (
                        <button
                          key={mode}
                          onClick={() => handleModeChange(mode)}
                          className={`p-2 rounded-lg border-2 transition-all cursor-pointer ${styleConfig[mode].border}`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Icon size={12} className={styleConfig[mode].icon} />
                            <span className="text-xs font-semibold text-slate-800">{labels[idx]}</span>
                          </div>
                          <div className="text-xs text-slate-600">{data.distance}</div>
                          <div className="text-xs text-slate-500">{data.duration}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
 
              <div className="">
                <div className="bg-slate-100 rounded-xl overflow-hidden border-2 border-slate-200 shadow-lg">
                  <div
                    ref={mapRef}
                    className="w-full h-64"
                    style={{ minHeight: '256px' }}
                  ></div>
                </div>
 
                {/* <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                  <h3 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-2">
                    <Navigation size={12} className="text-indigo-500" />
                    Recommended Transport Modes
                  </h3>
                 
                  <div className="grid grid-cols-2 gap-2">
                    {recommendedModes.map((mode, idx) => {
                      const Icon = mode.icon;
                      return (
                        <div
                          key={idx}
                          className="bg-white rounded-lg p-2 border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-md group cursor-pointer"
                        >
                          <div className={`w-7 h-7 bg-gradient-to-br ${mode.color} rounded-lg flex items-center justify-center mb-1 group-hover:scale-110 transition-transform`}>
                            <Icon size={14} className="text-white" />
                          </div>
                          <p className="text-xs font-semibold text-slate-800">{mode.name}</p>
                          <p className="text-xs text-slate-500">{mode.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div> */}
              </div>
            </div>
          )}
        </div>
 
        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
         
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out;
          }
        `}</style>
      </div>
    </div>
  );
}
 