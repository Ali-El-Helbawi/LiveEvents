import {
  validateSearchInput,
  validateCity,
  sanitizeSearchInput,
} from '../validation';

describe('validation', () => {
  describe('validateSearchInput', () => {
    it('returns false for empty string', () => {
      expect(validateSearchInput('')).toBe(false);
    });

    it('returns false for whitespace only', () => {
      expect(validateSearchInput('   ')).toBe(false);
    });

    it('returns false for single character', () => {
      expect(validateSearchInput('a')).toBe(false);
    });

    it('returns true for valid input with 2 characters', () => {
      expect(validateSearchInput('ab')).toBe(true);
    });

    it('returns true for valid input with more than 2 characters', () => {
      expect(validateSearchInput('concert')).toBe(true);
    });

    it('trims whitespace before validation', () => {
      expect(validateSearchInput('  concert  ')).toBe(true);
    });

    it('returns false for null or undefined', () => {
      expect(validateSearchInput(null as any)).toBe(false);
      expect(validateSearchInput(undefined as any)).toBe(false);
    });
  });

  describe('validateCity', () => {
    it('returns false for empty string', () => {
      expect(validateCity('')).toBe(false);
    });

    it('returns false for whitespace only', () => {
      expect(validateCity('   ')).toBe(false);
    });

    it('returns false for single character', () => {
      expect(validateCity('a')).toBe(false);
    });

    it('returns true for valid city name', () => {
      expect(validateCity('New York')).toBe(true);
    });

    it('returns true for city name with hyphen', () => {
      expect(validateCity('New-York')).toBe(true);
    });

    it('returns false for city name with numbers', () => {
      expect(validateCity('New York 123')).toBe(false);
    });

    it('returns false for city name with special characters', () => {
      expect(validateCity('New York!')).toBe(false);
    });

    it('trims whitespace before validation', () => {
      expect(validateCity('  Los Angeles  ')).toBe(true);
    });

    it('returns false for null or undefined', () => {
      expect(validateCity(null as any)).toBe(false);
      expect(validateCity(undefined as any)).toBe(false);
    });
  });

  describe('sanitizeSearchInput', () => {
    it('trims whitespace from input', () => {
      expect(sanitizeSearchInput('  test  ')).toBe('test');
    });

    it('returns empty string for whitespace only', () => {
      expect(sanitizeSearchInput('   ')).toBe('');
    });

    it('returns input as-is when no whitespace', () => {
      expect(sanitizeSearchInput('test')).toBe('test');
    });

    it('handles empty string', () => {
      expect(sanitizeSearchInput('')).toBe('');
    });

    it('trims leading whitespace', () => {
      expect(sanitizeSearchInput('  test')).toBe('test');
    });

    it('trims trailing whitespace', () => {
      expect(sanitizeSearchInput('test  ')).toBe('test');
    });
  });
});
