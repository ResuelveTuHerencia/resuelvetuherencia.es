// Datos objetivos de cada localidad: municipios de la Comunidad de Madrid con más de 2.000
// habitantes a ≤ 50 km en línea recta de Lozoyuela (40.9259 N, -3.6176 O).
// Población: padrón INE 2025 redondeado en Torrelaguna, La Cabrera, Bustarviejo y Guadalix (verificado por búsqueda); el resto, cifras aproximadas muy superiores a 2.000.
// Descartados: Buitrago del Lozoya (1.967 hab., <2.000). Venturada (2.622 hab.) cumpliría el criterio pero quedó fuera del corte de 15.
export interface LocalidadBase {
  slug: string; // subdominio: <slug>.resuelvetuherencia.es
  nombre: string;
  lat: number;
  lon: number;
  poblacion: number; // aprox., redondeada
}

export const LOZOYUELA = { lat: 40.9259, lon: -3.6176 };

export const localidadesBase: LocalidadBase[] = [
  { slug: 'torrelaguna', nombre: 'Torrelaguna', lat: 40.8269, lon: -3.5384, poblacion: 5000 },
  { slug: 'la-cabrera', nombre: 'La Cabrera', lat: 40.8601, lon: -3.6083, poblacion: 2880 },
  { slug: 'bustarviejo', nombre: 'Bustarviejo', lat: 40.8647, lon: -3.7121, poblacion: 2870 },
  { slug: 'guadalix-de-la-sierra', nombre: 'Guadalix de la Sierra', lat: 40.7882, lon: -3.6970, poblacion: 6900 },
  { slug: 'pedrezuela', nombre: 'Pedrezuela', lat: 40.7449, lon: -3.6060, poblacion: 8200 },
  { slug: 'miraflores-de-la-sierra', nombre: 'Miraflores de la Sierra', lat: 40.8110, lon: -3.7740, poblacion: 6000 },
  { slug: 'el-molar', nombre: 'El Molar', lat: 40.7370, lon: -3.5870, poblacion: 9200 },
  { slug: 'san-agustin-del-guadalix', nombre: 'San Agustín del Guadalix', lat: 40.6780, lon: -3.6130, poblacion: 13300 },
  { slug: 'soto-del-real', nombre: 'Soto del Real', lat: 40.7570, lon: -3.7900, poblacion: 9000 },
  { slug: 'manzanares-el-real', nombre: 'Manzanares el Real', lat: 40.7283, lon: -3.8628, poblacion: 9300 },
  { slug: 'colmenar-viejo', nombre: 'Colmenar Viejo', lat: 40.6590, lon: -3.7670, poblacion: 49000 },
  { slug: 'tres-cantos', nombre: 'Tres Cantos', lat: 40.6030, lon: -3.7070, poblacion: 48000 },
  { slug: 'algete', nombre: 'Algete', lat: 40.5970, lon: -3.4970, poblacion: 21000 },
  { slug: 'san-sebastian-de-los-reyes', nombre: 'San Sebastián de los Reyes', lat: 40.5486, lon: -3.6269, poblacion: 90000 },
  { slug: 'alcobendas', nombre: 'Alcobendas', lat: 40.5475, lon: -3.6420, poblacion: 118000 },
];

export function distanciaKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
