/**
 * Calendar Events System
 * Comprehensive calendar with holidays, moon phases, seasons, and custom events
 */

// ===== Event Categories =====
const EventCategory = {
  HOLIDAY: 'holiday',
  BIRTHDAY: 'birthday',
  MOON_PHASE: 'moon_phase',
  SEASON: 'season',
  CUSTOM: 'custom',
  OBSERVANCE: 'observance',
  RELIGIOUS: 'religious',
  SPORTS: 'sports',
  ENTERTAINMENT: 'entertainment',
  TECH: 'tech',
  BUSINESS: 'business'
};

// ===== Calendar Events Database =====
const calendarEvents = {
  // Fixed annual holidays & events
  holidays: [
    // January
    { month: 1, day: 1, name: "New Year's Day", category: EventCategory.HOLIDAY, emoji: '🎉' },
    { month: 1, day: 6, name: 'Epiphany', category: EventCategory.OBSERVANCE, emoji: '⭐' },
    
    // February
    { month: 2, day: 2, name: 'Groundhog Day', category: EventCategory.OBSERVANCE, emoji: '🦫' },
    { month: 2, day: 4, name: 'World Cancer Day', category: EventCategory.OBSERVANCE, emoji: '🎗️' },
    { month: 2, day: 14, name: "Valentine's Day", category: EventCategory.HOLIDAY, emoji: '💝' },
    
    // March
    { month: 3, day: 8, name: "International Women's Day", category: EventCategory.OBSERVANCE, emoji: '👩' },
    { month: 3, day: 17, name: "St. Patrick's Day", category: EventCategory.HOLIDAY, emoji: '☘️' },
    { month: 3, day: 20, name: 'Spring Equinox', category: EventCategory.SEASON, emoji: '🌸' },
    
    // April
    { month: 4, day: 1, name: "April Fools' Day", category: EventCategory.OBSERVANCE, emoji: '🤪' },
    { month: 4, day: 7, name: 'World Health Day', category: EventCategory.OBSERVANCE, emoji: '⚕️' },
    { month: 4, day: 22, name: 'Earth Day', category: EventCategory.OBSERVANCE, emoji: '🌍' },
    
    // May
    { month: 5, day: 1, name: "International Workers' Day", category: EventCategory.OBSERVANCE, emoji: '⚒️' },
    { month: 5, day: 4, name: 'Star Wars Day', category: EventCategory.OBSERVANCE, emoji: '⭐' },
    
    // June
    { month: 6, day: 5, name: 'World Environment Day', category: EventCategory.OBSERVANCE, emoji: '🌿' },
    { month: 6, day: 21, name: 'Summer Solstice', category: EventCategory.SEASON, emoji: '☀️' },
    
    // July
    { month: 7, day: 4, name: 'Independence Day (US)', category: EventCategory.HOLIDAY, emoji: '🎆' },
    
    // August
    { month: 8, day: 12, name: 'International Youth Day', category: EventCategory.OBSERVANCE, emoji: '🧑' },
    
    // September
    { month: 9, day: 8, name: 'World Literacy Day', category: EventCategory.OBSERVANCE, emoji: '📚' },
    { month: 9, day: 21, name: 'International Peace Day', category: EventCategory.OBSERVANCE, emoji: '🕊️' },
    { month: 9, day: 22, name: 'Autumn Equinox', category: EventCategory.SEASON, emoji: '🍂' },
    
    // October
    { month: 10, day: 5, name: "World Teachers' Day", category: EventCategory.OBSERVANCE, emoji: '🍎' },
    { month: 10, day: 10, name: 'World Mental Health Day', category: EventCategory.OBSERVANCE, emoji: '🧠' },
    { month: 10, day: 24, name: 'United Nations Day', category: EventCategory.OBSERVANCE, emoji: '🇺🇳' },
    { month: 10, day: 31, name: 'Halloween', category: EventCategory.HOLIDAY, emoji: '🎃' },
    
    // November
    { month: 11, day: 11, name: 'Veterans Day', category: EventCategory.OBSERVANCE, emoji: '🎖️' },
    
    // December
    { month: 12, day: 1, name: 'World AIDS Day', category: EventCategory.OBSERVANCE, emoji: '🎗️' },
    { month: 12, day: 10, name: 'Human Rights Day', category: EventCategory.OBSERVANCE, emoji: '⚖️' },
    { month: 12, day: 21, name: 'Winter Solstice', category: EventCategory.SEASON, emoji: '❄️' },
    { month: 12, day: 24, name: 'Christmas Eve', category: EventCategory.HOLIDAY, emoji: '🎄' },
    { month: 12, day: 25, name: 'Christmas Day', category: EventCategory.HOLIDAY, emoji: '🎅' },
    { month: 12, day: 31, name: "New Year's Eve", category: EventCategory.HOLIDAY, emoji: '🎊' }
  ],
  
  // Moving holidays (calculated)
  movingHolidays: [
    {
      name: 'Easter Sunday',
      category: EventCategory.HOLIDAY,
      emoji: '🐰',
      calculate: (year) => {
        // Simplified Easter calculation (Meeus/Jones/Butcher algorithm)
        const a = year % 19;
        const b = Math.floor(year / 100);
        const c = year % 100;
        const d = Math.floor(b / 4);
        const e = b % 4;
        const f = Math.floor((b + 8) / 25);
        const g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4);
        const k = c % 4;
        const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);
        const month = Math.floor((h + l - 7 * m + 114) / 31);
        const day = ((h + l - 7 * m + 114) % 31) + 1;
        return { month, day };
      }
    },
    {
      name: "Mother's Day",
      category: EventCategory.HOLIDAY,
      emoji: '👩‍👧',
      calculate: (year) => {
        // Second Sunday in May
        const may1 = new Date(year, 4, 1);
        const dayOfWeek = may1.getDay();
        const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
        const firstSunday = 1 + daysUntilSunday;
        return { month: 5, day: firstSunday + 7 };
      }
    },
    {
      name: "Father's Day",
      category: EventCategory.HOLIDAY,
      emoji: '👨‍👧',
      calculate: (year) => {
        // Third Sunday in June
        const june1 = new Date(year, 5, 1);
        const dayOfWeek = june1.getDay();
        const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
        const firstSunday = 1 + daysUntilSunday;
        return { month: 6, day: firstSunday + 14 };
      }
    },
    {
      name: 'Thanksgiving (US)',
      category: EventCategory.HOLIDAY,
      emoji: '🦃',
      calculate: (year) => {
        // Fourth Thursday in November
        const nov1 = new Date(year, 10, 1);
        const dayOfWeek = nov1.getDay();
        const daysUntilThursday = dayOfWeek <= 4 ? 4 - dayOfWeek : 11 - dayOfWeek;
        const firstThursday = 1 + daysUntilThursday;
        return { month: 11, day: firstThursday + 21 };
      }
    }
  ],
  
  // Religious events (approximate dates - vary by lunar/religious calendars)
  religiousEvents: [
    { month: 3, day: 15, name: 'Holi (approx)', category: EventCategory.RELIGIOUS, emoji: '🎨', note: 'Hindu festival of colors' },
    { month: 4, day: 1, name: 'Easter Sunday (approx)', category: EventCategory.RELIGIOUS, emoji: '🐰', note: 'Date varies' },
    { month: 4, day: 13, name: 'Ramadan begins (approx)', category: EventCategory.RELIGIOUS, emoji: '🌙', note: 'Dates vary yearly' },
    { month: 4, day: 15, name: 'Passover (approx)', category: EventCategory.RELIGIOUS, emoji: '✡️', note: 'Jewish holiday' },
    { month: 5, day: 12, name: 'Eid al-Fitr (approx)', category: EventCategory.RELIGIOUS, emoji: '🕌', note: 'End of Ramadan' },
    { month: 7, day: 18, name: 'Eid al-Adha (approx)', category: EventCategory.RELIGIOUS, emoji: '🕋', note: 'Festival of Sacrifice' },
    { month: 9, day: 15, name: 'Yom Kippur (approx)', category: EventCategory.RELIGIOUS, emoji: '✡️', note: 'Day of Atonement' },
    { month: 10, day: 20, name: 'Diwali (approx)', category: EventCategory.RELIGIOUS, emoji: '🪔', note: 'Festival of Lights' },
    { month: 11, day: 1, name: 'Navratri begins (approx)', category: EventCategory.RELIGIOUS, emoji: '🕉️', note: 'Hindu festival' },
    { month: 12, day: 10, name: 'Hanukkah begins (approx)', category: EventCategory.RELIGIOUS, emoji: '🕎', note: 'Jewish Festival of Lights' }
  ],
  
  // Sports events (annual seasons/tournaments)
  sportsEvents: [
    { month: 1, day: 15, name: 'Australian Open (Tennis)', category: EventCategory.SPORTS, emoji: '🎾' },
    { month: 2, day: 1, name: 'Super Bowl Sunday (approx)', category: EventCategory.SPORTS, emoji: '🏈' },
    { month: 2, day: 15, name: 'NBA All-Star Weekend', category: EventCategory.SPORTS, emoji: '🏀' },
    { month: 3, day: 1, name: 'F1 Season Begins', category: EventCategory.SPORTS, emoji: '🏎️' },
    { month: 4, day: 10, name: 'Masters Golf Tournament', category: EventCategory.SPORTS, emoji: '⛳' },
    { month: 5, day: 20, name: 'UEFA Champions League Final (approx)', category: EventCategory.SPORTS, emoji: '⚽' },
    { month: 6, day: 15, name: 'NBA Finals (approx)', category: EventCategory.SPORTS, emoji: '🏀' },
    { month: 6, day: 25, name: 'Wimbledon Begins', category: EventCategory.SPORTS, emoji: '🎾' },
    { month: 7, day: 1, name: 'Tour de France Begins', category: EventCategory.SPORTS, emoji: '🚴' },
    { month: 8, day: 25, name: 'US Open Tennis Begins', category: EventCategory.SPORTS, emoji: '🎾' },
    { month: 9, day: 1, name: 'NFL Season Begins', category: EventCategory.SPORTS, emoji: '🏈' },
    { month: 10, day: 1, name: 'MLB Playoffs Begin', category: EventCategory.SPORTS, emoji: '⚾' },
    { month: 11, day: 1, name: 'F1 Season Finale (approx)', category: EventCategory.SPORTS, emoji: '🏎️' }
  ],
  
  // Entertainment & Media events
  entertainmentEvents: [
    { month: 1, day: 10, name: 'Golden Globe Awards (approx)', category: EventCategory.ENTERTAINMENT, emoji: '🏆' },
    { month: 2, day: 1, name: 'Grammy Awards (approx)', category: EventCategory.ENTERTAINMENT, emoji: '🎵' },
    { month: 2, day: 28, name: 'Academy Awards (Oscars) (approx)', category: EventCategory.ENTERTAINMENT, emoji: '🎬' },
    { month: 5, day: 15, name: 'Cannes Film Festival (approx)', category: EventCategory.ENTERTAINMENT, emoji: '🎥' },
    { month: 6, day: 20, name: 'BET Awards (approx)', category: EventCategory.ENTERTAINMENT, emoji: '🎤' },
    { month: 8, day: 25, name: 'MTV Video Music Awards (approx)', category: EventCategory.ENTERTAINMENT, emoji: '📺' },
    { month: 9, day: 15, name: 'Emmy Awards (approx)', category: EventCategory.ENTERTAINMENT, emoji: '📺' }
  ],
  
  // Tech & Business events
  techBusinessEvents: [
    { month: 1, day: 5, name: 'CES (Consumer Electronics Show)', category: EventCategory.TECH, emoji: '💻' },
    { month: 2, day: 20, name: 'Mobile World Congress (approx)', category: EventCategory.TECH, emoji: '📱' },
    { month: 5, day: 10, name: 'Google I/O (approx)', category: EventCategory.TECH, emoji: '🔍' },
    { month: 5, day: 20, name: 'Microsoft Build (approx)', category: EventCategory.TECH, emoji: '🪟' },
    { month: 6, day: 5, name: 'Apple WWDC (approx)', category: EventCategory.TECH, emoji: '🍎' },
    { month: 9, day: 10, name: 'Apple iPhone Event (approx)', category: EventCategory.TECH, emoji: '📱' },
    { month: 11, day: 24, name: 'Black Friday', category: EventCategory.BUSINESS, emoji: '🛒' },
    { month: 11, day: 27, name: 'Cyber Monday', category: EventCategory.BUSINESS, emoji: '💳' },
    { month: 12, day: 26, name: 'Boxing Day Sales', category: EventCategory.BUSINESS, emoji: '🎁' }
  ],
  
  // Moon phases (simplified calculation)
  moonPhases: [
    { name: '🌑 New Moon', phase: 0 },
    { name: '🌓 First Quarter', phase: 0.25 },
    { name: '🌕 Full Moon', phase: 0.5 },
    { name: '🌗 Last Quarter', phase: 0.75 }
  ]
};

