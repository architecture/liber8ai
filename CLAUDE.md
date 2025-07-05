# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static marketing website for liber8ai, an AI solutions company. The website is built with modern vanilla HTML, CSS, and JavaScript using a modular architecture. It's deployed via GitHub Pages with a custom domain (www.liber8ai.ca).

## Architecture

### Modular File Structure
The codebase uses a modular architecture split across:

- **styles.css** - Core layout, typography, and CSS custom properties
- **css/animations.css** - All keyframe animations and animation classes
- **css/components.css** - Modern component library (buttons, cards, navigation, etc.)
- **script.js** - Core navigation and accessibility functionality
- **js/animations.js** - High-performance AnimationController class

### Design System
The website implements a comprehensive dark theme design system with:
- CSS custom properties for consistent theming
- Mathematical spacing scale (8px base unit)
- Modern gradient text effects using `-webkit-background-clip`
- GPU-accelerated animations with `translateZ(0)`
- Responsive typography using `clamp()` functions

### Animation Architecture
Animations are handled by the `AnimationController` class which provides:
- Intersection Observer-based scroll reveals
- High-performance parallax effects with RAF optimization
- GPU-accelerated hover effects
- Counter animations with easing functions
- Automatic reduced motion support

## Key Technical Patterns

### CSS Custom Properties
All design tokens are defined in `:root` within styles.css:
```css
--bg-primary: #000000;
--gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--spacing-lg: 2rem;
--font-size-xl: 1.25rem;
```

### Gradient Text System
Gradient text effects are implemented with consistent classes:
- `.gradient-text-hero` - Animated hero headlines
- `.gradient-text-primary` - Primary gradient text
- `.gradient-text-accent` - Accent gradient text

### Performance Optimizations
- `will-change: transform` for elements that will animate
- `transform: translateZ(0)` for GPU acceleration
- Debounced scroll handlers
- RequestAnimationFrame for smooth animations

## Development Workflow

### Local Development
Since this is a static website, simply open `index.html` in a browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```

### Git Workflow
The repository is connected to GitHub Pages. Changes are automatically deployed when pushed to the main branch.

### Asset Management
Logo files are stored in the root directory:
- `logotransparent.png` - Primary transparent logo used in navigation and footer
- `logo.png` - Alternative logo version

## Accessibility Features

The website implements comprehensive accessibility:
- Skip navigation links
- Proper ARIA labels and roles
- Focus management with `.user-is-tabbing` class
- High contrast mode support
- Reduced motion preferences detection
- Screen reader announcements for section changes

## Browser Support

The website targets modern browsers with support for:
- CSS Custom Properties
- CSS Grid and Flexbox
- Intersection Observer API
- backdrop-filter (with fallbacks)
- CSS clamp() functions

Fallbacks are provided in `script.js` for older browsers that don't support modern features.

## Domain Configuration

The website is configured to serve from www.liber8ai.ca via the CNAME file. Any changes to the domain should update this file accordingly.