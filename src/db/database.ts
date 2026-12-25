import {
  AppSettings,
  ExportRecord,
  VisitHistoryEntry,
  Voter,
  Ward,
} from '../types/voter';

const DB_NAME = 'etikoppaka_voter_directory_db';
const DB_VERSION = 1;

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  maskPersonalInfoByDefault: true,
  authorizedForFullExport: false,
  profile: {
    name: 'Booth Officer',
    role: 'Etikoppaka Booth Coordinator',
    email: 'coordinator@etikoppaka.gov.in',
    wardAssigned: 'All Wards (1 - 8)',
  },
};

const INITIAL_WARDS: Ward[] = [
  { wardNumber: 1, wardName: 'Main Bazaar & Temple Street', description: 'Central Etikoppaka' },
  { wardNumber: 2, wardName: 'Artisan Colony (Lacquerware)', description: 'Craftsman Quarter' },
  { wardNumber: 3, wardName: 'Varaha River Bank', description: 'East Riverfront' },
  { wardNumber: 4, wardName: 'Panchayat Office Road', description: 'Administrative Zone' },
  { wardNumber: 5, wardName: 'High School & Library Area', description: 'North Educational Zone' },
  { wardNumber: 6, wardName: 'Kummari Veedhi', description: 'South Traditional Colony' },
  { wardNumber: 7, wardName: 'Greenfields & Canal Road', description: 'West Agricultural Belt' },
  { wardNumber: 8, wardName: 'New Colony Extension', description: 'Developing Residential' },
];

