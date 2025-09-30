# Alldexed Design System & Development Guidelines

## Design System Compliance
ALWAYS follow this design system when creating or modifying UI components. This document serves as the single source of truth for all styling decisions.

## Color Palette

### Primary Colors
- **Primary**: `#a67c52` (warm brown)
- **Primary Foreground**: `#ffffff` (white text on primary)

### Secondary & Neutral Colors
- **Secondary**: `#e2d8c3` (light beige)
- **Secondary Foreground**: `#5c4d3f` (dark brown text)
- **Accent**: `#d4c8aa` (medium beige)
- **Accent Foreground**: `#4a3f35` (darker brown text)

### Background Colors
- **Background**: `#f5f1e6` (off-white/cream)
- **Foreground**: `#4a3f35` (dark brown for main text)
- **Card**: `#fffcf5` (very light cream for cards)
- **Card Foreground**: `#4a3f35` (dark brown text on cards)

### Interactive States
- **Popover**: `#fffcf5` (same as card)
- **Popover Foreground**: `#4a3f35`
- **Muted**: `#ece5d8` (muted backgrounds)
- **Muted Foreground**: `#7d6b56` (muted text)

### Status Colors
- **Destructive**: `#b54a35` (red-brown for errors/delete)
- **Destructive Foreground**: `#ffffff`

### Form Elements
- **Border**: `#dbd0ba` (light brown borders)
- **Input**: `#dbd0ba` (input field borders)
- **Ring**: `#a67c52` (focus ring - same as primary)

### Chart Colors (for data visualization)
- **Chart 1**: `#a67c52` (primary)
- **Chart 2**: `#8d6e4c` (darker variation)
- **Chart 3**: `#735a3a` (even darker)
- **Chart 4**: `#b3906f` (lighter variation)
- **Chart 5**: `#c0a080` (lightest variation)

### Sidebar (if applicable)
- **Sidebar**: `#ece5d8` (muted background)
- **Sidebar Foreground**: `#4a3f35`
- **Sidebar Primary**: `#a67c52`
- **Sidebar Primary Foreground**: `#ffffff`
- **Sidebar Accent**: `#d4c8aa`
- **Sidebar Accent Foreground**: `#4a3f35`
- **Sidebar Border**: `#dbd0ba`
- **Sidebar Ring**: `#a67c52`

## Typography

### Font Families
- **Sans-serif**: `Libre Baskerville` (primary font)
- **Serif**: `Lora` (secondary font for emphasis)
- **Monospace**: `IBM Plex Mono` (for code blocks and technical content)

### Font Usage Guidelines
- **Headings**: Use `Libre Baskerville` for all headings (h1-h6)
- **Body text**: Use `Libre Baskerville` for main content
- **Emphasis text**: Use `Lora` for quotes, callouts, or special emphasis
- **Code/technical**: Use `IBM Plex Mono` for code snippets, model names, technical terms

## Implementation Rules

### CSS Custom Properties
Always use CSS custom properties for colors:
```css
:root {
  --primary: #a67c52;
  --primary-foreground: #ffffff;
  --secondary: #e2d8c3;
  --secondary-foreground: #5c4d3f;
  --background: #f5f1e6;
  --foreground: #4a3f35;
  /* ... etc */
}
```

### Tailwind CSS Classes
When using Tailwind, create custom color extensions:
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#a67c52',
        'primary-foreground': '#ffffff',
        secondary: '#e2d8c3',
        'secondary-foreground': '#5c4d3f',
        // ... etc
      },
      fontFamily: {
        'sans': ['Libre Baskerville', 'serif'],
        'serif': ['Lora', 'serif'],
        'mono': ['IBM Plex Mono', 'monospace'],
      }
    }
  }
}
```

### Component Guidelines
- Always use the defined color palette - NEVER use arbitrary colors
- Maintain proper contrast ratios (foreground colors are specifically chosen for accessibility)
- Use consistent spacing and typography scales
- Model badges should use distinct colors from the chart palette for visual distinction

### AI Model Color Coding
Use chart colors for AI model badges:
- ChatGPT models: Chart 1 (#a67c52)
- Claude models: Chart 2 (#8d6e4c)
- Gemini models: Chart 3 (#735a3a)
- Other models: Chart 4 (#b3906f)

## Development Commands
Run these commands after making styling changes:
- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Build: `npm run build`

## Never Do
- Don't use arbitrary colors outside this palette
- Don't mix font families inappropriately
- Don't override the design system without updating this document first
- Don't create new color variations without documenting them here

## Always Do
- Reference this document before creating any UI components
- Use semantic color names (primary, secondary) rather than hex values in components
- Test color contrast for accessibility
- Keep font choices consistent with the defined system
- Update this document if new design tokens are added