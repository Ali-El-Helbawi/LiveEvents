/**
 * Format event date for display
 */
export const formatEventDate = (dateString?: string): string => {
  if (!dateString) return 'Date TBA';

  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

/**
 * Format event time for display
 * Accepts either a full datetime string or a time-only string (HH:mm:ss)
 */
export const formatEventTime = (dateString?: string): string => {
  if (!dateString) return '';

  try {
    // If it's just a time string (HH:mm:ss), parse it directly
    if (/^\d{2}:\d{2}:\d{2}$/.test(dateString)) {
      const [hours, minutes] = dateString.split(':');
      const date = new Date();
      date.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });
    }

    // Otherwise, treat it as a full datetime string
    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

/**
 * Format full date and time
 */
export const formatEventDateTime = (dateString?: string): string => {
  if (!dateString) return 'Date TBA';

  try {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
};

/**
 * Get relative time (e.g., "in 2 days", "3 days ago")
 */
export const getRelativeTime = (dateString?: string): string => {
  if (!dateString) return '';

  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = date.getTime() - now.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return 'Today';
    } else if (diffInDays === 1) {
      return 'Tomorrow';
    } else if (diffInDays === -1) {
      return 'Yesterday';
    } else if (diffInDays > 0) {
      return `in ${diffInDays} days`;
    } else {
      return `${Math.abs(diffInDays)} days ago`;
    }
  } catch {
    return '';
  }
};
