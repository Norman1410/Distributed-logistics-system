// utils/nodos.js
import { supabase } from '../supabaseClient';

export async function obtenerNodosActivos() {
  const { data, error } = await supabase
    .from('nodos_locales')
    .select('*')
    .eq('activo', true);

  if (error) {
    console.error('Error obteniendo nodos:', error);
    return [];
  }
  return data;
}