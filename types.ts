
export enum AppScreen {
  WELCOME = 'WELCOME',
  HOME = 'HOME',
  DETAILS = 'DETAILS',
  FORM = 'FORM',
  PROFILE = 'PROFILE',
  MESSAGES = 'MESSAGES',
  FAVORITES = 'FAVORITES',
  SEARCH = 'SEARCH'
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  weight: string;
  sex: 'Male' | 'Female';
  distance: string;
  image: string;
  tags: string[];
  description: string;
  vibes: { icon: string; label: string; color: string }[];
  isNew?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  unread: boolean;
  isSystem?: boolean;
}
