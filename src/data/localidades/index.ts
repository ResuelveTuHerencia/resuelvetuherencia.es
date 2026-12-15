import { localidadesBase, LOZOYUELA, distanciaKm, type LocalidadBase } from './base';
import type { LocalidadContenido } from './types';
import { grupoA } from './grupo-a';
import { grupoB } from './grupo-b';

export interface Localidad extends LocalidadBase, Omit<LocalidadContenido, 'slug'> {
  distanciaKm: number;
  /** URL canónica: resuelvetuherencia.es/localidad/<slug> */
  url: string;
}

const contenido = new Map<string, LocalidadContenido>([...grupoA, ...grupoB].map((c) => [c.slug, c]));

export const ROOT_DOMAIN = 'resuelvetuherencia.es';

export const localidades: Localidad[] = localidadesBase
  .map((b) => {
    const c = contenido.get(b.slug);
    if (!c) throw new Error(`Falta contenido para la localidad: ${b.slug}`);
    return {
      ...b,
      contexto: c.contexto,
      parrafos: c.parrafos,
      faqs: c.faqs,
      distanciaKm: Math.round(distanciaKm(LOZOYUELA, b)),
      url: `https://${ROOT_DOMAIN}/localidad/${b.slug}`,
    };
  })
  .sort((a, b) => a.distanciaKm - b.distanciaKm);