// ===== Moon Phase Calculator =====
function getMoonPhase(date) {
  // Simplified moon phase calculation
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  let c, e, jd, b;
  
  if (month < 3) {
    year--;
    month += 12;
  }
  
  ++month;
  c = 365.25 * year;
  e = 30.6 * month;
  jd = c + e + day - 694039.09;
  jd /= 29.5305882;
  b = parseInt(jd);
  jd -= b;
  b = Math.round(jd * 8);
  
  if (b >= 8) b = 0;
  
  // Return phase name
  const phases = ['🌑 New Moon', '🌒 Waxing Crescent', '🌓 First Quarter', '🌔 Waxing Gibbous', 
                  '🌕 Full Moon', '🌖 Waning Gibbous', '🌗 Last Quarter', '🌘 Waning Crescent'];
  
  return phases[b];
}

// ===== Event Generator =====
class CalendarEventGenerator {
  constructor() {
    this.events = [];
    this.currentYear = new Date().getFullYear();
  }
  
  /**
   * Get all events for a specific date range
   */
  getEvents(startDate, endDate) {
    const events = [];
    
    // Get fixed holidays
    calendarEvents.holidays.forEach(holiday => {
      const eventDate = new Date(this.currentYear, holiday.month - 1, holiday.day);
      if (eventDate >= startDate && eventDate <= endDate) {
        events.push({
          date: eventDate,
          name: holiday.name,
          category: holiday.category,
          emoji: holiday.emoji,
          isToday: this.isToday(eventDate),
          daysUntil: this.getDaysUntil(eventDate)
        });
      }
    });
    
    // Get moving holidays
    calendarEvents.movingHolidays.forEach(holiday => {
      const calculated = holiday.calculate(this.currentYear);
      const eventDate = new Date(this.currentYear, calculated.month - 1, calculated.day);
      if (eventDate >= startDate && eventDate <= endDate) {
        events.push({
          date: eventDate,
          name: holiday.name,
          category: holiday.category,
          emoji: holiday.emoji,
          isToday: this.isToday(eventDate),
          daysUntil: this.getDaysUntil(eventDate)
        });
      }
    });
    
    // Get religious events
    calendarEvents.religiousEvents.forEach(event => {
      const eventDate = new Date(this.currentYear, event.month - 1, event.day);
      if (eventDate >= startDate && eventDate <= endDate) {
        events.push({
          date: eventDate,
          name: event.name,
          category: event.category,
          emoji: event.emoji,
          note: event.note,
          isToday: this.isToday(eventDate),
          daysUntil: this.getDaysUntil(eventDate)
        });
      }
    });
    
    // Get sports events
    calendarEvents.sportsEvents.forEach(event => {
      const eventDate = new Date(this.currentYear, event.month - 1, event.day);
      if (eventDate >= startDate && eventDate <= endDate) {
        events.push({
          date: eventDate,
          name: event.name,
          category: event.category,
          emoji: event.emoji,
          isToday: this.isToday(eventDate),
          daysUntil: this.getDaysUntil(eventDate)
        });
      }
    });
    
    // Get entertainment events
    calendarEvents.entertainmentEvents.forEach(event => {
      const eventDate = new Date(this.currentYear, event.month - 1, event.day);
      if (eventDate >= startDate && eventDate <= endDate) {
        events.push({
          date: eventDate,
          name: event.name,
          category: event.category,
          emoji: event.emoji,
          isToday: this.isToday(eventDate),
          daysUntil: this.getDaysUntil(eventDate)
        });
      }
    });
    
    // Get tech & business events
    calendarEvents.techBusinessEvents.forEach(event => {
      const eventDate = new Date(this.currentYear, event.month - 1, event.day);
      if (eventDate >= startDate && eventDate <= endDate) {
        events.push({
          date: eventDate,
          name: event.name,
          category: event.category,
          emoji: event.emoji,
          isToday: this.isToday(eventDate),
          daysUntil: this.getDaysUntil(eventDate)
        });
      }
    });
    
    // Sort by date
    events.sort((a, b) => a.date - b.date);
    
    return events;
  }
  
