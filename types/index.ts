export interface Alojamiento {
  id: string;
  title: string;
  price: number;
  rating: number;
  images: string[];
  category: string;
  location: string;
  hostName: string;
  hostAvatar: string;
  hostExperienceYears: number;
  amenities: string[];
  maxGuests: number;
  reviews: number;
}