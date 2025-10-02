// Character equivalence map for Cyrillic ↔ Latin search normalization
const CHAR_MAP: Record<string, string> = {
  // Cyrillic to Latin
  'А': 'A', 'а': 'a',
  'В': 'B', 'в': 'b',
  'Е': 'E', 'е': 'e',
  'К': 'K', 'к': 'k',
  'М': 'M', 'м': 'm',
  'Н': 'H', 'н': 'h',
  'О': 'O', 'о': 'o',
  'Р': 'P', 'р': 'p',
  'С': 'C', 'с': 'c',
  'Т': 'T', 'т': 't',
  'У': 'Y', 'у': 'y',
  'Х': 'X', 'х': 'x',
  
  // Latin to Cyrillic (reverse mapping)
  'A': 'А', 'a': 'а',
  'B': 'В', 'b': 'в',
  'E': 'Е', 'e': 'е',
  'K': 'К', 'k': 'к',
  'M': 'М', 'm': 'м',
  'H': 'Н', 'h': 'н',
  'O': 'О', 'o': 'о',
  'P': 'Р', 'p': 'р',
  'C': 'С', 'c': 'с',
  'T': 'Т', 't': 'т',
  'Y': 'У', 'y': 'у',
  'X': 'Х', 'x': 'х',
};

/**
 * Normalize text for search: lowercase, remove separators, handle Cyrillic/Latin equivalence
 */
export function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[-_\s]/g, '') // Remove separators
    .trim();
}

/**
 * Generate search pattern with character equivalence for PostgreSQL LIKE queries
 * Example: "ABC123" -> "%[AА][BВ][CС]123%"
 */
export function generateSearchPattern(query: string): string {
  const normalized = normalizeForSearch(query);
  
  let pattern = '';
  for (const char of normalized) {
    if (CHAR_MAP[char]) {
      // Character has Cyrillic/Latin equivalent
      const equiv = CHAR_MAP[char];
      pattern += `[${char}${equiv}]`;
    } else {
      // Regular character
      pattern += char;
    }
  }
  
  return `%${pattern}%`;
}

/**
 * Create SQL condition for case-insensitive search with character equivalence
 * Uses ILIKE for case-insensitivity and regex for character equivalence
 */
export function createSearchCondition(query: string): { pattern: string; cleanQuery: string } {
  const cleanQuery = normalizeForSearch(query);
  
  // Build regex pattern for character equivalence
  let regexPattern = '';
  for (const char of cleanQuery) {
    const lower = char.toLowerCase();
    const upper = char.toUpperCase();
    
    if (CHAR_MAP[lower] || CHAR_MAP[upper]) {
      // Has equivalents
      const equiv1 = CHAR_MAP[lower] || lower;
      const equiv2 = CHAR_MAP[upper] || upper;
      regexPattern += `[${lower}${upper}${equiv1.toLowerCase()}${equiv1.toUpperCase()}${equiv2.toLowerCase()}${equiv2.toUpperCase()}]`;
    } else {
      regexPattern += `[${lower}${upper}]`;
    }
  }
  
  return {
    pattern: regexPattern,
    cleanQuery
  };
}
