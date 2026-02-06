/**
 * Digital Clock - Modern Professional Interface
 * Real-time clock with smooth updates
 */

// ===== DOM Elements =====
const hourElement = document.getElementById('hour');
const minuteElement = document.getElementById('minute');
const secondElement = document.getElementById('second');
const dateElement = document.getElementById('date');
const eventsContainer = document.getElementById('events-container');
const moonPhaseElement = document.getElementById('moon-phase');

// ===== Configuration =====
const config = {
  timeFormat: 24, // 12 or 24 hour format
  locale: 'en-US',
  dateOptions: {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
};

// ===== Utility Functions =====

/**
 * Pads single-digit numbers with leading zero
 * @param {number} num - Number to pad
 * @returns {string} Padded number
 */
function padZero(num) {
  return num.toString().padStart(2, '0');
}

/**
 * Formats time based on configuration
 * @param {Date} date - Date object
 * @returns {Object} Formatted time components
 */
function formatTime(date) {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  
  // Convert to 12-hour format if needed
  if (config.timeFormat === 12) {
    hours = hours % 12 || 12;
  }
  
  return {
    hours: padZero(hours),
    minutes: padZero(minutes),
    seconds: padZero(seconds)
  };
}

/**
 * Formats date for display
 * @param {Date} date - Date object
 * @returns {string} Formatted date string
 */
function formatDate(date) {
  return date.toLocaleDateString(config.locale, config.dateOptions);
}

// ===== Update Functions =====

/**
 * Updates the clock display with current time
 */
function updateClock() {
  const now = new Date();
  const time = formatTime(now);
  
  // Update time display with smooth transitions
  if (hourElement.textContent !== time.hours) {
    hourElement.textContent = time.hours;
    animateDigit(hourElement);
  }
  
  if (minuteElement.textContent !== time.minutes) {
    minuteElement.textContent = time.minutes;
    animateDigit(minuteElement);
  }
  
  if (secondElement.textContent !== time.seconds) {
    secondElement.textContent = time.seconds;
    animateDigit(secondElement);
  }
}

/**
 * Updates the date display
 */
function updateDate() {
  const now = new Date();
  const formattedDate = formatDate(now);
  
  if (dateElement.textContent !== formattedDate) {
    dateElement.textContent = formattedDate;
  }
}

/**
 * Adds a subtle animation when digits change
 * @param {HTMLElement} element - Element to animate
 */
function animateDigit(element) {
  element.style.transform = 'scale(1.1)';
  setTimeout(() => {
    element.style.transform = 'scale(1)';
  }, 150);
}

// ===== Initialization =====

// ===== Calendar Events Functions =====

/**
 * Updates calendar events display
 */
function updateCalendarEvents() {
  if (!eventsContainer || typeof CalendarEventGenerator === 'undefined') return;
  
  const generator = new CalendarEventGenerator();
  const upcomingEvents = generator.getUpcomingEvents(30);
  
  // Clear existing events
  eventsContainer.innerHTML = '';
  
  if (upcomingEvents.length === 0) {
    eventsContainer.innerHTML = '<div class="no-events">No upcoming events</div>';
    return;
  }
  
  // Display up to 5 upcoming events
  const eventsToShow = upcomingEvents.slice(0, 5);
  
  eventsToShow.forEach(event => {
    const eventElement = document.createElement('div');
    eventElement.className = `event-item ${event.category} ${event.isToday ? 'today' : ''}`;
    eventElement.setAttribute('role', 'listitem');
    
    const daysText = generator.formatDaysUntil(event.daysUntil);
    const dateText = event.date.toLocaleDateString(config.locale, {
      month: 'short',
      day: 'numeric'
    });
    
    eventElement.innerHTML = `
      <div class="event-emoji">${event.emoji}</div>
      <div class="event-details">
        <div class="event-name">${event.name}</div>
        <div class="event-time">${dateText} • ${daysText}</div>
      </div>
    `;
    
    eventsContainer.appendChild(eventElement);
  });
}

/**
 * Updates moon phase display
 */
function updateMoonPhase() {
  if (!moonPhaseElement || typeof getMoonPhase === 'undefined') return;
  
  const phase = getMoonPhase(new Date());
  moonPhaseElement.textContent = phase;
  moonPhaseElement.setAttribute('aria-label', `Current moon phase: ${phase}`);
}

/**
 * Initializes the clock
 */
function init() {
  // Set initial time and date
  updateClock();
  updateDate();
  
  // Update clock every second
  setInterval(updateClock, 1000);
  
  // Update date every minute (in case it changes at midnight)
  setInterval(updateDate, 60000);
  
  // Initialize calendar events if available
  if (typeof CalendarEventGenerator !== 'undefined') {
    updateCalendarEvents();
    updateMoonPhase();
    
    // Update events once per day at midnight
    setInterval(updateCalendarEvents, 24 * 60 * 60 * 1000);
    setInterval(updateMoonPhase, 24 * 60 * 60 * 1000);
  }
  
  // Add ARIA live region for accessibility
  const timeDisplay = document.querySelector('.time-display');
  if (timeDisplay) {
    timeDisplay.setAttribute('aria-live', 'polite');
    timeDisplay.setAttribute('aria-atomic', 'true');
    timeDisplay.setAttribute('aria-label', 'Current time');
  }
  
  const dateDisplay = document.querySelector('.date-display');
  if (dateDisplay) {
    dateDisplay.setAttribute('aria-label', 'Current date');
  }
  
  if (eventsContainer) {
    eventsContainer.setAttribute('role', 'list');
    eventsContainer.setAttribute('aria-label', 'Upcoming events');
  }
}

// ===== Event Listeners =====

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Handle visibility changes to optimize performance
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    updateClock();
    updateDate();
  }
});

// ===== Export for potential future use =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    updateClock,
    updateDate,
    formatTime,
    formatDate
  };
}
