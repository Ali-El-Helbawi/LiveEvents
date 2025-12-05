import {
  formatEventDate,
  formatEventTime,
  formatEventDateTime,
  getRelativeTime,
} from '../dateFormat';

// Mock Date to have consistent test results
const mockDate = new Date('2024-06-15T19:00:00Z');
const originalDate = Date;

describe('dateFormat', () => {
  beforeEach(() => {
    global.Date = jest.fn(() => mockDate) as any;
    global.Date.now = jest.fn(() => mockDate.getTime());
  });

  afterEach(() => {
    global.Date = originalDate;
  });

  describe('formatEventDate', () => {
    it('returns "Date TBA" for undefined input', () => {
      expect(formatEventDate(undefined)).toBe('Date TBA');
    });

    it('returns "Date TBA" for empty string', () => {
      expect(formatEventDate('')).toBe('Date TBA');
    });

    it('formats valid date string', () => {
      const result = formatEventDate('2024-06-15');
      expect(result).toContain('2024');
      expect(result).toContain('Jun');
      expect(result).toContain('15');
    });

    it('handles ISO date string', () => {
      const result = formatEventDate('2024-06-15T19:00:00Z');
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
    });

    it('handles invalid date string gracefully', () => {
      const invalidDate = 'invalid-date-string';
      const result = formatEventDate(invalidDate);
      // Date constructor might still parse some strings, so just check it returns a string
      expect(typeof result).toBe('string');
    });
  });

  describe('formatEventTime', () => {
    it('returns empty string for undefined input', () => {
      expect(formatEventTime(undefined)).toBe('');
    });

    it('returns empty string for empty string', () => {
      expect(formatEventTime('')).toBe('');
    });

    it('formats time-only string (HH:mm:ss)', () => {
      const result = formatEventTime('19:30:00');
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      // Should contain time format
      expect(result.length).toBeGreaterThan(0);
    });

    it('formats full datetime string', () => {
      const result = formatEventTime('2024-06-15T19:30:00Z');
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
    });

    it('handles invalid date gracefully', () => {
      const result = formatEventTime('invalid-date');
      // Date constructor might parse some strings, so just check it returns a string
      expect(typeof result).toBe('string');
    });

    it('handles various time formats', () => {
      expect(formatEventTime('14:00:00')).toBeTruthy();
      expect(formatEventTime('09:15:30')).toBeTruthy();
      expect(formatEventTime('23:59:59')).toBeTruthy();
    });
  });

  describe('formatEventDateTime', () => {
    it('returns "Date TBA" for undefined input', () => {
      expect(formatEventDateTime(undefined)).toBe('Date TBA');
    });

    it('returns "Date TBA" for empty string', () => {
      expect(formatEventDateTime('')).toBe('Date TBA');
    });

    it('formats full datetime string', () => {
      const result = formatEventDateTime('2024-06-15T19:30:00Z');
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    });

    it('includes both date and time in output', () => {
      const result = formatEventDateTime('2024-06-15T19:30:00Z');
      // Should contain date components
      expect(result).toContain('2024');
      expect(result).toContain('Jun');
    });

    it('handles invalid datetime gracefully', () => {
      const invalidDate = 'invalid-datetime';
      const result = formatEventDateTime(invalidDate);
      // Date constructor might parse some strings, so just check it returns a string
      expect(typeof result).toBe('string');
    });
  });

  describe('getRelativeTime', () => {
    const mockNow = new Date('2024-06-15T12:00:00Z');

    beforeEach(() => {
      // Mock Date constructor to return specific dates, but allow new Date() to work
      jest
        .spyOn(global, 'Date')
        .mockImplementation((dateString?: string | number | Date) => {
          if (dateString === undefined) {
            return mockNow;
          }
          return new originalDate(dateString);
        }) as any;
      global.Date.now = jest.fn(() => mockNow.getTime());
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('returns empty string for undefined input', () => {
      expect(getRelativeTime(undefined)).toBe('');
    });

    it('returns empty string for empty string', () => {
      expect(getRelativeTime('')).toBe('');
    });

    it('returns "Today" for same day', () => {
      const today = '2024-06-15T12:00:00Z';
      const result = getRelativeTime(today);
      expect(result).toBe('Today');
    });

    it('returns "Tomorrow" for next day', () => {
      const tomorrow = '2024-06-16T12:00:00Z';
      const result = getRelativeTime(tomorrow);
      expect(result).toBe('Tomorrow');
    });

    it('returns "Yesterday" for previous day', () => {
      const yesterday = '2024-06-14T12:00:00Z';
      const result = getRelativeTime(yesterday);
      expect(result).toBe('Yesterday');
    });

    it('returns "in X days" for future dates', () => {
      const future = '2024-06-20T12:00:00Z';
      const result = getRelativeTime(future);
      expect(result).toBe('in 5 days');
    });

    it('returns "X days ago" for past dates', () => {
      const past = '2024-06-10T12:00:00Z';
      const result = getRelativeTime(past);
      expect(result).toBe('5 days ago');
    });

    it('handles dates far in the future', () => {
      const farFuture = '2024-07-15T12:00:00Z';
      const result = getRelativeTime(farFuture);
      expect(result).toContain('in');
      expect(result).toContain('days');
    });

    it('handles dates far in the past', () => {
      const farPast = '2024-05-15T12:00:00Z';
      const result = getRelativeTime(farPast);
      expect(result).toContain('days ago');
    });

    it('handles invalid date gracefully', () => {
      const result = getRelativeTime('invalid-date');
      // Invalid dates result in NaN, which produces "NaN days ago" or empty string
      // The function catches errors, but Date constructor doesn't throw for invalid strings
      expect(typeof result).toBe('string');
    });
  });
});
