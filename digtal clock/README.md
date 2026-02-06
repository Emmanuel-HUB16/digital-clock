# Modern Digital Clock - Multi-Theme Collection

A professional digital clock with three stunning design themes, calendar events, moon phases, and holidays - optimized for websites, mobile apps, and lock screens.

## 🎨 Themes

### 1. **Glassmorphism**
- **Best for**: Modern websites, mobile apps, iOS-style interfaces
- **Features**: 
  - Frosted glass effect with backdrop blur
  - Soft gradient backgrounds
  - Floating orb animations
  - Elegant and minimal design
- **File**: `styles-glassmorphism.css`

### 2. **Neumorphism** 
- **Best for**: Mobile apps, lock screens, minimalist interfaces
- **Features**:
  - Soft, tactile shadows
  - Pressed and raised effects
  - Clean, material design
  - Light and dark mode support
- **File**: `styles-neumorphism.css`

### 3. **Cyberpunk**
- **Best for**: Gaming websites, futuristic apps, edgy interfaces
- **Features**:
  - Neon glow effects
  - Glitch animations
  - Animated grid background
  - Vibrant cyan, pink, and yellow accents
- **File**: `styles-cyberpunk.css`

## 🚀 Usage

### Quick Start

1. **Theme Switcher Page** (Recommended)
   ```
   Open: index-themes.html
   ```
   Interactive page with all themes and a switcher

2. **Original Single Theme**
   ```
   Open: index.html
   ```
   Uses the original dark modern theme

### Switching Themes Manually

To use a specific theme, edit the `<link>` tag in `index.html`:

```html
<!-- Glassmorphism -->
<link rel="stylesheet" href="styles-glassmorphism.css">

<!-- Neumorphism -->
<link rel="stylesheet" href="styles-neumorphism.css">

<!-- Cyberpunk -->
<link rel="stylesheet" href="styles-cyberpunk.css">

<!-- Original Dark -->
<link rel="stylesheet" href="styles.css">
```

##  Platform Optimizations

### Website
All themes work perfectly on websites. The glassmorphism and cyberpunk themes are particularly eye-catching for landing pages.

### Mobile App
- **Recommended**: Neumorphism (native feel) or Glassmorphism (modern iOS style)
- All themes are fully responsive
- Touch-friendly with optimized tap targets
- Supports both portrait and landscape orientations

### Lock Screen
- **Recommended**: Neumorphism (clean, readable)
- Optimized font sizes for quick glance
- High contrast for outdoor visibility
- Battery-efficient animations

## ✨ Features

### Clock Features
- ⏰ Real-time clock updates
- 📅 Dynamic date display
- 🎭 Smooth digit transitions
- 📱 Fully responsive design
- 🎨 Three stunning themes (Glassmorphism, Neumorphism, Cyberpunk)
- 💾 Theme preference saved in localStorage

### Calendar Features
- 🎉 **50+ Holidays & Observances**: All major US and international holidays
- 🌙 **Moon Phases**: Real-time calculation of current moon phase
- 🌸 **Seasonal Events**: Equinoxes, solstices, and seasonal markers
- 📆 **Upcoming Events**: Shows next 5 upcoming events (30-day window)
- 🎯 **Smart Display**: "Today", "Tomorrow", "Next week" formatting
- 🎨 **Color-Coded**: Different colors for holidays, observances, and seasons
- 📱 **Scrollable List**: Clean, organized event display

### Event Categories
- 🎆 **Holidays**: New Year's, Valentine's, Independence Day, Christmas, etc.
- 👩 **Observances**: Women's Day, Earth Day, Veterans Day, etc.
- 🍂 **Seasons**: Spring/Summer/Autumn/Winter Equinox & Solstice
- 🌕 **Moon Phases**: New Moon, Full Moon, Quarters

### Accessibility
- ♿ ARIA labels and live regions
- ⌨️ Keyboard navigation support
- 🔄 Reduced motion support
- 🌗 Dark mode support (Neumorphism)
- 📢 Screen reader friendly

## 🛠️ Customization

Each theme uses CSS custom properties (variables) that you can easily modify:

### Glassmorphism
```css
:root {
  --bg-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --glass-bg: rgba(255, 255, 255, 0.1);
  --accent-primary: #ffffff;
}
```

### Neumorphism
```css
:root {
  --bg-primary: #e0e5ec;
  --text-primary: #4a5568;
  --accent-primary: #667eea;
}
```

### Cyberpunk
```css
:root {
  --neon-cyan: #00f5ff;
  --neon-pink: #ff006e;
  --neon-purple: #b967ff;
}
```

## 🎯 Configuration Options

Edit `script.js` to customize clock behavior:

```javascript
const config = {
  timeFormat: 24,        // 12 or 24 hour format
  locale: 'en-US',       // Date locale
  dateOptions: {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
};
```

## 📐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Principles

### Glassmorphism
- Transparency and blur for depth
- Soft shadows and subtle animations
- Apple-inspired aesthetics

### Neumorphism  
- Soft UI with realistic shadows
- Minimal color palette
- Material design principles

### Cyberpunk
- High contrast neon colors
- Glitch and flicker effects
- Futuristic grid backgrounds

## 📄 Files

```
digital-clock/
├── index.html                    # Original dark theme
├── index-themes.html             # Theme switcher page with calendar
├── script.js                     # Clock & calendar functionality
├── calendar-events.js            # Calendar events database & logic
├── styles.css                    # Original dark theme
├── styles-glassmorphism.css      # Glassmorphism theme + calendar
├── styles-neumorphism.css        # Neumorphism theme + calendar
├── styles-cyberpunk.css          # Cyberpunk theme + calendar
└── README.md                     # This file
```

## 📅 Included Calendar Events

### Fixed Annual Holidays (20+)
- New Year's Day, Valentine's Day, St. Patrick's Day
- Independence Day (US), Halloween, Christmas
- Earth Day, May Day, Star Wars Day
- Veterans Day, and more!

### Moving Holidays (Calculated)
- Easter Sunday
- Mother's Day (2nd Sunday in May)
- Father's Day (3rd Sunday in June)
- Thanksgiving (4th Thursday in November)

### Seasonal Events
- Spring Equinox (March 20)
- Summer Solstice (June 21)
- Autumn Equinox (September 22)
- Winter Solstice (December 21)

### Special Features
- 🌙 Real-time moon phase calculation (8 phases)
- 📆 Automatic event updates at midnight
- 🎯 Smart date formatting ("Today", "Tomorrow", "Next week")
- 🎨 Theme-specific styling for each event category

## 🚀 Performance

- Lightweight (< 50KB total)
- Optimized animations
- Minimal JavaScript
- No external dependencies
- Battery-efficient for mobile/lock screens

## ♿ Accessibility

- ARIA live regions for screen readers
- Keyboard navigation support
- Reduced motion media query support
- High contrast mode compatibility
- Semantic HTML structure

## 📱 Responsive Breakpoints

- **Desktop**: 1280px+
- **Tablet**: 768px - 1279px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 💡 Tips

1. **For Websites**: Use Glassmorphism or Cyberpunk for visual impact
2. **For Apps**: Use Neumorphism for native feel
3. **For Lock Screens**: Use Neumorphism for readability
4. **Custom Colors**: Modify CSS custom properties in each theme file
5. **12-Hour Format**: Change `timeFormat: 24` to `timeFormat: 12` in `script.js`

## 🎓 Credits

Created with modern web technologies:
- CSS Grid & Flexbox
- CSS Custom Properties
- CSS Backdrop Filter
- JavaScript Date API
- Intersection Observer

---

**Enjoy your modern digital clock!** 🕐✨
