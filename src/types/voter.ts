export type Gender = 'Male' | 'Female' | 'Other';
export type VisitStatus = 'Visited' | 'Not Visited';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface Voter {
  id: string;
  fullName: string;
  voterId: string; // EPIC Number
  age: number;
  gender: Gender;
  houseNumber: string;
  wardNumber: number;
  address: string;
  phoneNumber?: string;
  visitStatus: VisitStatus;
  isFavourite: boolean;
  visitedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Ward {
  wardNumber: number;
  wardName: string;
  description?: string;
}

export interface VisitHistoryEntry {
  id: string;
  voterDocId: string;
  voterName: string;
  voterId: string;
  wardNumber: number;
  status: VisitStatus;
  timestamp: string;
  note?: string;
}

export type PdfCategory =
  | 'All Voters'
  | 'Visited Voters'
  | 'Not Visited Voters'
  | 'Favourite Voters'
  | 'Ward-wise Voters'
  | 'Individual Ward'
  | 'Custom Selected';

export type PdfFieldKey =
  | 'fullName'
  | 'voterId'
  | 'age'
  | 'gender'
  | 'houseNumber'
  | 'wardNumber'
  | 'address'
  | 'phoneNumber'
  | 'visitStatus';

export interface ExportRecord {
  id: string;
  fileName: string;
  category: PdfCategory;
  wardLabel?: string;
  voterCount: number;
  generatedAt: string;
  fields: PdfFieldKey[];
  maskPersonalInfo: boolean;
  dataUri?: string; // Stored base64/blob URL for quick re-download/preview
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  wardAssigned: string;
}

export interface AppSettings {
  theme: ThemeMode;
  maskPersonalInfoByDefault: boolean;
  authorizedForFullExport: boolean;
  profile: UserProfile;
}

export type ScreenRoute =
  | 'home'
  | 'voters'
  | 'wards'
  | 'favourites'
  | 'settings'
  | 'visited'
  | 'not-visited'
  | 'analytics'
  | 'pdf-export'
  | 'export-history'
  | 'voter-detail'
  | 'voter-form'
  | 'ward-detail';
