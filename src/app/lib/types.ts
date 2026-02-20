export interface Game {
  id: string;
  title: string;
  platform: string;
  genre: string;
  releaseYear: number;
  coverUrl: string;
  romUrl: string;
  romSize: string;
  format: 'chd' | 'iso' | 'cso' | 'bin' | 'zip' | 'gba';
}

export interface OneDriveAccount {
  id: string;
  email: string;
  displayName: string;
  status: 'connected' | 'error';
}

export interface GameSave {
  gameId: string;
  lastPlayed: number;
  size: string;
}
