
export interface ArtPiece {
  id: string;
  title: string;
  imageUrl: string;
  year: string;
  description: string;
  medium: string;
  category: 'illustration' | 'painting' | 'printmaking' | 'mural';
}

export interface Exhibition {
  id: string;
  title: string;
  location: string;
  date: string;
  status: 'past' | 'current' | 'upcoming';
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  type: 'print' | 'merch' | 'original';
  available: boolean;
}

export interface Track {
  id: string;
  title: string;
  duration: string;
  album: string;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  GALLERY = 'gallery',
  ARCHIVE = 'archive',
  STORE = 'store',
  PRINTING = 'printing',
  MEDIA = 'media',
  EXPO = 'expo',
  CONTACT = 'contact'
}


