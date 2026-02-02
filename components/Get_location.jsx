import { useState } from "react";

const LocationOnce = () => {
  const [location, setLocation] = useState(null);

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => alert(err.message)
    );
  };

  return (
    <div>
      <button onClick={getLocation}>Get Location</button>
      {location && <p>{location.lat}, {location.lng}</p>}
    </div>
  );
};

export default LocationOnce;