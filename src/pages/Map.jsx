import React, { useEffect, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';

export default function MapPage(){
  const [chargerType, setChargerType] = useState('all');
  const navigate = useNavigate();

  useEffect(()=>{
    // initialize map
    const map = L.map('map').setView([13.736717,100.523186], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // sample markers with types
    const markers = [
      { name: 'Central World', lat:13.7466, lng:100.5390, type: 'AC' },
      { name: 'Siam Paragon', lat:13.7460, lng:100.5345, type: 'DC' },
      { name: 'MBK Center', lat:13.7469, lng:100.5291, type: 'AC' },
      { name: 'EmQuartier', lat:13.7320, lng:100.5690, type: 'DC' },
      { name: 'Terminal 21', lat:13.7380, lng:100.5600, type: 'AC' },
      { name: 'Asiatique', lat:13.7200, lng:100.5130, type: 'DC' },
      { name: 'Chatuchak Weekend Market', lat:13.8000, lng:100.5500, type: 'AC' },
      { name: 'Lumpini Park', lat:13.7310, lng:100.5410, type: 'DC' },
      { name: 'Bangkok Hospital', lat:13.7200, lng:100.5400, type: 'AC' },
      { name: 'Sukhumvit Road', lat:13.7400, lng:100.5500, type: 'DC' },
      { name: 'Silom Road', lat:13.7280, lng:100.5340, type: 'AC' },
      { name: 'Ratchadamri Road', lat:13.7390, lng:100.5400, type: 'DC' },
      { name: 'Phra Khanong', lat:13.7000, lng:100.6000, type: 'AC' },
      { name: 'On Nut', lat:13.7050, lng:100.6000, type: 'DC' },
      { name: 'Bang Na', lat:13.6800, lng:100.6200, type: 'AC' },
      { name: 'Pattaya Beach', lat:12.9270, lng:100.8770, type: 'DC' },
      { name: 'Chiang Mai Night Bazaar', lat:18.7900, lng:98.9850, type: 'AC' },
      { name: 'Phuket Old Town', lat:7.8900, lng:98.3700, type: 'DC' },
      { name: 'Krabi Airport', lat:8.1000, lng:98.9900, type: 'AC' },
      { name: 'Hua Hin Beach', lat:12.5700, lng:99.9600, type: 'DC' }
    ];

    const filteredMarkers = chargerType === 'all' ? markers : markers.filter(m => m.type === chargerType);

    filteredMarkers.forEach(m=>{
      const icon = L.icon({
        iconUrl: m.type === 'AC' ? 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png' : 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-violet.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });
      const marker = L.marker([m.lat, m.lng], { icon }).addTo(map).bindPopup(`<b>${m.name}</b><br/>${m.type} Charger`);
      marker.on('click', () => {
        navigate('/booking');
      });
    });

    return ()=> {
      map.remove();
    }
  }, [chargerType]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl mb-4">Map - สถานีชาร์จ</h2>
      <div className="mb-4 flex justify-center space-x-4">
        <button onClick={() => setChargerType('all')} className={`px-4 py-2 rounded ${chargerType === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>All</button>
        <button onClick={() => setChargerType('AC')} className={`px-4 py-2 rounded ${chargerType === 'AC' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>AC Charger</button>
        <button onClick={() => setChargerType('DC')} className={`px-4 py-2 rounded ${chargerType === 'DC' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>DC Fast Charger</button>
      </div>
      <div id="map" className="rounded shadow" />
      <p className="mt-3 text-sm text-gray-600">ตัวอย่างใช้ Leaflet + OpenStreetMap</p>
    </div>
  )
}
