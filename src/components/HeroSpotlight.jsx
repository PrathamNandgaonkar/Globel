import React from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import styles from './HeroSpotlight.module.css';

// Lightweight world atlas topojson
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// accurate coordinates [longitude, latitude] for global destinations
const MOCK_COUNTRIES = [
  { id: 'ESP', name: 'Spain', score: 67, coordinates: [-3.7038, 40.4168], flag: '🇪🇸' },
  { id: 'DEU', name: 'Germany', score: 70, coordinates: [10.4515, 51.1657], flag: '🇩🇪' },
  { id: 'GBR', name: 'UK', score: 65, coordinates: [-3.4360, 55.3781], flag: '🇬🇧' },
  { id: 'PRT', name: 'Portugal', score: 69, coordinates: [-8.2245, 39.3999], flag: '🇵🇹' },
  { id: 'FRA', name: 'France', score: 61, coordinates: [2.2137, 46.2276], flag: '🇫🇷' },
  { id: 'ITA', name: 'Italy', score: 58, coordinates: [12.5674, 41.8719], flag: '🇮🇹' },
  { id: 'SWE', name: 'Sweden', score: 64, coordinates: [18.0686, 59.3293], flag: '🇸🇪' },
  { id: 'FIN', name: 'Finland', score: 76, coordinates: [24.9384, 60.1699], flag: '🇫🇮' },
  { id: 'CAN', name: 'Canada', score: 85, coordinates: [-106.3468, 56.1304], flag: '🇨🇦' },
  { id: 'AUS', name: 'Australia', score: 82, coordinates: [133.7751, -25.2744], flag: '🇦🇺' },
  { id: 'JPN', name: 'Japan', score: 78, coordinates: [138.2529, 36.2048], flag: '🇯🇵' },
  { id: 'ARE', name: 'UAE', score: 81, coordinates: [55.2708, 25.2048], flag: '🇦🇪' },
  { id: 'SGP', name: 'Singapore', score: 80, coordinates: [103.8198, 1.3521], flag: '🇸🇬' },
  { id: 'MEX', name: 'Mexico', score: 60, coordinates: [-102.5528, 23.6345], flag: '🇲🇽' },
  { id: 'THA', name: 'Thailand', score: 72, coordinates: [100.9925, 15.8700], flag: '🇹🇭' },
  { id: 'NLD', name: 'Netherlands', score: 74, coordinates: [5.2913, 52.1326], flag: '🇳🇱' },
  { id: 'CHE', name: 'Switzerland', score: 88, coordinates: [8.2275, 46.8182], flag: '🇨🇭' },
  { id: 'USA', name: 'USA', score: 75, coordinates: [-95.7129, 37.0902], flag: '🇺🇸' },
  { id: 'NZL', name: 'New Zealand', score: 86, coordinates: [174.8860, -40.9006], flag: '🇳🇿' },
  { id: 'TUR', name: 'Turkey', score: 47, coordinates: [35.2433, 38.9637], flag: '🇹🇷' }
];

const MapLayer = () => {
  const navigate = useNavigate();

  const handleCountryClick = (geo) => {
    if (geo.properties && geo.properties.name) {
      const countryCode = geo.properties.name.toLowerCase().replace(/\s+/g, '-');
      navigate(`/country/${countryCode}`);
    }
  };

  return (
    <ComposableMap 
      projection="geoMercator" 
      projectionConfig={{ scale: 160, center: [20, 20] }} 
      width={1000} 
      height={650} 
      className={styles.mapSVG}
    >
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              onClick={() => handleCountryClick(geo)}
              fill="var(--color-bg-light)"
              stroke="#D1D5DB"
              strokeWidth={0.8}
              style={{
                default: { outline: "none", fill: "#F3F4F6", stroke: "#E5E7EB", cursor: "pointer", transition: "all 0.2s" },
                hover: { outline: "none", fill: "#DBEAFE", stroke: "#93C5FD", cursor: "pointer" },
                pressed: { outline: "none", fill: "#BFDBFE", cursor: "pointer" },
              }}
            />
          ))
        }
      </Geographies>
      
      {MOCK_COUNTRIES.map(({ id, name, score, coordinates, flag }) => (
        <Marker key={id} coordinates={coordinates}>
          <g className={styles.mapBadgeWrapper}>
            <foreignObject x="-40" y="-12" width="130" height="30" style={{ overflow: 'visible' }}>
              <Link to={`/country/${name.toLowerCase().replace(/\s+/g, '-')}`} className={styles.mapBadge}>
                <span className={styles.badgeScore}>{score}</span>
                <span className={styles.badgeFlag}>{flag}</span>
                <span className={styles.badgeName}>{name}</span>
              </Link>
            </foreignObject>
          </g>
        </Marker>
      ))}
    </ComposableMap>
  );
};

const HeroSpotlight = () => {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        
        <div className={styles.heroContent}>
          <h1 className={styles.heading}>
            All about Relocation: <br/>
            Visas, Residence Permits and Foreign Citizenship
          </h1>
          <p className={styles.subtext}>
            Choose a country for travel, living, or business <strong>in 3 minutes!</strong>
          </p>
          <div className={styles.ctaGroup}>
            <a href="#quiz" className={`btn-primary ${styles.bespokeBtn}`}>
              <Sparkles size={18} className={styles.sparkleIcon} />
              Quiz
            </a>
          </div>
        </div>

        <div className={styles.heroMap}>
          <MapLayer />
          
          <div className={styles.mapStamp}>
            <div className={styles.stampBorder}>
              <span className={styles.stampNumber}>80+ COUNTRIES</span>
              <span className={styles.stampText}>global relocate</span>
              <span className={styles.stampDate}>26.03.2026</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSpotlight;