  /**
   * Get today's events
   */
  getTodayEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return this.getEvents(today, tomorrow);
  }
  
  /**
   * Get upcoming events (next 30 days)
   */
  getUpcomingEvents(days = 30) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + days);
    
    return this.getEvents(today, endDate);
  }
  
  /**
   * Get this week's events
   */
  getWeekEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + 7);
    
    return this.getEvents(today, endDate);
  }
  
  /**
   * Get current moon phase
   */
  getCurrentMoonPhase() {
    return getMoonPhase(new Date());
  }
  
  /**
   * Check if date is today
   */
  isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }
  
  /**
   * Get days until event
   */
  getDaysUntil(eventDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const event = new Date(eventDate);
    event.setHours(0, 0, 0, 0);
    const diff = event - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
  
  /**
   * Format days until text
   */
  formatDaysUntil(daysUntil) {
    if (daysUntil === 0) return 'Today';
    if (daysUntil === 1) return 'Tomorrow';
    if (daysUntil < 7) return `In ${daysUntil} days`;
    if (daysUntil < 14) return 'Next week';
    if (daysUntil < 30) return `In ${Math.floor(daysUntil / 7)} weeks`;
    return `In ${Math.floor(daysUntil / 30)} month${Math.floor(daysUntil / 30) > 1 ? 's' : ''}`;
  }
}

// ===== Export =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CalendarEventGenerator, getMoonPhase, EventCategory };
}
