// Esquema de las páginas por localidad (subdominio <slug>.resuelvetuherencia.es).
export interface LocalidadFAQ {
  question: string;
  answer: string;
}

// Contenido editorial único por localidad (lo redactan los ficheros grupo-*.ts).
export interface LocalidadContenido {
  slug: string;
  /** Un párrafo (2-3 frases) que sitúa el municipio en la Comunidad de Madrid y su relación con la Sierra Norte/área metropolitana */
  contexto: string;
  /** 3 párrafos breves y específicos sobre herencias para vecinos de ese municipio (sin inventar datos locales) */
  parrafos: string[];
  /** 3 preguntas frecuentes adaptadas al municipio */
  faqs: LocalidadFAQ[];
}