const INITIAL_VOTERS: Omit<Voter, 'id'>[] = [
  { fullName: 'Ramesh Babu Naidu', voterId: 'AP18492011', age: 45, gender: 'Male', houseNumber: '1-12', wardNumber: 1, address: 'Main Bazaar, Etikoppaka', phoneNumber: '9848011223', visitStatus: 'Visited', isFavourite: true, visitedAt: '2026-12-20T09:30:00Z', createdAt: '2026-12-01T08:00:00Z', updatedAt: '2026-12-20T09:30:00Z' },
  { fullName: 'Lakshmi Devi Kotha', voterId: 'AP18492012', age: 39, gender: 'Female', houseNumber: '1-14', wardNumber: 1, address: 'Temple Street, Etikoppaka', phoneNumber: '9848022334', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-20T10:15:00Z', createdAt: '2026-12-01T08:05:00Z', updatedAt: '2026-12-20T10:15:00Z' },
  { fullName: 'Venkateswara Rao P', voterId: 'AP18492013', age: 58, gender: 'Male', houseNumber: '1-28', wardNumber: 1, address: 'Main Bazaar, Etikoppaka', phoneNumber: '9848033445', visitStatus: 'Not Visited', isFavourite: true, createdAt: '2026-12-02T09:00:00Z', updatedAt: '2026-12-02T09:00:00Z' },
  { fullName: 'Padmavathi Chintala', voterId: 'AP18492014', age: 31, gender: 'Female', houseNumber: '1-45', wardNumber: 1, address: 'Temple Street, Etikoppaka', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-02T09:15:00Z', updatedAt: '2026-12-02T09:15:00Z' },
  { fullName: 'Srinivasulu Reddy', voterId: 'AP18492021', age: 52, gender: 'Male', houseNumber: '2-04', wardNumber: 2, address: 'Artisan Colony, Etikoppaka', phoneNumber: '9912345670', visitStatus: 'Visited', isFavourite: true, visitedAt: '2026-12-21T11:00:00Z', createdAt: '2026-12-03T10:00:00Z', updatedAt: '2026-12-21T11:00:00Z' },
  { fullName: 'Anitha Kumari V', voterId: 'AP18492022', age: 27, gender: 'Female', houseNumber: '2-09', wardNumber: 2, address: 'Artisan Colony, Etikoppaka', phoneNumber: '9912345671', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-21T11:45:00Z', createdAt: '2026-12-03T10:20:00Z', updatedAt: '2026-12-21T11:45:00Z' },
  { fullName: 'Nageswara Rao B', voterId: 'AP18492023', age: 63, gender: 'Male', houseNumber: '2-15', wardNumber: 2, address: 'Lacquerware Lane, Etikoppaka', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-04T08:00:00Z', updatedAt: '2026-12-04T08:00:00Z' },
  { fullName: 'Satyavathi M', voterId: 'AP18492024', age: 44, gender: 'Female', houseNumber: '2-22', wardNumber: 2, address: 'Artisan Colony, Etikoppaka', phoneNumber: '9912345678', visitStatus: 'Visited', isFavourite: true, visitedAt: '2026-12-22T09:20:00Z', createdAt: '2026-12-04T08:30:00Z', updatedAt: '2026-12-22T09:20:00Z' },
  { fullName: 'Kiran Kumar D', voterId: 'AP18492031', age: 34, gender: 'Male', houseNumber: '3-07', wardNumber: 3, address: 'Varaha River Bank, Etikoppaka', phoneNumber: '9440112233', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-05T09:00:00Z', updatedAt: '2026-12-05T09:00:00Z' },
  { fullName: 'Bhavani Prasad G', voterId: 'AP18492032', age: 49, gender: 'Male', houseNumber: '3-18', wardNumber: 3, address: 'Varaha River Bank, Etikoppaka', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-22T14:10:00Z', createdAt: '2026-12-05T09:30:00Z', updatedAt: '2026-12-22T14:10:00Z' },
  { fullName: 'Swathi Lakshmi N', voterId: 'AP18492033', age: 24, gender: 'Female', houseNumber: '3-29', wardNumber: 3, address: 'Riverfront Road, Etikoppaka', phoneNumber: '9440223344', visitStatus: 'Visited', isFavourite: true, visitedAt: '2026-12-23T10:00:00Z', createdAt: '2026-12-06T10:00:00Z', updatedAt: '2026-12-23T10:00:00Z' },
  { fullName: 'Subba Rao K', voterId: 'AP18492041', age: 67, gender: 'Male', houseNumber: '4-03', wardNumber: 4, address: 'Panchayat Office Rd, Etikoppaka', phoneNumber: '9849011122', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-23T11:30:00Z', createdAt: '2026-12-07T08:00:00Z', updatedAt: '2026-12-23T11:30:00Z' },
  { fullName: 'Durga Prasad T', voterId: 'AP18492042', age: 41, gender: 'Male', houseNumber: '4-11', wardNumber: 4, address: 'Panchayat Office Rd, Etikoppaka', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-07T08:20:00Z', updatedAt: '2026-12-07T08:20:00Z' },
  { fullName: 'Meena Kumari S', voterId: 'AP18492043', age: 36, gender: 'Female', houseNumber: '4-19', wardNumber: 4, address: 'Near Bus Stand, Etikoppaka', phoneNumber: '9849033344', visitStatus: 'Not Visited', isFavourite: true, createdAt: '2026-12-08T09:00:00Z', updatedAt: '2026-12-08T09:00:00Z' },
  { fullName: 'Rajeshwari Devi P', voterId: 'AP18492051', age: 48, gender: 'Female', houseNumber: '5-05', wardNumber: 5, address: 'High School Road, Etikoppaka', phoneNumber: '9701122334', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-24T09:00:00Z', createdAt: '2026-12-09T09:00:00Z', updatedAt: '2026-12-24T09:00:00Z' },
  { fullName: 'Harish Chandra V', voterId: 'AP18492052', age: 29, gender: 'Male', houseNumber: '5-14', wardNumber: 5, address: 'Library Street, Etikoppaka', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-09T09:30:00Z', updatedAt: '2026-12-09T09:30:00Z' },
  { fullName: 'Surya Narayana R', voterId: 'AP18492053', age: 55, gender: 'Male', houseNumber: '5-21', wardNumber: 5, address: 'High School Road, Etikoppaka', phoneNumber: '9701144556', visitStatus: 'Visited', isFavourite: true, visitedAt: '2026-12-24T10:45:00Z', createdAt: '2026-12-10T09:00:00Z', updatedAt: '2026-12-24T10:45:00Z' },
  { fullName: 'kavitha Rani M', voterId: 'AP18492061', age: 33, gender: 'Female', houseNumber: '6-08', wardNumber: 6, address: 'Kummari Veedhi, Etikoppaka', phoneNumber: '9666112233', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-11T08:00:00Z', updatedAt: '2026-12-11T08:00:00Z' },
  { fullName: 'Appa Rao G', voterId: 'AP18492062', age: 60, gender: 'Male', houseNumber: '6-16', wardNumber: 6, address: 'Kummari Veedhi, Etikoppaka', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-24T15:00:00Z', createdAt: '2026-12-11T08:30:00Z', updatedAt: '2026-12-24T15:00:00Z' },
  { fullName: 'Divya Bharathi K', voterId: 'AP18492071', age: 22, gender: 'Female', houseNumber: '7-02', wardNumber: 7, address: 'Canal Road, Etikoppaka', phoneNumber: '9550112233', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-12T09:00:00Z', updatedAt: '2026-12-12T09:00:00Z' },
  { fullName: 'Mahesh Babu Y', voterId: 'AP18492072', age: 37, gender: 'Male', houseNumber: '7-11', wardNumber: 7, address: 'Greenfields, Etikoppaka', phoneNumber: '9550223344', visitStatus: 'Visited', isFavourite: true, visitedAt: '2026-12-25T08:30:00Z', createdAt: '2026-12-12T09:30:00Z', updatedAt: '2026-12-25T08:30:00Z' },
  { fullName: 'Samatha Devi C', voterId: 'AP18492081', age: 42, gender: 'Other', houseNumber: '8-04', wardNumber: 8, address: 'New Colony, Etikoppaka', phoneNumber: '9123456789', visitStatus: 'Not Visited', isFavourite: false, createdAt: '2026-12-15T10:00:00Z', updatedAt: '2026-12-15T10:00:00Z' },
  { fullName: 'Prakash Rao J', voterId: 'AP18492082', age: 50, gender: 'Male', houseNumber: '8-19', wardNumber: 8, address: 'New Colony, Etikoppaka', visitStatus: 'Visited', isFavourite: false, visitedAt: '2026-12-25T09:15:00Z', createdAt: '2026-12-16T10:00:00Z', updatedAt: '2026-12-25T09:15:00Z' },
];

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('voters')) {
        const voterStore = db.createObjectStore('voters', { keyPath: 'id' });
        voterStore.createIndex('voterId', 'voterId', { unique: true });
        voterStore.createIndex('wardNumber', 'wardNumber', { unique: false });
        voterStore.createIndex('visitStatus', 'visitStatus', { unique: false });
        voterStore.createIndex('isFavourite', 'isFavourite', { unique: false });
      }
      if (!db.objectStoreNames.contains('wards')) {
        db.createObjectStore('wards', { keyPath: 'wardNumber' });
      }
      if (!db.objectStoreNames.contains('visitHistory')) {
        const vhStore = db.createObjectStore('visitHistory', { keyPath: 'id' });
        vhStore.createIndex('voterDocId', 'voterDocId', { unique: false });
      }
      if (!db.objectStoreNames.contains('exportHistory')) {
        db.createObjectStore('exportHistory', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function txPromise<T>(
  storeName: string,
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = fn(store);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })
  );
}

export async function initializeDatabase(): Promise<void> {
  const existingWards = await getAllWards();
  if (existingWards.length === 0) {
    const db = await openDB();
    const tx = db.transaction(['wards', 'voters', 'visitHistory', 'settings'], 'readwrite');
    const wardStore = tx.objectStore('wards');
    for (const w of INITIAL_WARDS) {
      wardStore.put(w);
    }
    const voterStore = tx.objectStore('voters');
    const vhStore = tx.objectStore('visitHistory');
    INITIAL_VOTERS.forEach((v, idx) => {
      const id = `voter_${Date.now()}_${idx}`;
      const voter: Voter = { ...v, id };
      voterStore.put(voter);
      if (v.visitStatus === 'Visited' && v.visitedAt) {
        vhStore.put({
          id: `vh_${Date.now()}_${idx}`,
          voterDocId: id,
          voterName: v.fullName,
          voterId: v.voterId,
          wardNumber: v.wardNumber,
          status: 'Visited',
          timestamp: v.visitedAt,
          note: 'Initial booth verification',
        } satisfies VisitHistoryEntry);
      }
    });
    tx.objectStore('settings').put({ key: 'app_settings', value: DEFAULT_SETTINGS });
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
}

export async function getAllVoters(): Promise<Voter[]> {
  return txPromise<Voter[]>('voters', 'readonly', (s) => s.getAll());
}

export async function saveVoter(voter: Voter): Promise<void> {
  await txPromise('voters', 'readwrite', (s) => s.put(voter));
}

export async function deleteVoterById(id: string): Promise<void> {
  await txPromise('voters', 'readwrite', (s) => s.delete(id));
}

export async function getAllWards(): Promise<Ward[]> {
  const wards = await txPromise<Ward[]>('wards', 'readonly', (s) => s.getAll());
  return wards.sort((a, b) => a.wardNumber - b.wardNumber);
}

export async function getVisitHistory(voterDocId?: string): Promise<VisitHistoryEntry[]> {
  const all = await txPromise<VisitHistoryEntry[]>('visitHistory', 'readonly', (s) => s.getAll());
  const filtered = voterDocId ? all.filter((h) => h.voterDocId === voterDocId) : all;
  return filtered.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export async function addVisitHistory(entry: VisitHistoryEntry): Promise<void> {
  await txPromise('visitHistory', 'readwrite', (s) => s.put(entry));
}

export async function getExportHistory(): Promise<ExportRecord[]> {
  const all = await txPromise<ExportRecord[]>('exportHistory', 'readonly', (s) => s.getAll());
  return all.sort((a, b) => b.generatedAt.localeCompare(a.generatedAt));
}

export async function saveExportRecord(record: ExportRecord): Promise<void> {
  await txPromise('exportHistory', 'readwrite', (s) => s.put(record));
}

export async function deleteExportRecord(id: string): Promise<void> {
  await txPromise('exportHistory', 'readwrite', (s) => s.delete(id));
}

export async function getAppSettings(): Promise<AppSettings> {
  const res = await txPromise<{ key: string; value: AppSettings } | undefined>(
    'settings',
    'readonly',
    (s) => s.get('app_settings')
  );
  return res?.value ?? DEFAULT_SETTINGS;
}

export async function saveAppSettings(settings: AppSettings): Promise<void> {
  await txPromise('settings', 'readwrite', (s) => s.put({ key: 'app_settings', value: settings }));
}

export async function clearAllVoters(): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(['voters', 'visitHistory'], 'readwrite');
  tx.objectStore('voters').clear();
  tx.objectStore('visitHistory').clear();
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function resetSampleData(): Promise<void> {
  await clearAllVoters();
  const db = await openDB();
  const tx = db.transaction(['voters', 'visitHistory'], 'readwrite');
  const voterStore = tx.objectStore('voters');
  const vhStore = tx.objectStore('visitHistory');
  INITIAL_VOTERS.forEach((v, idx) => {
    const id = `voter_${Date.now()}_${idx}`;
    voterStore.put({ ...v, id });
    if (v.visitStatus === 'Visited' && v.visitedAt) {
      vhStore.put({
        id: `vh_${Date.now()}_${idx}`,
        voterDocId: id,
        voterName: v.fullName,
        voterId: v.voterId,
        wardNumber: v.wardNumber,
        status: 'Visited',
        timestamp: v.visitedAt,
        note: 'Initial booth verification',
      } satisfies VisitHistoryEntry);
    }
  });
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
