'use client';

import { useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import * as exifr from 'exifr';

const containerStyle = {
  width: '100%',
  height: '500px',
};

const LivePhotoMap = () => {
  const [photos, setPhotos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    const results = await Promise.all(
      files.map(async (file) => {
        const gps = await exifr.gps(file);
        return {
          url: URL.createObjectURL(file),
          lat: gps?.latitude || null,
          lng: gps?.longitude || null,
        };
      })
    );
    setPhotos(results.filter((p) => p.lat && p.lng));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Live Photo Map (Google)</h1>
      <input type="file" accept="image/*" multiple onChange={handleUpload} />
      <div className="mt-4">
        <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={photos[0] ? { lat: photos[0].lat, lng: photos[0].lng } : { lat: 0, lng: 0 }}
            zoom={photos.length ? 4 : 2}
          >
            {photos.map((photo, index) => (
              <Marker
                key={index}
                position={{ lat: photo.lat, lng: photo.lng }}
                onClick={() => setActiveIndex(index)}
              />
            ))}
            {activeIndex !== null && (
              <InfoWindow
                position={{
                  lat: photos[activeIndex].lat,
                  lng: photos[activeIndex].lng,
                }}
                onCloseClick={() => setActiveIndex(null)}
              >
                <div>
                  <img src={photos[activeIndex].url} alt="photo" width="150" />
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>
    </div>
  );
};

export default LivePhotoMap;
