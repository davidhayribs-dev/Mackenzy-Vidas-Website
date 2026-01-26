
export interface ArtPiece {
  id: string;
  title: string;
  imageUrl: string;
  year: string;
  description: string;
  medium: string;
  category: 'illustration' | 'painting' | 'printmaking';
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

export interface OracleMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  GALLERY = 'gallery',
  ARCHIVE = 'archive',
  STORE = 'store',
  ORACLE = 'oracle',
  CONTACT = 'contact'
}
