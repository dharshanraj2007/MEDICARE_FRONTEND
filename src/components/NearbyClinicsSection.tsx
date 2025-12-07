import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Star, Hospital, Building, Pill, ExternalLink, Navigation, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Clinic } from '@/types';
import { cn } from '@/lib/utils';

interface NearbyClinicsProps {
  className?: string;
}

interface GooglePlace {
  name: string;
  formatted_address: string;
  photos?: Array<{ photo_reference: string }>;
  rating?: number;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  opening_hours?: {
    open_now: boolean;
  };
  types: string[];
  place_id: string;
  formatted_phone_number?: string;
}

interface ClinicWithDistance extends Clinic {
  latitude?: number;
  longitude?: number;
}

const GOOGLE_API_KEY = 'AIzaSyAaS8H0cdbD4Ncz6gz26pQBuUGhHs1PPiM';

const NearbyClinicsSection: React.FC<NearbyClinicsProps> = ({ className }) => {
  const [clinics, setClinics] = useState<ClinicWithDistance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  const getTypeIcon = (types: string[]) => {
    if (types.includes('hospital') || types.includes('health')) {
      return Hospital;
    } else if (types.includes('pharmacy')) {
      return Pill;
    }
    return Building;
  };

  const getTypeLabel = (types: string[]) => {
    if (types.includes('hospital') || types.includes('health')) {
      return 'Hospital';
    } else if (types.includes('pharmacy')) {
      return 'Pharmacy';
    }
    return 'Clinic';
  };

  const getTypeColor = (types: string[]) => {
    if (types.includes('hospital') || types.includes('health')) {
      return 'bg-destructive/10 text-destructive';
    } else if (types.includes('pharmacy')) {
      return 'bg-success/10 text-success';
    }
    return 'bg-primary/10 text-primary';
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): string => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance < 1 ? `${Math.round(distance * 1000)} m` : `${distance.toFixed(1)} km`;
  };

  useEffect(() => {
    const fetchNearbyClinics = async () => {
      setLoading(true);
      setError(null);

      // Try to get user's current location
      const getLocation = new Promise<{ latitude: number; longitude: number }>((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error('Geolocation is not supported by your browser'));
          return;
        }

        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve(position.coords);
          },
          (error) => {
            // For development/testing, use a default location in India (Bangalore)
            console.warn('Geolocation failed, using default location for testing');
            resolve({ latitude: 12.9716, longitude: 77.5946 }); // Bangalore, India
          },
          {
            enableHighAccuracy: false,
            timeout: 8000,
            maximumAge: 0
          }
        );
      });

      try {
        const { latitude, longitude } = await getLocation;

        // Restrict to India (rough bounds check)
        if (latitude < 8 || latitude > 35 || longitude < 68 || longitude > 97) {
          setError('This service is currently available only in India. Your location is outside India.');
          setLoading(false);
          return;
        }

        setUserLocation({ latitude, longitude });

        try {
          // Search for hospitals, clinics, and medical facilities
          const types = ['hospital', 'doctor', 'pharmacy', 'health'];
          const allResults: ClinicWithDistance[] = [];

          for (const type of types) {
            try {
              const response = await fetch(
                `https://maps.googleapis.com/maps/api/place/nearbysearch/json?` +
                `location=${latitude},${longitude}&` +
                `radius=5000&` +
                `type=${type}&` +
                `keyword=clinic|hospital|medical|health|doctor&` +
                `key=${GOOGLE_API_KEY}`
              );

              if (!response.ok) {
                console.warn(`API request failed for type: ${type}`);
                continue;
              }

              const data = await response.json();

              if (data.results && Array.isArray(data.results)) {
                const formattedClinics = data.results.map((place: GooglePlace) => {
                  const distance = calculateDistance(
                    latitude,
                    longitude,
                    place.geometry.location.lat,
                    place.geometry.location.lng
                  );

                  return {
                    id: place.place_id,
                    name: place.name,
                    address: place.formatted_address,
                    phone: place.formatted_phone_number || 'N/A',
                    distance,
                    rating: place.rating || 0,
                    type: getTypeLabel(place.types).toLowerCase() as 'clinic' | 'hospital' | 'pharmacy',
                    latitude: place.geometry.location.lat,
                    longitude: place.geometry.location.lng,
                  };
                });

                allResults.push(...formattedClinics);
              }
            } catch (typeError) {
              console.warn(`Error fetching type ${type}:`, typeError);
              continue;
            }
          }

          // Remove duplicates and sort by distance
          const uniqueClinics = Array.from(
            new Map(allResults.map((clinic) => [clinic.id, clinic])).values()
          ).sort((a, b) => {
            const distA = parseFloat(a.distance);
            const distB = parseFloat(b.distance);
            return distA - distB;
          });

          if (uniqueClinics.length === 0) {
            setError('No nearby clinics found in your area. Please try again later.');
          } else {
            setClinics(uniqueClinics.slice(0, 10)); // Limit to 10 results
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch nearby clinics. Please try again.');
          console.error('Error fetching clinics:', err);
        } finally {
          setLoading(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to determine location. Please check your settings.');
        setLoading(false);
      }
    };

    fetchNearbyClinics();
  }, []);

  return (
    <div className={cn("space-y-5", className)}>
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
            <MapPin className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h2 className="text-elderly-xl font-bold text-foreground">Nearby Clinics</h2>
            <p className="text-elderly-sm text-muted-foreground">Healthcare facilities near you</p>
          </div>
        </div>
        <Button variant="outline" size="lg" onClick={() => {
          if (userLocation) {
            window.open(`https://www.google.com/maps/search/hospital+clinic+medical/@${userLocation.latitude},${userLocation.longitude},15z`, '_blank');
          }
        }}>
          <Navigation className="w-5 h-5 mr-2" />
          View Map
        </Button>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-elderly-lg p-4">
          <p className="text-destructive text-elderly-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-card rounded-elderly-lg p-8 flex flex-col items-center justify-center gap-4 border border-border">
          <Loader className="w-8 h-8 text-primary animate-spin" />
          <p className="text-muted-foreground text-elderly-base">Fetching nearby clinics...</p>
        </div>
      )}

      {/* Map Placeholder */}
      {!loading && userLocation && (
        <div className="bg-card rounded-elderly-lg overflow-hidden shadow-elderly border border-border">
          <div className="aspect-video bg-muted relative">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835906172411!2d${userLocation.longitude}!3d${userLocation.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${userLocation.latitude}%2C${userLocation.longitude}!5e0!3m2!1sen!2sin!4v1000000`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nearby clinics map"
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
          </div>
        </div>
      )}

      {/* Clinic Cards */}
      {!loading && clinics.length > 0 && (
        <div className="space-y-4">
          {clinics.map((clinic) => {
            const TypeIcon = getTypeIcon(clinic.type ? [clinic.type] : []);

            return (
              <div
                key={clinic.id}
                className="bg-card rounded-elderly-lg p-5 shadow-elderly hover:shadow-elderly-md transition-all duration-300 border border-border animate-scale-in"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Clinic Info */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className={cn(
                      "w-14 h-14 rounded-elderly flex items-center justify-center flex-shrink-0",
                      getTypeColor(clinic.type ? [clinic.type] : [])
                    )}>
                      <TypeIcon className="w-7 h-7" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-elderly-lg font-bold text-foreground">{clinic.name}</h3>
                        <span className={cn(
                          "px-3 py-1 rounded-full text-elderly-sm font-semibold capitalize",
                          getTypeColor(clinic.type ? [clinic.type] : [])
                        )}>
                          {clinic.type}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-elderly-base text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>{clinic.address}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        {clinic.rating > 0 && (
                          <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 text-warning fill-warning" />
                            <span className="text-elderly-base font-semibold text-foreground">{clinic.rating.toFixed(1)}</span>
                          </div>
                        )}
                        <span className="text-elderly-base text-primary font-semibold">
                          {clinic.distance} away
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    {clinic.phone !== 'N/A' && (
                      <Button 
                        variant="default" 
                        size="lg" 
                        className="min-w-[140px]"
                        onClick={() => window.location.href = `tel:${clinic.phone}`}
                      >
                        <Phone className="w-5 h-5 mr-2" />
                        Call
                      </Button>
                    )}
                    {clinic.latitude && clinic.longitude && (
                      <Button 
                        variant="outline" 
                        size="lg" 
                        className="min-w-[140px]"
                        onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${clinic.latitude},${clinic.longitude}`, '_blank')}
                      >
                        <ExternalLink className="w-5 h-5 mr-2" />
                        Directions
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* No Results */}
      {!loading && clinics.length === 0 && !error && (
        <div className="bg-card rounded-elderly-lg p-8 text-center border border-border">
          <Hospital className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-elderly-base">No nearby clinics found. Please check your location settings.</p>
        </div>
      )}

      {/* Doctor Access Button */}
      <Button variant="elderly" className="w-full">
        <Hospital className="w-6 h-6 mr-3" />
        Find a Doctor
      </Button>
    </div>
  );
};

export default NearbyClinicsSection;
