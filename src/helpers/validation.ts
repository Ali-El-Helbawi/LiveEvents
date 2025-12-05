/**
 * Validate search input
 */
export const validateSearchInput = (input: string): boolean => {
  if (!input || input.trim().length === 0) {
    return false;
  }
  return input.trim().length >= 2;
};

/**
 * Validate city name
 */
export const validateCity = (city: string): boolean => {
  if (!city || city.trim().length === 0) {
    return false;
  }
  // Basic validation: at least 2 characters, only letters, spaces, and hyphens
  const cityRegex = /^[a-zA-Z\s-]{2,}$/;
  return cityRegex.test(city.trim());
};

/**
 * Sanitize search input
 */
export const sanitizeSearchInput = (input: string): string => {
  return input.trim();
};
