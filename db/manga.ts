import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Manga {
  id: number;
  titulo: string;
  descripcion: string;
  capitulos: number;
}

const STORAGE_KEY = '@mangas_db';

async function getStoredMangas(): Promise<Manga[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

async function saveMangas(mangas: Manga[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mangas));
}

export async function initDatabase(): Promise<void> {
  const data = await getStoredMangas();
  if (data.length === 0) {
    await saveMangas([]);
  }
}

export async function getAllMangas(): Promise<Manga[]> {
  return await getStoredMangas();
}

export async function addManga(manga: Omit<Manga, 'id'>): Promise<number> {
  const mangas = await getStoredMangas();
  const newId = mangas.length > 0 ? Math.max(...mangas.map(m => m.id)) + 1 : 1;
  const newManga: Manga = { ...manga, id: newId };
  mangas.push(newManga);
  await saveMangas(mangas);
  return newId;
}

export async function updateManga(manga: Manga): Promise<void> {
  const mangas = await getStoredMangas();
  const index = mangas.findIndex(m => m.id === manga.id);
  if (index !== -1) {
    mangas[index] = manga;
    await saveMangas(mangas);
  }
}

export async function deleteManga(id: number): Promise<void> {
  const mangas = await getStoredMangas();
  const filtered = mangas.filter(m => m.id !== id);
  await saveMangas(filtered);
}

export async function getMangaById(id: number): Promise<Manga | null> {
  const mangas = await getStoredMangas();
  return mangas.find(m => m.id === id) || null;
}