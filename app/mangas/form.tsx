import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { addManga, updateManga, getMangaById, Manga } from '../../db/manga';

export default function MangaFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [capitulos, setCapitulos] = useState('');
  const [loading, setLoading] = useState(false);
  const isEditing = !!id;

  useEffect(() => {
    if (id) {
      loadManga();
    }
  }, [id]);

  async function loadManga() {
    try {
      const manga = await getMangaById(parseInt(id!));
      if (manga) {
        setTitulo(manga.titulo);
        setDescripcion(manga.descripcion);
        setCapitulos(manga.capitulos.toString());
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el manga');
    }
  }

  async function handleSave() {
    if (!titulo.trim() || !descripcion.trim() || !capitulos.trim()) {
      Alert.alert('Error', 'Todos los campos son requeridos');
      return;
    }

    const capitulosNum = parseInt(capitulos);
    if (isNaN(capitulosNum) || capitulosNum < 0) {
      Alert.alert('Error', 'La cantidad de capitulos debe ser un numero valido');
      return;
    }

    setLoading(true);
    try {
      const mangaData: Manga = {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        capitulos: capitulosNum,
      };

      if (isEditing) {
        mangaData.id = parseInt(id!);
        await updateManga(mangaData);
      } else {
        await addManga(mangaData);
      }
      router.back();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el manga');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Titulo del Manga</Text>
      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Ingresa el titulo"
        editable={!loading}
      />

      <Text style={styles.label}>Descripcion</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={descripcion}
        onChangeText={setDescripcion}
        placeholder="Ingresa la descripcion"
        multiline
        numberOfLines={4}
        editable={!loading}
      />

      <Text style={styles.label}>Cantidad de Capitulos</Text>
      <TextInput
        style={styles.input}
        value={capitulos}
        onChangeText={setCapitulos}
        placeholder="Ingresa la cantidad"
        keyboardType="numeric"
        editable={!loading}
      />

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]} 
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Guardar'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});