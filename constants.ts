import { RadioStation } from './types';

export const STATION_LOCATIONS: RadioStation[] = [
  { id: '1', name: 'Tokyo Tower Output', country: 'Japan', lat: 35.6895, lng: 139.6917, frequency: '81.3 FM', genre: 'City Pop / News' },
  { id: '2', name: 'BBC Broadcasting House', country: 'United Kingdom', lat: 51.5074, lng: -0.1278, frequency: '93.5 FM', genre: 'Global News / Classical' },
  { id: '3', name: 'Nairobi Rhythm', country: 'Kenya', lat: -1.2921, lng: 36.8219, frequency: '98.4 FM', genre: 'Afrobeat / Talk' },
  { id: '4', name: 'Rio Carnival Waves', country: 'Brazil', lat: -22.9068, lng: -43.1729, frequency: '102.1 FM', genre: 'Samba / Sports' },
  { id: '5', name: 'NYC Skyline Radio', country: 'USA', lat: 40.7128, lng: -74.0060, frequency: '100.3 FM', genre: 'Jazz / Hip Hop' },
  { id: '6', name: 'Mumbai Masala', country: 'India', lat: 19.0760, lng: 72.8777, frequency: '98.3 FM', genre: 'Bollywood / Cricket' },
  { id: '7', name: 'Sydney Harbour Sound', country: 'Australia', lat: -33.8688, lng: 151.2093, frequency: '104.1 FM', genre: 'Indie Rock / Surf Report' },
  { id: '8', name: 'Cairo Desert Winds', country: 'Egypt', lat: 30.0444, lng: 31.2357, frequency: '95.4 FM', genre: 'Arabic Pop / Traditional' },
  { id: '9', name: 'Berlin Techno Stream', country: 'Germany', lat: 52.5200, lng: 13.4050, frequency: '88.8 FM', genre: 'Electronic / Cultural' },
  { id: '10', name: 'Reykjavik Aurora', country: 'Iceland', lat: 64.1355, lng: -21.8954, frequency: '97.7 FM', genre: 'Post-Rock / Ambient' },
];

export const SAMPLE_ANALYSIS = "Scanning terrestrial frequencies... Waiting for target lock.";
