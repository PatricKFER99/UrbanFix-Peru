import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import { AlertTriangle, MapPin, X, Send } from 'lucide-react'

// 1. COMPONENTE INVISIBLE QUE DETECTA LOS CLICS EN EL MAPA
function LocationSelector({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      // Cuando hacen clic, enviamos la coordenada (lat, lng) hacia arriba
      onLocationSelect(e.latlng)
    },
  })
  return null
}

function App() {
  const [position, setPosition] = useState([-12.0464, -77.0428]) // Centro de Lima
  const [newReport, setNewReport] = useState(null) // Aquí guardamos el reporte nuevo
  const [formVisible, setFormVisible] = useState(false) // ¿Mostramos el formulario?

  // Función que se activa al tocar el mapa
  const handleMapClick = (latlng) => {
    setNewReport({ lat: latlng.lat, lng: latlng.lng })
    setFormVisible(true) // Mostramos el formulario
  }

  return (
    <div className="relative h-screen w-full bg-gray-900 text-slate-800 font-sans">
      
      {/* EL MAPA */}
      <MapContainer 
        center={position} 
        zoom={15} 
        scrollWheelZoom={true} 
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Invocamos al detector de clics */}
        <LocationSelector onLocationSelect={handleMapClick} />

        {/* Si hay un reporte nuevo, ponemos un marcador temporal ahí */}
        {newReport && (
            <Marker position={[newReport.lat, newReport.lng]}>
                <Popup>¡Aquí será el reporte!</Popup>
            </Marker>
        )}
      </MapContainer>

      {/* HEADER SUPERIOR */}
      <div className="absolute top-4 left-0 w-full px-4 z-[1000] pointer-events-none">
        <div className="bg-white/95 backdrop-blur shadow-xl rounded-xl p-3 flex items-center justify-between pointer-events-auto max-w-lg mx-auto border border-gray-200">
           <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <MapPin size={20} />
              </div>
              <div>
                <h1 className="font-bold text-gray-800 leading-tight">UrbanFix Perú</h1>
                <p className="text-xs text-gray-500">Toca el mapa para reportar</p>
              </div>
           </div>
        </div>
      </div>

      {/* FORMULARIO FLOTANTE (SOLO APARECE AL HACER CLIC) */}
      {formVisible && (
        <div className="absolute inset-0 z-[2000] bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
            
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
                {/* Cabecera del Formulario */}
                <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
                    <h3 className="font-bold flex items-center gap-2">
                        <AlertTriangle size={18} /> Nuevo Reporte
                    </h3>
                    <button onClick={() => setFormVisible(false)} className="hover:bg-blue-700 p-1 rounded-full transition">
                        <X size={20} />
                    </button>
                </div>

                {/* Cuerpo del Formulario */}
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tipo de Problema</label>
                        <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium">
                            <option>🚧 Pista en mal estado / Hueco</option>
                            <option>🗑️ Basura acumulada</option>
                            <option>🚦 Semáforo malogrado</option>
                            <option>💡 Alumbrado público roto</option>
                            <option>🚨 Zona peligrosa / Robo</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Descripción</label>
                        <textarea 
                            rows="3" 
                            placeholder="Ej: Hay un hueco enorme hace 2 semanas..."
                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                        ></textarea>
                    </div>

                    <div className="pt-2">
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/30">
                            <Send size={18} />
                            ENVIAR REPORTE
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

    </div>
  )
}

export default App